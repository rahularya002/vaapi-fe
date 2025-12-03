import { Metadata } from "next";
import { Navbar } from "@/components/ui/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Voixly",
  description: "Privacy Policy for Voixly AI Voice Call Agent platform.",
};

export default function PrivacyPage() {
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
              Privacy Policy
            </h1>
            <p className="text-sm text-white/60">Last updated: {new Date().toLocaleDateString()}</p>
          </div>

          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl">1. Information We Collect</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-white/80">
              <p>We collect information that you provide directly to us, including:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Account information (name, email address, password)</li>
                <li>Payment information (processed securely through Stripe/Razorpay)</li>
                <li>Call data and transcripts</li>
                <li>Usage data and analytics</li>
                <li>Contact information for leads you upload</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl">2. How We Use Your Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-white/80">
              <p>We use the information we collect to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Provide, maintain, and improve our services</li>
                <li>Process transactions and send related information</li>
                <li>Send technical notices and support messages</li>
                <li>Respond to your comments and questions</li>
                <li>Monitor and analyze trends and usage</li>
                <li>Detect, prevent, and address technical issues</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl">3. Data Storage and Security</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-white/80">
              <p>
                We implement appropriate technical and organizational measures to protect your personal information. Your data is stored securely using industry-standard encryption and security practices. However, no method of transmission over the Internet is 100% secure.
              </p>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl">4. Data Sharing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-white/80">
              <p>We do not sell your personal information. We may share your information only:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>With service providers who assist us in operating our platform</li>
                <li>When required by law or to protect our rights</li>
                <li>In connection with a business transfer or merger</li>
                <li>With your explicit consent</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl">5. Your Rights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-white/80">
              <p>You have the right to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Access your personal information</li>
                <li>Correct inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Object to processing of your data</li>
                <li>Export your data</li>
              </ul>
              <p className="mt-4">
                To exercise these rights, please contact us at the email address provided in your account settings.
              </p>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl">6. Cookies and Tracking</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-white/80">
              <p>
                We use cookies and similar tracking technologies to track activity on our Service and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
              </p>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <CardTitle className="text-2xl">7. Changes to This Policy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-white/80">
              <p>
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
              </p>
            </CardContent>
          </Card>

          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-white/70 pt-8">
            <Link href="/terms" className="underline-offset-4 hover:underline">
              Terms & Conditions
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

