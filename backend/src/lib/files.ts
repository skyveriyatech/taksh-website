import crypto from "crypto";
import fs from "fs";
import path from "path";
import { env } from "./env";

const RESOLVED_STORAGE = path.resolve(env.STORAGE_DIR);

export function ensureStorageDir(subDir = ""): string {
  const target = subDir ? path.join(RESOLVED_STORAGE, subDir) : RESOLVED_STORAGE;
  fs.mkdirSync(target, { recursive: true });
  return target;
}

export function resolveSafeFilePath(fileKey: string): string {
  const normalized = path.normalize(fileKey).replace(/^(\.\.(\/|\\|$))+/, "");
  const fullPath = path.resolve(RESOLVED_STORAGE, normalized);
  if (!fullPath.startsWith(RESOLVED_STORAGE)) {
    throw new Error("Invalid file key");
  }
  return fullPath;
}

/** Generate a short-lived HMAC-signed token for private file access. */
export function createSignedFileUrl(
  fileKey: string,
  ttlSeconds = 300
): string {
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const payload = Buffer.from(JSON.stringify({ k: fileKey, e: exp })).toString("base64url");
  const sig = crypto
    .createHmac("sha256", env.FILE_SIGNING_SECRET)
    .update(payload)
    .digest("base64url");
  return `${env.API_BASE_URL}/api/v1/files/${payload}.${sig}`;
}

export function verifySignedFileToken(token: string): { fileKey: string } | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expected = crypto
    .createHmac("sha256", env.FILE_SIGNING_SECRET)
    .update(payload)
    .digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      k?: string;
      e?: number;
    };
    if (!parsed.k || !parsed.e || parsed.e < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return { fileKey: parsed.k };
  } catch {
    return null;
  }
}

export function generateCertificateFile(params: {
  certificateNumber: string;
  studentName: string;
  programmeTitle: string;
  issuedAt: Date;
}): string {
  const dir = ensureStorageDir("certificates");
  const fileKey = `certificates/${params.certificateNumber}.html`;
  const fullPath = resolveSafeFilePath(fileKey);
  const istDate = params.issuedAt.toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>TAKSH Certificate — ${params.certificateNumber}</title>
  <style>
    body { margin: 0; font-family: Georgia, serif; background: #ffffe5; color: #333333; display: grid; place-items: center; min-height: 100vh; }
    .card { width: 820px; border: 8px solid #0b2e1f; padding: 64px; text-align: center; background: #ffffe5; position: relative; }
    .inner { border: 2px solid #d4af37; padding: 48px 36px; }
    .brand { color: #0b2e1f; letter-spacing: 0.22em; font-size: 28px; font-weight: bold; }
    .sub { font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase; color: #555555; margin-top: 6px; }
    h1 { font-size: 38px; color: #0b2e1f; margin: 36px 0 12px; font-weight: normal; }
    .name { font-size: 34px; color: #333333; margin: 18px 0; border-bottom: 1px solid #d4af37; display: inline-block; padding: 0 28px 8px; }
    .prog { font-size: 22px; color: #0b2e1f; margin: 14px 0 28px; }
    .meta { font-family: system-ui, sans-serif; font-size: 13px; color: #555555; margin-top: 32px; }
  </style>
</head>
<body>
  <div class="card">
    <div class="inner">
      <div class="brand">TAKSH</div>
      <div class="sub">School of Applied Studies</div>
      <h1>Certificate of Completion</h1>
      <p>This certifies that</p>
      <div class="name">${escapeHtml(params.studentName)}</div>
      <p>has successfully completed the certificate programme in</p>
      <div class="prog">${escapeHtml(params.programmeTitle)}</div>
      <div class="meta">Certificate No: <strong>${escapeHtml(params.certificateNumber)}</strong> · Issued on ${escapeHtml(istDate)}</div>
    </div>
  </div>
</body>
</html>`;
  fs.writeFileSync(fullPath, html, "utf8");
  return fileKey;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
