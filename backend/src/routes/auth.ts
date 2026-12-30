import bcrypt from "bcryptjs";
import { Router } from "express";
import rateLimit from "express-rate-limit";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { env } from "../lib/env";
import {
  clearSessionCookie,
  setSessionCookie,
  signActionToken,
  signSessionToken,
  verifyActionToken,
} from "../lib/auth";
import { sendMail } from "../lib/mailer";
import { AuthenticatedRequest, requireAuth } from "../middleware/auth";

export const authRouter = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many attempts. Please try again in 15 minutes." },
});

const registerSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email(),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  password: z.string().min(8).max(128),
});

authRouter.post("/auth/register", authLimiter, async (req, res, next) => {
  try {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid registration details", details: parsed.error.flatten() });
      return;
    }
    const email = parsed.data.email.toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      res.status(409).json({ error: "An account with this email already exists" });
      return;
    }
    const passwordHash = await bcrypt.hash(parsed.data.password, 12);
    const user = await prisma.user.create({
      data: {
        name: parsed.data.name,
        email,
        phone: parsed.data.phone || null,
        passwordHash,
      },
      select: { id: true, name: true, email: true, phone: true, role: true, emailVerifiedAt: true },
    });

    const verifyToken = signActionToken({ sub: user.id, purpose: "verify_email" }, "24h");
    const verifyUrl = `${env.FRONTEND_URL}/verify-email?token=${encodeURIComponent(verifyToken)}`;
    await sendMail({
      to: user.email,
      subject: "Verify your TAKSH account",
      text: `Welcome to TAKSH, ${user.name}.\n\nPlease verify your email address:\n${verifyUrl}\n\nThis link expires in 24 hours.`,
    }).catch((err) => console.error("[auth] verify email failed:", err));

    res.status(201).json({
      user,
      message: "Account created. Please check your email to verify your address.",
    });
  } catch (err) {
    next(err);
  }
});

authRouter.post("/auth/verify-email", authLimiter, async (req, res, next) => {
  try {
    const token = z.string().min(10).safeParse(req.body?.token);
    if (!token.success) {
      res.status(400).json({ error: "Verification token is required" });
      return;
    }
    let userId: string;
    try {
      userId = verifyActionToken(token.data, "verify_email").sub;
    } catch {
      res.status(400).json({ error: "Invalid or expired verification token" });
      return;
    }
    await prisma.user.update({
      where: { id: userId },
      data: { emailVerifiedAt: new Date() },
    });
    res.json({ message: "Email verified successfully" });
  } catch (err) {
    next(err);
  }
});

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

authRouter.post("/auth/login", authLimiter, async (req, res, next) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Email and password are required" });
      return;
    }
    const email = parsed.data.email.toLowerCase();
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      res.status(401).json({ error: "Invalid email or password" });
      return;
    }
    const ok = await bcrypt.compare(parsed.data.password, user.passwordHash);
    if (!ok) {
      res.status(401).json({ error: "Invalid email or password" });
      return;
    }

    const token = signSessionToken({ sub: user.id, role: user.role, email: user.email });
    setSessionCookie(res, token);

    res.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        emailVerifiedAt: user.emailVerifiedAt,
      },
    });
  } catch (err) {
    next(err);
  }
});

authRouter.post("/auth/logout", (_req, res) => {
  clearSessionCookie(res);
  res.json({ message: "Logged out" });
});

authRouter.post("/auth/forgot-password", authLimiter, async (req, res, next) => {
  try {
    const parsed = z.object({ email: z.string().trim().email() }).safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Valid email is required" });
      return;
    }
    const email = parsed.data.email.toLowerCase();
    const user = await prisma.user.findUnique({ where: { email } });
    if (user) {
      const resetToken = signActionToken({ sub: user.id, purpose: "reset_password" }, "1h");
      const resetUrl = `${env.FRONTEND_URL}/reset-password?token=${encodeURIComponent(resetToken)}`;
      await sendMail({
        to: user.email,
        subject: "Reset your TAKSH password",
        text: `Reset your password using this link (valid for 1 hour):\n${resetUrl}`,
      }).catch((err) => console.error("[auth] reset email failed:", err));
    }
    // Always return same message to prevent account enumeration
    res.json({ message: "If that email exists, a password reset link has been sent." });
  } catch (err) {
    next(err);
  }
});

const resetSchema = z.object({
  token: z.string().min(10),
  password: z.string().min(8).max(128),
});

authRouter.post("/auth/reset-password", authLimiter, async (req, res, next) => {
  try {
    const parsed = resetSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Valid token and password (8+ chars) are required" });
      return;
    }
    let userId: string;
    try {
      userId = verifyActionToken(parsed.data.token, "reset_password").sub;
    } catch {
      res.status(400).json({ error: "Invalid or expired reset token" });
      return;
    }
    const passwordHash = await bcrypt.hash(parsed.data.password, 12);
    await prisma.user.update({ where: { id: userId }, data: { passwordHash } });
    res.json({ message: "Password updated successfully" });
  } catch (err) {
    next(err);
  }
});

authRouter.get("/me", requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.sub },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        emailVerifiedAt: true,
        createdAt: true,
      },
    });
    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }
    res.json({ user });
  } catch (err) {
    next(err);
  }
});

const updateProfileSchema = z.object({
  name: z.string().trim().min(2).max(120).optional(),
  phone: z.string().trim().max(30).optional().nullable(),
});

authRouter.patch("/me", requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const parsed = updateProfileSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid profile details", details: parsed.error.flatten() });
      return;
    }
    const user = await prisma.user.update({
      where: { id: req.user!.sub },
      data: parsed.data,
      select: { id: true, name: true, email: true, phone: true, role: true, emailVerifiedAt: true },
    });
    res.json({ user });
  } catch (err) {
    next(err);
  }
});
