import { Router, Request } from "express";
import { EnrolmentStatus, PaymentStatus } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { verifyWebhookSignature } from "../lib/payment";

export const webhooksRouter = Router();

interface RawBodyRequest extends Request {
  rawBody?: Buffer;
}

/**
 * POST /api/v1/payments/webhook
 * Verifies gateway HMAC signature, processes idempotently, and unlocks the programme only on paid event.
 */
webhooksRouter.post("/payments/webhook", async (req: RawBodyRequest, res, next) => {
  try {
    const signature = req.header("x-razorpay-signature");
    if (!req.rawBody || !verifyWebhookSignature(req.rawBody, signature)) {
      res.status(400).json({ error: "Invalid webhook signature" });
      return;
    }

    const event = req.body as {
      event?: string;
      payload?: {
        payment?: {
          entity?: {
            id?: string;
            order_id?: string;
            amount?: number;
            status?: string;
          };
        };
      };
    };

    const paymentEntity = event.payload?.payment?.entity;
    if (!paymentEntity?.order_id) {
      res.json({ received: true, ignored: true });
      return;
    }

    const orderId = paymentEntity.order_id;
    const gatewayPaymentId = paymentEntity.id || null;

    if (event.event === "payment.captured") {
      // Idempotency: if this gateway_payment_id was already recorded as paid, change nothing
      if (gatewayPaymentId) {
        const alreadyProcessed = await prisma.payment.findUnique({
          where: { gatewayPaymentId },
        });
        if (alreadyProcessed && alreadyProcessed.status === PaymentStatus.paid) {
          res.json({ received: true, duplicate: true });
          return;
        }
      }

      const payment = await prisma.payment.findFirst({
        where: { gatewayOrderId: orderId },
        include: { enrolment: true },
      });
      if (!payment) {
        res.status(404).json({ error: "Matching payment order not found" });
        return;
      }

      await prisma.$transaction([
        prisma.payment.update({
          where: { id: payment.id },
          data: {
            gatewayPaymentId: gatewayPaymentId ?? payment.gatewayPaymentId,
            status: PaymentStatus.paid,
            paidAt: new Date(),
          },
        }),
        prisma.enrolment.update({
          where: { id: payment.enrolmentId },
          data: {
            status:
              payment.enrolment.status === EnrolmentStatus.completed
                ? EnrolmentStatus.completed
                : EnrolmentStatus.active,
          },
        }),
      ]);

      res.json({ received: true, unlocked: true });
      return;
    }

    if (event.event === "payment.failed") {
      await prisma.payment.updateMany({
        where: { gatewayOrderId: orderId, status: PaymentStatus.created },
        data: { status: PaymentStatus.failed, gatewayPaymentId: gatewayPaymentId ?? undefined },
      });
      res.json({ received: true, status: "failed" });
      return;
    }

    if (event.event === "refund.processed") {
      await prisma.payment.updateMany({
        where: { gatewayOrderId: orderId },
        data: { status: PaymentStatus.refunded },
      });
      res.json({ received: true, status: "refunded" });
      return;
    }

    res.json({ received: true, ignored: true });
  } catch (err) {
    next(err);
  }
});
