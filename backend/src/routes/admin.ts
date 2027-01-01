import crypto from "crypto";
import path from "path";
import multer from "multer";
import { Router } from "express";
import { EnrolmentStatus, EnquiryStatus, ProgrammeStatus, SubmissionStatus } from "@prisma/client";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { createSignedFileUrl, ensureStorageDir, generateCertificateFile } from "../lib/files";
import { requireAdmin } from "../middleware/auth";

export const adminRouter = Router();

const LESSON_ALLOWED_EXTENSIONS = new Set([
  ".pdf",
  ".doc",
  ".docx",
  ".ppt",
  ".pptx",
  ".txt",
  ".png",
  ".jpg",
  ".jpeg",
]);

const lessonUpload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => {
      cb(null, ensureStorageDir("lessons"));
    },
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
    },
  }),
  limits: { fileSize: 25 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!LESSON_ALLOWED_EXTENSIONS.has(ext)) {
      cb(new Error("Unsupported file type. Allowed: PDF, DOC, DOCX, PPT, PPTX, TXT, PNG, JPG."));
      return;
    }
    cb(null, true);
  },
});

// Enforce admin role on the server for every /admin endpoint
adminRouter.use("/admin", requireAdmin);

// --- Programmes ---

adminRouter.get("/admin/programmes", async (_req, res, next) => {
  try {
    const programmes = await prisma.programme.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        lessons: { orderBy: { order: "asc" } },
        _count: { select: { enrolments: true } },
      },
    });
    res.json({
      programmes: programmes.map((p) => ({
        ...p,
        lessons: p.lessons.map((l) => ({
          ...l,
          fileUrl: l.fileKey ? createSignedFileUrl(l.fileKey) : null,
        })),
      })),
    });
  } catch (err) {
    next(err);
  }
});

const programmeCreateSchema = z.object({
  title: z.string().trim().min(3).max(200),
  slug: z
    .string()
    .trim()
    .min(3)
    .max(120)
    .regex(/^[a-z0-9-]+$/),
  description: z.string().trim().min(10),
  duration: z.string().trim().min(2).max(60),
  startDate: z.string().datetime().optional().nullable(),
  /// Fee in paise as a whole integer
  fee: z.number().int().nonnegative(),
  status: z.nativeEnum(ProgrammeStatus).optional(),
  assignmentBrief: z.string().trim().optional().nullable(),
  assignmentDueDate: z.string().datetime().optional().nullable(),
});

adminRouter.post("/admin/programmes", async (req, res, next) => {
  try {
    const parsed = programmeCreateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid programme data", details: parsed.error.flatten() });
      return;
    }
    const d = parsed.data;
    const programme = await prisma.programme.create({
      data: {
        title: d.title,
        slug: d.slug,
        description: d.description,
        duration: d.duration,
        startDate: d.startDate ? new Date(d.startDate) : null,
        fee: d.fee,
        status: d.status ?? ProgrammeStatus.draft,
        assignmentBrief: d.assignmentBrief ?? null,
        assignmentDueDate: d.assignmentDueDate ? new Date(d.assignmentDueDate) : null,
      },
    });
    res.status(201).json({ programme });
  } catch (err) {
    next(err);
  }
});

adminRouter.patch("/admin/programmes/:id", async (req, res, next) => {
  try {
    const parsed = programmeCreateSchema.partial().safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid programme update", details: parsed.error.flatten() });
      return;
    }
    const d = parsed.data;
    const programme = await prisma.programme.update({
      where: { id: req.params.id },
      data: {
        ...(d.title !== undefined && { title: d.title }),
        ...(d.slug !== undefined && { slug: d.slug }),
        ...(d.description !== undefined && { description: d.description }),
        ...(d.duration !== undefined && { duration: d.duration }),
        ...(d.startDate !== undefined && { startDate: d.startDate ? new Date(d.startDate) : null }),
        ...(d.fee !== undefined && { fee: d.fee }),
        ...(d.status !== undefined && { status: d.status }),
        ...(d.assignmentBrief !== undefined && { assignmentBrief: d.assignmentBrief }),
        ...(d.assignmentDueDate !== undefined && {
          assignmentDueDate: d.assignmentDueDate ? new Date(d.assignmentDueDate) : null,
        }),
      },
    });
    res.json({ programme });
  } catch (err) {
    next(err);
  }
});

// --- Lessons ---

const lessonSchema = z.object({
  title: z.string().trim().min(2).max(200),
  order: z.number().int().positive(),
  text: z.string().trim().optional().nullable(),
  videoLink: z.string().url().optional().nullable(),
  fileKey: z.string().trim().optional().nullable(),
});

adminRouter.post(
  "/admin/lessons/upload",
  lessonUpload.single("file"),
  (req, res) => {
    if (!req.file) {
      res.status(400).json({ error: "Lesson file is required" });
      return;
    }
    const fileKey = `lessons/${req.file.filename}`;
    res.status(201).json({
      fileKey,
      fileName: req.file.originalname,
      fileUrl: createSignedFileUrl(fileKey),
    });
  }
);

adminRouter.post("/admin/programmes/:id/lessons", async (req, res, next) => {
  try {
    const parsed = lessonSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid lesson data", details: parsed.error.flatten() });
      return;
    }
    const lesson = await prisma.lesson.create({
      data: {
        programmeId: req.params.id,
        title: parsed.data.title,
        order: parsed.data.order,
        text: parsed.data.text ?? null,
        videoLink: parsed.data.videoLink ?? null,
        fileKey: parsed.data.fileKey ?? null,
      },
    });
    res.status(201).json({ lesson });
  } catch (err) {
    next(err);
  }
});

