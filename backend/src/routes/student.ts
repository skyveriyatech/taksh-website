import path from "path";
import multer from "multer";
import { Router } from "express";
import { EnrolmentStatus, PaymentStatus, ProgrammeStatus } from "@prisma/client";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { createPaymentOrder } from "../lib/payment";
import { createSignedFileUrl, ensureStorageDir } from "../lib/files";
import { AuthenticatedRequest, requireAuth } from "../middleware/auth";

export const studentRouter = Router();

const ALLOWED_EXTENSIONS = new Set([".pdf", ".doc", ".docx", ".txt", ".png", ".jpg", ".jpeg"]);
const MAX_UPLOAD_BYTES = 15 * 1024 * 1024; // 15 MB

const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => {
      cb(null, ensureStorageDir("submissions"));
    },
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
    },
  }),
  limits: { fileSize: MAX_UPLOAD_BYTES },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      cb(new Error("Unsupported file type. Allowed: PDF, DOC, DOCX, TXT, PNG, JPG."));
      return;
    }
    cb(null, true);
  },
});

/** POST /api/v1/enrolments — join a published programme and create a payment order using DB fee */
studentRouter.post("/enrolments", requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const parsed = z.object({ programmeId: z.string().min(1) }).safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "programmeId is required" });
      return;
    }
    const programme = await prisma.programme.findFirst({
      where: { id: parsed.data.programmeId, status: ProgrammeStatus.published },
    });
    if (!programme) {
      res.status(404).json({ error: "Published programme not found" });
      return;
    }

    const userId = req.user!.sub;
    let enrolment = await prisma.enrolment.findUnique({
      where: { userId_programmeId: { userId, programmeId: programme.id } },
    });

    if (enrolment && (enrolment.status === EnrolmentStatus.active || enrolment.status === EnrolmentStatus.completed)) {
      res.status(409).json({ error: "You are already enrolled in this programme" });
      return;
    }

    if (!enrolment) {
      enrolment = await prisma.enrolment.create({
        data: { userId, programmeId: programme.id, status: EnrolmentStatus.pending_payment },
      });
    }

    // Fee always comes from the database, never from the browser
    const order = await createPaymentOrder({
      amountPaise: programme.fee,
      receipt: `enr_${enrolment.id.slice(-16)}`,
    });

    const payment = await prisma.payment.create({
      data: {
        enrolmentId: enrolment.id,
        amount: programme.fee,
        gatewayOrderId: order.orderId,
        status: PaymentStatus.created,
      },
    });

    res.status(201).json({ enrolment, payment, order });
  } catch (err) {
    next(err);
  }
});

/** GET /api/v1/my/enrolments — student's own enrolments */
studentRouter.get("/my/enrolments", requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const enrolments = await prisma.enrolment.findMany({
      where: { userId: req.user!.sub },
      orderBy: { createdAt: "desc" },
      include: {
        programme: {
          select: { id: true, title: true, slug: true, duration: true, startDate: true, fee: true },
        },
        payments: {
          orderBy: { createdAt: "desc" },
          select: { id: true, amount: true, status: true, paidAt: true, gatewayOrderId: true },
        },
        certificate: { select: { id: true, certificateNumber: true, issuedAt: true } },
      },
    });
    res.json({ enrolments });
  } catch (err) {
    next(err);
  }
});

