import "dotenv/config";

export const env = {
  PORT: Number(process.env.PORT || 4000),
  NODE_ENV: process.env.NODE_ENV || "development",
  isProd: process.env.NODE_ENV === "production",
  FRONTEND_URL: process.env.FRONTEND_URL || "http://localhost:3000",
  API_BASE_URL: process.env.API_BASE_URL || "http://localhost:4000",
  DATABASE_URL: process.env.DATABASE_URL || "",
  JWT_SECRET: process.env.JWT_SECRET || "dev-only-change-jwt-secret",
  FILE_SIGNING_SECRET: process.env.FILE_SIGNING_SECRET || "dev-only-change-file-secret",
  COOKIE_DOMAIN: process.env.COOKIE_DOMAIN || undefined,
  STORAGE_DIR: process.env.STORAGE_DIR || "./storage",
  SMTP_HOST: process.env.SMTP_HOST || "",
  SMTP_PORT: Number(process.env.SMTP_PORT || 465),
  SMTP_SECURE: process.env.SMTP_SECURE !== "false",
  SMTP_USER: process.env.SMTP_USER || "",
  SMTP_PASS: process.env.SMTP_PASS || "",
  MAIL_FROM: process.env.MAIL_FROM || "support@takshstudies.com",
  TAKSH_INBOX_EMAIL: process.env.TAKSH_INBOX_EMAIL || process.env.MAIL_FROM || "support@takshstudies.com",
  RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID || "",
  RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET || "",
  RAZORPAY_WEBHOOK_SECRET: process.env.RAZORPAY_WEBHOOK_SECRET || "",
};