adminRouter.patch("/admin/lessons/:id", async (req, res, next) => {
  try {
    const parsed = lessonSchema.partial().safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid lesson update", details: parsed.error.flatten() });
      return;
    }
    const lesson = await prisma.lesson.update({
      where: { id: req.params.id },
      data: parsed.data,
    });
    res.json({ lesson });
  } catch (err) {
    next(err);
  }
});

adminRouter.delete("/admin/lessons/:id", async (req, res, next) => {
  try {
    await prisma.lesson.delete({ where: { id: req.params.id } });
    res.json({ deleted: true });
  } catch (err) {
    next(err);
  }
});

// --- Enrolments & Payments ---

adminRouter.get("/admin/enrolments", async (_req, res, next) => {
  try {
    const enrolments = await prisma.enrolment.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { id: true, name: true, email: true, phone: true } },
        programme: { select: { id: true, title: true, slug: true, fee: true } },
        payments: { orderBy: { createdAt: "desc" } },
        certificate: { select: { id: true, certificateNumber: true, issuedAt: true } },
      },
    });
    res.json({ enrolments });
  } catch (err) {
    next(err);
  }
});

// --- Assignment Submissions ---

adminRouter.get("/admin/submissions", async (_req, res, next) => {
  try {
    const submissions = await prisma.submission.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        enrolment: {
          include: {
            user: { select: { id: true, name: true, email: true } },
            programme: { select: { id: true, title: true, slug: true } },
          },
        },
      },
    });
    res.json({
      submissions: submissions.map((s) => ({
        ...s,
        fileUrl: createSignedFileUrl(s.fileKey),
      })),
    });
  } catch (err) {
    next(err);
  }
});

const reviewSchema = z.object({
  status: z.enum([SubmissionStatus.returned, SubmissionStatus.approved]),
  adminComment: z.string().trim().max(2000).optional().nullable(),
});

adminRouter.patch("/admin/submissions/:id", async (req, res, next) => {
  try {
    const parsed = reviewSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Status must be returned or approved" });
      return;
    }

    const existing = await prisma.submission.findUnique({
      where: { id: req.params.id },
      include: {
        enrolment: {
          include: {
            user: { select: { name: true } },
            programme: { select: { title: true } },
            certificate: true,
          },
        },
      },
    });
    if (!existing) {
      res.status(404).json({ error: "Submission not found" });
      return;
    }

    if (parsed.data.status === SubmissionStatus.returned) {
      const updated = await prisma.submission.update({
        where: { id: existing.id },
        data: {
          status: SubmissionStatus.returned,
          adminComment: parsed.data.adminComment ?? null,
          reviewedAt: new Date(),
        },
      });
      res.json({ submission: updated });
      return;
    }

    // Approve: issue one certificate with unique number and mark enrolment completed
    const issuedAt = new Date();
    let certificate = existing.enrolment.certificate;

    if (!certificate) {
      const year = issuedAt.getUTCFullYear();
      const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
      const certificateNumber = `TAKSH-${year}-${suffix}`;
      const fileKey = generateCertificateFile({
        certificateNumber,
        studentName: existing.enrolment.user.name,
        programmeTitle: existing.enrolment.programme.title,
        issuedAt,
      });

      const [updatedSubmission, , createdCert] = await prisma.$transaction([
        prisma.submission.update({
          where: { id: existing.id },
          data: {
            status: SubmissionStatus.approved,
            adminComment: parsed.data.adminComment ?? null,
            reviewedAt: issuedAt,
          },
        }),
        prisma.enrolment.update({
          where: { id: existing.enrolmentId },
          data: { status: EnrolmentStatus.completed },
        }),
        prisma.certificate.create({
          data: {
            enrolmentId: existing.enrolmentId,
            certificateNumber,
            issuedAt,
            fileKey,
          },
        }),
      ]);

      certificate = createdCert;
      res.json({
        submission: updatedSubmission,
        certificate: {
          ...certificate,
          downloadUrl: createSignedFileUrl(certificate.fileKey),
        },
      });
      return;
    }

    const updatedSubmission = await prisma.submission.update({
      where: { id: existing.id },
      data: {
        status: SubmissionStatus.approved,
        adminComment: parsed.data.adminComment ?? null,
        reviewedAt: issuedAt,
      },
    });
    res.json({
      submission: updatedSubmission,
      certificate: {
        ...certificate,
        downloadUrl: createSignedFileUrl(certificate.fileKey),
      },
    });
  } catch (err) {
    next(err);
  }
});

// --- Enquiries ---

adminRouter.get("/admin/enquiries", async (_req, res, next) => {
  try {
    const enquiries = await prisma.enquiry.findMany({
      orderBy: { createdAt: "desc" },
      include: { programme: { select: { id: true, title: true, slug: true } } },
    });
    res.json({ enquiries });
  } catch (err) {
    next(err);
  }
});

adminRouter.patch("/admin/enquiries/:id", async (req, res, next) => {
  try {
    const parsed = z.object({ status: z.nativeEnum(EnquiryStatus) }).safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid enquiry status" });
      return;
    }
    const enquiry = await prisma.enquiry.update({
      where: { id: req.params.id },
      data: { status: parsed.data.status },
    });
    res.json({ enquiry });
  } catch (err) {
    next(err);
  }
});