/** GET /api/v1/my/enrolments/:id — lessons & signed file URLs unlocked ONLY once paid */
studentRouter.get("/my/enrolments/:id", requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const enrolment = await prisma.enrolment.findFirst({
      where: { id: String(req.params.id), userId: req.user!.sub },
      include: {
        programme: {
          include: { lessons: { orderBy: { order: "asc" } } },
        },
        payments: { orderBy: { createdAt: "desc" } },
        submissions: { orderBy: { createdAt: "desc" } },
        certificate: true,
      },
    });
    if (!enrolment) {
      res.status(404).json({ error: "Enrolment not found" });
      return;
    }

    const isUnlocked =
      enrolment.status === EnrolmentStatus.active ||
      enrolment.status === EnrolmentStatus.completed;

    const lessons = isUnlocked
      ? enrolment.programme.lessons.map((l) => ({
          id: l.id,
          title: l.title,
          order: l.order,
          text: l.text,
          videoLink: l.videoLink,
          fileUrl: l.fileKey ? createSignedFileUrl(l.fileKey) : null,
        }))
      : [];

    const submissions = enrolment.submissions.map((s) => ({
      id: s.id,
      note: s.note,
      status: s.status,
      adminComment: s.adminComment,
      reviewedAt: s.reviewedAt,
      createdAt: s.createdAt,
      fileUrl: createSignedFileUrl(s.fileKey),
    }));

    res.json({
      enrolment: {
        id: enrolment.id,
        status: enrolment.status,
        createdAt: enrolment.createdAt,
        programme: {
          id: enrolment.programme.id,
          title: enrolment.programme.title,
          slug: enrolment.programme.slug,
          description: enrolment.programme.description,
          duration: enrolment.programme.duration,
          startDate: enrolment.programme.startDate,
          fee: enrolment.programme.fee,
          assignmentBrief: isUnlocked ? enrolment.programme.assignmentBrief : null,
          assignmentDueDate: enrolment.programme.assignmentDueDate,
        },
        unlocked: isUnlocked,
        lessons,
        payments: enrolment.payments,
        submissions,
        certificate: enrolment.certificate
          ? {
              certificateNumber: enrolment.certificate.certificateNumber,
              issuedAt: enrolment.certificate.issuedAt,
              downloadUrl: createSignedFileUrl(enrolment.certificate.fileKey),
            }
          : null,
      },
    });
  } catch (err) {
    next(err);
  }
});

/** POST /api/v1/my/enrolments/:id/submissions — upload assignment (always creates a new row) */
studentRouter.post(
  "/my/enrolments/:id/submissions",
  requireAuth,
  upload.single("file"),
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const enrolment = await prisma.enrolment.findFirst({
        where: { id: String(req.params.id), userId: req.user!.sub },
      });
      if (!enrolment) {
        res.status(404).json({ error: "Enrolment not found" });
        return;
      }
      if (enrolment.status !== EnrolmentStatus.active) {
        res.status(403).json({
          error:
            enrolment.status === EnrolmentStatus.completed
              ? "This programme is already completed"
              : "Complete payment before submitting your assignment",
        });
        return;
      }
      if (!req.file) {
        res.status(400).json({ error: "Assignment file is required" });
        return;
      }

      const fileKey = `submissions/${req.file.filename}`;
      const note = typeof req.body?.note === "string" ? req.body.note.trim().slice(0, 2000) : null;

      const submission = await prisma.submission.create({
        data: {
          enrolmentId: enrolment.id,
          fileKey,
          note: note || null,
          status: "submitted",
        },
      });

      res.status(201).json({
        submission: {
          ...submission,
          fileUrl: createSignedFileUrl(submission.fileKey),
        },
      });
    } catch (err) {
      next(err);
    }
  }
);

/** GET /api/v1/my/enrolments/:id/certificate — short-lived download link for own certificate */
studentRouter.get(
  "/my/enrolments/:id/certificate",
  requireAuth,
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const enrolment = await prisma.enrolment.findFirst({
        where: { id: String(req.params.id), userId: req.user!.sub },
        include: { certificate: true },
      });
      if (!enrolment) {
        res.status(404).json({ error: "Enrolment not found" });
        return;
      }
      if (!enrolment.certificate) {
        res.status(404).json({ error: "Certificate has not been issued yet" });
        return;
      }
      res.json({
        certificate: {
          certificateNumber: enrolment.certificate.certificateNumber,
          issuedAt: enrolment.certificate.issuedAt,
          downloadUrl: createSignedFileUrl(enrolment.certificate.fileKey),
        },
      });
    } catch (err) {
      next(err);
    }
  }
);
