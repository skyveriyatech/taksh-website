import "dotenv/config";
import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { env } from "./lib/env";
import { ensureStorageDir } from "./lib/files";
import { publicRouter } from "./routes/public";
import { authRouter } from "./routes/auth";
import { studentRouter } from "./routes/student";
import { webhooksRouter } from "./routes/webhooks";
import { adminRouter } from "./routes/admin";

ensureStorageDir("submissions");
ensureStorageDir("certificates");
ensureStorageDir("lessons");

const app = express();
app.set("trust proxy", 1);

const allowedOrigins = (env.CORS_ORIGIN || env.FRONTEND_URL)
  .split(",")
  .map((s) => s.trim().replace(/\/+$/, ""))
  .filter(Boolean);

app.use(helmet());
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);
app.use(cookieParser());

// Preserve rawBody for HMAC webhook signature verification
app.use(
  express.json({
    limit: "2mb",
    verify: (req, _res, buf) => {
      (req as Request & { rawBody?: Buffer }).rawBody = buf;
    },
  })
);

app.get("/api/v1/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use("/api/v1", publicRouter);
app.use("/api/v1", authRouter);
app.use("/api/v1", studentRouter);
app.use("/api/v1", webhooksRouter);
app.use("/api/v1", adminRouter);

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error("[api error]", err);
  if (err.message?.includes("Unsupported file type")) {
    res.status(400).json({ error: err.message });
    return;
  }
  res.status(500).json({ error: "Internal server error" });
});

app.listen(env.PORT, () => {
  console.log(`TAKSH API listening on http://localhost:${env.PORT}/api/v1`);
});
