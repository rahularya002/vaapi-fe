import { NextResponse } from "next/server";
import crypto from "crypto";
import { razorpay } from "@/lib/razorpay";
import { creditsApi } from "@/lib/supabase";

export const dynamic = "force-dynamic";

function verifyRazorpaySignature(
  orderId: string,
  paymentId: string,
  signature: string
): boolean {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || "";
  const text = `${orderId}|${paymentId}`;
  const generatedSignature = crypto
    .createHmac("sha256", webhookSecret)
    .update(text)
    .digest("hex");
  return generatedSignature === signature;
}

export async function POST(request: Request) {
  if (!razorpay) {
    return NextResponse.json(
      { error: "Razorpay is not configured" },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const signature = request.headers.get("x-razorpay-signature") || "";
    const { event, payload } = body;

    // Handle payment.captured event
    if (event === "payment.captured") {
      const payment = payload.payment.entity;
      const orderId = payment.order_id;
      const paymentId = payment.id;

      // Verify signature from header
      if (signature) {
        const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || "";
        const text = JSON.stringify(body);
        const generatedSignature = crypto
          .createHmac("sha256", webhookSecret)
          .update(text)
          .digest("hex");
        
        if (generatedSignature !== signature) {
          console.error("Razorpay webhook signature verification failed");
          return NextResponse.json(
            { error: "Invalid signature" },
            { status: 400 }
          );
        }
      }

      // Fetch order details to get metadata
      const order = await razorpay.orders.fetch(orderId);
      const email = order.notes?.email;
      const credits = Number(order.notes?.credits || 0);

      if (email && credits > 0) {
        try {
          await creditsApi.add(email, credits);
          console.log(
            `[Razorpay webhook] Added ${credits} credits for ${email} (order ${orderId})`
          );
        } catch (error) {
          console.error("Failed to credit user after payment:", error);
        }
      }
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error("Razorpay webhook error:", error);
    return NextResponse.json(
      { error: error?.message || "Webhook processing failed" },
      { status: 500 }
    );
  }
}

