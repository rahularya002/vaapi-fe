import { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/ui/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PaymentStatusToast } from "@/components/payment/PaymentStatusToast";
import { stripe } from "@/lib/stripe";

export const metadata: Metadata = {
  title: "Payment Successful | Voixly",
};

type RawSearchParams = {
  session_id?: string | string[];
  payment_id?: string | string[];
  order_id?: string | string[];
};

function getParamValue(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

async function getSessionDetails(sessionId?: string) {
  if (!sessionId || !stripe) return null;
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    return {
      id: session.id,
      credits: Number(session.metadata?.credits) || null,
      minutes: Number(session.metadata?.userMinutes) || null,
      amount: session.amount_total ? session.amount_total / 100 : null,
      currency: session.currency?.toUpperCase() || "USD",
      paymentMethod: "stripe" as const,
    };
  } catch (error) {
    console.error("Failed to fetch session details:", error);
    return null;
  }
}

async function getRazorpayOrderDetails(orderId?: string) {
  if (!orderId) return null;
  try {
    // Fetch order details from our API route
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_URL 
      ? `https://${process.env.VERCEL_URL}` 
      : "http://localhost:3000";
    const response = await fetch(`${baseUrl}/api/razorpay/order/${orderId}`, {
      method: "GET",
      cache: "no-store",
    });
    
    if (!response.ok) return null;
    
    const data = await response.json();
    return {
      id: orderId,
      credits: Number(data.notes?.credits) || null,
      minutes: Number(data.notes?.userMinutes) || null,
      amount: data.amount ? data.amount / 100 : null, // Convert from paise to INR
      currency: data.currency?.toUpperCase() || "INR",
      paymentMethod: "razorpay" as const,
    };
  } catch (error) {
    console.error("Failed to fetch Razorpay order details:", error);
    return null;
  }
}

export default async function PaymentSuccess(props: {
  searchParams: Promise<RawSearchParams>;
}) {
  const params = await props.searchParams;
  const sessionId = getParamValue(params?.session_id);
  const orderId = getParamValue(params?.order_id);
  
  // Try Stripe first, then Razorpay
  const details = sessionId 
    ? await getSessionDetails(sessionId)
    : orderId 
    ? await getRazorpayOrderDetails(orderId)
    : null;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(62,30,115,0.25),_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(11,160,145,0.25),_transparent_60%)]" />
      <PaymentStatusToast status="success" />
      <div className="relative z-10 flex min-h-screen flex-col">
        <div className="px-4 pt-10 sm:px-8">
          <Navbar />
        </div>
        <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center px-6 py-16 text-center sm:px-10">
          <Badge className="mb-6 border border-emerald-400/30 bg-emerald-500/10 text-emerald-50">
            Payment confirmed
          </Badge>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
            Credits added successfully
          </h1>
          <p className="mt-4 text-lg text-white/70">
            Thank you for topping up. Your new balance is ready to power the next set of calls.
          </p>

          <Card className="mt-12 w-full border-white/10 bg-white/5 text-left backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Purchase summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-white/80">
              <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 py-3">
                <span>Credits delivered</span>
                <strong>{details?.credits ?? "—"}</strong>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 py-3">
                <span>Minutes unlocked</span>
                <strong>{details?.minutes ?? "—"} min</strong>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 py-3">
                <span>Total charged</span>
                <strong>
                  {details?.amount
                    ? `$${details.amount.toFixed(2)} ${details.currency}`
                    : "—"}
                </strong>
              </div>
            </CardContent>
          </Card>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm text-white/70">
            <Link href="/dashboard" className="underline-offset-4 hover:underline">
              Go to dashboard
            </Link>
            <span>·</span>
            <Link href="/pricing" className="underline-offset-4 hover:underline">
              Back to pricing
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

