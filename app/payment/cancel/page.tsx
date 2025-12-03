import { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/ui/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PaymentStatusToast } from "@/components/payment/PaymentStatusToast";

export const metadata: Metadata = {
  title: "Payment Cancelled | Voixly",
};

export default function PaymentCancel() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,132,0,0.25),_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(242,63,63,0.25),_transparent_60%)]" />
      <PaymentStatusToast status="cancel" />
      <div className="relative z-10 flex min-h-screen flex-col">
        <div className="px-4 pt-10 sm:px-8">
          <Navbar />
        </div>
        <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center px-6 py-16 text-center sm:px-10">
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
            Payment cancelled
          </h1>
          <p className="mt-4 text-lg text-white/70">
            Your checkout session was closed before completion. No charges were made and your credit balance
            stays the same.
          </p>

          <Card className="mt-12 w-full border-white/10 bg-white/5 text-left backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl text-white">What you can do next</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-white/80">
              <p>• Reopen the pricing page to restart checkout.</p>
              <p>• Update your payment method in Stripe Checkout.</p>
              <p>• Contact support if you need help with billing.</p>
            </CardContent>
          </Card>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm text-white/70">
            <Link href="/pricing" className="underline-offset-4 hover:underline">
              Return to pricing
            </Link>
            <span>·</span>
            <Link href="/dashboard" className="underline-offset-4 hover:underline">
              Back to dashboard
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

