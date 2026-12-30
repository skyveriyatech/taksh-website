import jwt from "jsonwebtoken";
import { Response } from "express";
import { UserRole } from "@prisma/client";
import { env } from "./env";

export const SESSION_COOKIE_NAME = "taksh_session";

export interface SessionPayload {
  sub: string;
  role: UserRole;
  email: string;
}

export function signSessionToken(payload: SessionPayload): string {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: "7d" });
}

export function verifySessionToken(token: string): SessionPayload {
  return jwt.verify(token, env.JWT_SECRET) as SessionPayload;
}

export function signActionToken(
  payload: { sub: string; purpose: "verify_email" | "reset_password" },
  expiresIn: jwt.SignOptions["expiresIn"]
): string {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn });
}

export function verifyActionToken(
  token: string,
  expectedPurpose: "verify_email" | "reset_password"
): { sub: string } {
  const decoded = jwt.verify(token, env.JWT_SECRET) as {
    sub: string;
    purpose: string;
  };
  if (decoded.purpose !== expectedPurpose) {
    throw new Error("Invalid token purpose");
  }
  return { sub: decoded.sub };
}

export function setSessionCookie(res: Response, token: string): void {
  res.cookie(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: env.isProd,
    sameSite: env.isProd ? "none" : "lax",
    domain: env.COOKIE_DOMAIN,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/",
  });
}

export function clearSessionCookie(res: Response): void {
  res.clearCookie(SESSION_COOKIE_NAME, {
    httpOnly: true,
    secure: env.isProd,
    sameSite: env.isProd ? "none" : "lax",
    domain: env.COOKIE_DOMAIN,
    path: "/",
  });
}
