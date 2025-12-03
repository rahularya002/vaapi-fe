import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth.config";
import { razorpay } from "@/lib/razorpay";
import { applyBonusCredits, creditsToMinutes, usdToCredits } from "@/lib/billing";

export async function POST(request: NextRequest) {
  if (!razorpay) {
    return NextResponse.json(
      { error: "Razorpay is not configured" },
      { status: 500 }
    );
  }

  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json(
      { error: "Authentication required" },
      { status: 401 }
    );
  }

  const body = await request.json().catch(() => ({}));
  const rawAmount = Number(body?.amount);
  const amount = Number.isFinite(rawAmount) ? rawAmount : 10;
  const normalizedAmount = Math.max(10, Math.round(amount));
  const rawBonus = Number(body?.bonusCredits);
  const bonusCredits = Number.isFinite(rawBonus) && rawBonus > 0 ? Math.round(rawBonus) : 0;
  const baseCredits = usdToCredits(normalizedAmount);
  const totalCredits = applyBonusCredits(baseCredits, bonusCredits);
  const totalMinutes = creditsToMinutes(totalCredits);

  // Convert USD to INR (1 USD = 83 INR, adjust as needed via env variable)
  const USD_TO_INR = Number(process.env.USD_TO_INR_RATE) || 83;
  const amountInINR = normalizedAmount * USD_TO_INR;
  const amountInPaise = Math.round(amountInINR * 100); // Convert to paise (smallest currency unit)

  try {
    const order = await razorpay.orders.create({
      amount: amountInPaise, // Amount in paise (smallest currency unit)
      currency: "INR",
      receipt: `voixly_${Date.now()}_${session.user.email}`,
      notes: {
        email: session.user.email,
        usdAmount: String(normalizedAmount),
        baseCredits: String(baseCredits),
        bonusCredits: String(bonusCredits),
        credits: String(totalCredits),
        userMinutes: String(totalMinutes),
      },
    });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error: any) {
    console.error("Razorpay order error:", error);
    return NextResponse.json(
      { error: error?.message || "Unable to create order" },
      { status: 500 }
    );
  }
}

