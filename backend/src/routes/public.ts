import fs from "fs";
import { Router } from "express";
import { ProgrammeStatus } from "@prisma/client";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { env } from "../lib/env";
import { sendMail } from "../lib/mailer";
import { resolveSafeFilePath, verifySignedFileToken } from "../lib/files";

export const publicRouter = Router();

/** GET /api/v1/programmes — list published programmes */
publicRouter.get("/programmes", async (_req, res, next) => {
  try {
    const programmes = await prisma.programme.findMany({
      where: { status: ProgrammeStatus.published },
      orderBy: { createdAt: "asc" },
      select: {
        id: true,
        title: true,
        slug: true,
        description: true,
        duration: true,
        startDate: true,
        fee: true, // paise
        status: true,
        _count: { select: { lessons: true } },
      },
    });
    res.json({ programmes });
  } catch (err) {
    next(err);
  }
});

/** GET /api/v1/programmes/:slug — published programme detail (lesson titles only, no protected files) */
publicRouter.get("/programmes/:slug", async (req, res, next) => {
  try {
    const programme = await prisma.programme.findFirst({
      where: { slug: req.params.slug, status: ProgrammeStatus.published },
      select: {
        id: true,
        title: true,
        slug: true,
        description: true,
        duration: true,
        startDate: true,
        fee: true,
        status: true,
        assignmentDueDate: true,
        lessons: {
          orderBy: { order: "asc" },
          select: { id: true, title: true, order: true },
        },
      },
    });
    if (!programme) {
      res.status(404).json({ error: "Programme not found" });
      return;
    }
    res.json({ programme });
  } catch (err) {
    next(err);
  }
});

const enquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email(),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  programmeId: z.string().trim().optional().or(z.literal("")),
  message: z.string().trim().min(5).max(3000),
});

/** POST /api/v1/enquiries — save enquiry and email TAKSH inbox */
publicRouter.post("/enquiries", async (req, res, next) => {
  try {
    const parsed = enquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid enquiry details", details: parsed.error.flatten() });
      return;
    }
    const { name, email, phone, programmeId, message } = parsed.data;

    let linkedProgrammeTitle: string | null = null;
    if (programmeId) {
      const prog = await prisma.programme.findUnique({
        where: { id: programmeId },
        select: { id: true, title: true },
      });
      if (!prog) {
        res.status(400).json({ error: "Selected programme not found" });
        return;
      }
      linkedProgrammeTitle = prog.title;
    }

    const enquiry = await prisma.enquiry.create({
      data: {
        name,
        email: email.toLowerCase(),
        phone: phone || null,
        programmeId: programmeId || null,
        message,
      },
    });

    await sendMail({
      to: env.TAKSH_INBOX_EMAIL,
      subject: `New TAKSH enquiry from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        phone ? `Phone: ${phone}` : null,
        linkedProgrammeTitle ? `Programme: ${linkedProgrammeTitle}` : null,
        "",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
    }).catch((mailErr) => {
      console.error("[enquiries] failed to send notification email:", mailErr);
    });

    res.status(201).json({ enquiry });
  } catch (err) {
    next(err);
  }
});

/** GET /api/v1/files/:token — serves a private file via short-lived HMAC signed URL */
publicRouter.get("/files/:token", (req, res) => {
  const verified = verifySignedFileToken(req.params.token);
  if (!verified) {
    res.status(403).json({ error: "Invalid or expired download link" });
    return;
  }
  try {
    const filePath = resolveSafeFilePath(verified.fileKey);
    if (!fs.existsSync(filePath)) {
      res.status(404).json({ error: "File not found" });
      return;
    }
    res.sendFile(filePath);
  } catch {
    res.status(400).json({ error: "Invalid file reference" });
  }
});
