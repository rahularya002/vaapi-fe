import { Metadata } from "next";
import { Navbar } from "@/components/ui/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions | Voixly",
  description: "Terms and Conditions for Voixly AI Voice Call Agent platform.",
};

export default function TermsPage() {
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
              Terms & Conditions
            </h1>
            <p className="text-sm text-white/60">Last updated: {new Date().toLocaleDateString()}</p>
          </div>

          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl">1. Acceptance of Terms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-white/80">
              <p>
                By accessing and using Voixly ("the Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl">2. Use License</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-white/80">
              <p>
                Permission is granted to temporarily use Voixly for personal and commercial purposes. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or for any public display</li>
                <li>Attempt to reverse engineer any software contained in Voixly</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl">3. Service Description</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-white/80">
              <p>
                Voixly provides AI-powered voice calling services. We charge $0.20 per minute of call time on a pay-as-you-go basis. Credits are consumed for every minute of call time, and unused credits do not expire.
              </p>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl">4. Payment Terms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-white/80">
              <p>
                All payments are processed through Stripe or Razorpay. By making a purchase, you agree to our payment terms:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>All payments are final and non-refundable unless otherwise stated</li>
                <li>Credits are added to your account immediately upon successful payment</li>
                <li>We reserve the right to change pricing with 30 days notice</li>
                <li>You are responsible for any taxes applicable to your use of the Service</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl">5. User Responsibilities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-white/80">
              <p>You agree to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Use the Service only for lawful purposes</li>
                <li>Not use the Service to make unsolicited calls or spam</li>
                <li>Comply with all applicable laws and regulations</li>
                <li>Maintain the security of your account credentials</li>
                <li>Not share your account with unauthorized users</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl">6. Limitation of Liability</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-white/80">
              <p>
                Voixly shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the Service.
              </p>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl">7. Changes to Terms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-white/80">
              <p>
                We reserve the right to modify these terms at any time. We will notify users of any material changes via email or through the Service. Your continued use of the Service after such modifications constitutes acceptance of the updated terms.
              </p>
            </CardContent>
          </Card>

          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-white/70 pt-8">
            <Link href="/privacy" className="underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
            <span>·</span>
            <Link href="/refund" className="underline-offset-4 hover:underline">
              Refund Policy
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

