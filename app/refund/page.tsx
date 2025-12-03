import { Metadata } from "next";
import { Navbar } from "@/components/ui/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Refund Policy | Voixly",
  description: "Refund Policy for Voixly AI Voice Call Agent platform.",
};

export default function RefundPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(47,33,107,0.45),_transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(15,125,160,0.25),_transparent_55%)]" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <div className="px-4 pt-10 sm:px-8">
          <Navbar />
        </div>

        <section className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-6 pb-20 pt-12 sm:px-10">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Refund Policy
            </h1>
            <p className="text-sm text-white/60">Last updated: {new Date().toLocaleDateString()}</p>
          </div>

          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl">1. General Policy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-white/80">
              <p>
                Voixly operates on a pay-as-you-go model where credits are purchased and consumed for call minutes. Due to the nature of our service, all sales are generally final. However, we understand that exceptional circumstances may arise.
              </p>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl">2. Non-Refundable Items</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-white/80">
              <p>The following are non-refundable:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Credits that have been consumed for call minutes</li>
                <li>Partially used credit balances</li>
                <li>Service fees and processing charges</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl">3. Refund Eligibility</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-white/80">
              <p>Refunds may be considered in the following circumstances:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Technical issues on our end that prevent service usage for more than 48 hours</li>
                <li>Duplicate payments made in error</li>
                <li>Unauthorized transactions on your account</li>
                <li>Service discontinuation by Voixly</li>
              </ul>
              <p className="mt-4">
                Refund requests must be submitted within 30 days of the original purchase date.
              </p>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl">4. Refund Process</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-white/80">
              <p>To request a refund:</p>
              <ol className="list-decimal list-inside space-y-2 ml-4">
                <li>Contact our support team at support@voixly.com</li>
                <li>Provide your account email and transaction details</li>
                <li>Explain the reason for your refund request</li>
                <li>Allow 5-7 business days for review</li>
              </ol>
              <p className="mt-4">
                Approved refunds will be processed to the original payment method within 10-14 business days.
              </p>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl">5. Unused Credits</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-white/80">
              <p>
                Unused credits in your account do not expire and remain available for future use. If you wish to request a refund for unused credits, please contact support. Refunds for unused credits are evaluated on a case-by-case basis and may be subject to a processing fee.
              </p>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl">6. Chargebacks</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-white/80">
              <p>
                If you initiate a chargeback or dispute a payment, your account may be suspended pending resolution. We encourage you to contact our support team first to resolve any issues before initiating a chargeback.
              </p>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl">7. Contact Us</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-white/80">
              <p>
                For refund inquiries, please contact us at:
              </p>
              <p className="font-medium">Email: support@voixly.com</p>
              <p className="font-medium">Response Time: Within 48 hours</p>
            </CardContent>
          </Card>

          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-white/70 pt-8">
            <Link href="/terms" className="underline-offset-4 hover:underline">
              Terms & Conditions
            </Link>
            <span>·</span>
            <Link href="/privacy" className="underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
            <span>·</span>
            <Link href="/" className="underline-offset-4 hover:underline">
              Home
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

