import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth.config";
import { stripe } from "@/lib/stripe";
import { applyBonusCredits, creditsToMinutes, usdToCredits } from "@/lib/billing";

const SUCCESS_PATH = "/payment/success";
const CANCEL_PATH = "/payment/cancel";

function getBaseUrl(request: NextRequest) {
  const envUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.VERCEL_URL;
  if (envUrl) {
    return envUrl.startsWith("http") ? envUrl : `https://${envUrl}`;
  }
  return request.nextUrl.origin;
}

export async function POST(request: NextRequest) {
  if (!stripe) {
    return NextResponse.json(
      { error: "Stripe is not configured" },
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

  try {
    const checkoutSession = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      customer_email: session.user.email,
      success_url: `${getBaseUrl(request)}${SUCCESS_PATH}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${getBaseUrl(request)}${CANCEL_PATH}`,
      line_items: [
        {
          price_data: {
            currency: "usd",
            unit_amount: normalizedAmount * 100,
            product_data: {
              name: "Voixly Call Credits",
              description: "$0.20 per call minute · Pay-as-you-go",
            },
          },
          quantity: 1,
        },
      ],
      metadata: {
        email: session.user.email,
        usdAmount: String(normalizedAmount),
        baseCredits: String(baseCredits),
        bonusCredits: String(bonusCredits),
        credits: String(totalCredits),
        userMinutes: String(totalMinutes),
      },
    });

    return NextResponse.json({ url: checkoutSession.url });
  } catch (error: any) {
    console.error("Stripe session error:", error);
    return NextResponse.json(
      { error: error?.message || "Unable to create checkout session" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  if (!stripe) {
    return NextResponse.json(
      { error: "Stripe is not configured" },
      { status: 500 }
    );
  }

  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get("session_id");
  if (!sessionId) {
    return NextResponse.json({ error: "session_id required" }, { status: 400 });
  }

  const session = await getServerSession(authOptions);

  try {
    const checkoutSession = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ["line_items"],
    });

    if (
      session?.user?.email &&
      checkoutSession.metadata?.email &&
      session.user.email !== checkoutSession.metadata.email
    ) {
      return NextResponse.json(
        { error: "Session does not belong to the current user" },
        { status: 403 }
      );
    }

    return NextResponse.json({
      id: checkoutSession.id,
      amount_total: checkoutSession.amount_total,
      currency: checkoutSession.currency,
      metadata: checkoutSession.metadata,
      payment_status: checkoutSession.payment_status,
      created: checkoutSession.created,
    });
  } catch (error: any) {
    console.error("Stripe session retrieve error:", error);
    return NextResponse.json(
      { error: error?.message || "Unable to retrieve session" },
      { status: 500 }
    );
  }
}

