import { NextFunction, Request, Response } from "express";
import { UserRole } from "@prisma/client";
import { SESSION_COOKIE_NAME, SessionPayload, verifySessionToken } from "../lib/auth";

export interface AuthenticatedRequest extends Request {
  user?: SessionPayload;
}

export function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const token = req.cookies?.[SESSION_COOKIE_NAME] as string | undefined;
  if (!token) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }
  try {
    req.user = verifySessionToken(token);
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired session" });
  }
}

export function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  requireAuth(req, res, () => {
    if (req.user?.role !== UserRole.admin) {
      res.status(403).json({ error: "Admin access required" });
      return;
    }
    next();
  });
}
