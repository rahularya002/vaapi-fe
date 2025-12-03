import { NextResponse } from "next/server";
import crypto from "crypto";
import { razorpay } from "@/lib/razorpay";
import { creditsApi } from "@/lib/supabase";

export const dynamic = "force-dynamic";

function verifyWebhookSignature(
  body: string,
  signature: string,
  secret: string
): boolean {
  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(body)
    .digest("hex");
  return expectedSignature === signature;
}

export async function POST(request: Request) {
  if (!razorpay) {
    return NextResponse.json(
      { error: "Razorpay is not configured" },
      { status: 500 }
    );
  }

  try {
    // Get raw body as text for signature verification
    const rawBody = await request.text();
    const signature = request.headers.get("x-razorpay-signature") || "";
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || "";

    // Verify webhook signature
    if (!signature || !verifyWebhookSignature(rawBody, signature, webhookSecret)) {
      console.error("Razorpay webhook signature verification failed");
      return NextResponse.json(
        { error: "Invalid signature" },
        { status: 400 }
      );
    }

    // Parse body after verification
    const body = JSON.parse(rawBody);
    const { event, payload } = body;

    // Handle payment.captured event
    if (event === "payment.captured") {
      const payment = payload.payment.entity;
      const orderId = payment.order_id;

      // Fetch order details to get metadata
      const order = await razorpay.orders.fetch(orderId);
      const emailRaw = order.notes?.email;
      const credits = Number(order.notes?.credits || 0);

      // Ensure email is a string (Razorpay notes can be string | number | undefined)
      if (typeof emailRaw === 'string' && emailRaw.length > 0 && credits > 0) {
        const email: string = emailRaw;
        try {
          await creditsApi.add(email, credits);
          console.log(
            `[Razorpay webhook] Added ${credits} credits for ${email} (order ${orderId})`
          );
        } catch (error) {
          console.error("Failed to credit user after payment:", error);
          // Consider returning 500 here to trigger Razorpay retry
          return NextResponse.json(
            { error: "Failed to add credits" },
            { status: 500 }
          );
        }
      } else {
        console.warn(
          `[Razorpay webhook] Missing email or credits in order ${orderId}`
        );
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