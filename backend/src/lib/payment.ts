import crypto from "crypto";
import { env } from "./env";

export interface GatewayOrderResult {
  orderId: string;
  amount: number; // in paise
  currency: "INR";
  keyId: string;
  mode: "live" | "test_stub";
}

/**
 * Creates a payment order via Razorpay API when keys are configured,
 * or returns a deterministic test order ID in local development.
 */
export async function createPaymentOrder(params: {
  amountPaise: number;
  receipt: string;
}): Promise<GatewayOrderResult> {
  if (!env.RAZORPAY_KEY_ID || !env.RAZORPAY_KEY_SECRET) {
    return {
      orderId: `order_test_${crypto.randomBytes(8).toString("hex")}`,
      amount: params.amountPaise,
      currency: "INR",
      keyId: "test_mode_not_configured",
      mode: "test_stub",
    };
  }

  const auth = Buffer.from(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`).toString("base64");
  const resp = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: params.amountPaise,
      currency: "INR",
      receipt: params.receipt,
    }),
  });

  if (!resp.ok) {
    const body = await resp.text();
    throw new Error(`Payment gateway order creation failed: ${resp.status} ${body}`);
  }

  const data = (await resp.json()) as { id: string; amount: number; currency: "INR" };
  return {
    orderId: data.id,
    amount: data.amount,
    currency: data.currency,
    keyId: env.RAZORPAY_KEY_ID,
    mode: "live",
  };
}

/** Constant-time HMAC SHA-256 verification for Razorpay webhooks. */
export function verifyWebhookSignature(rawBody: Buffer, signature: string | undefined): boolean {
  if (!signature || !env.RAZORPAY_WEBHOOK_SECRET) return false;
  const expected = crypto
    .createHmac("sha256", env.RAZORPAY_WEBHOOK_SECRET)
    .update(rawBody)
    .digest("hex");
  const sigBuf = Buffer.from(signature, "utf8");
  const expBuf = Buffer.from(expected, "utf8");
  return sigBuf.length === expBuf.length && crypto.timingSafeEqual(sigBuf, expBuf);
}
