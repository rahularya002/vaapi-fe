import { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/ui/Navbar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PricingCheckoutCard } from "@/components/pricing/PricingCheckoutCard";
import { USER_RATE_PER_MINUTE, creditsToMinutes } from "@/lib/billing";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing | Voixly",
  description:
    "Transparent pay-as-you-go pricing for AI-powered voice calls. Only pay for the minutes you use with secure Stripe checkout.",
};

type PlanDefinition = {
  name: string;
  description: string;
  badge?: string | null;
  amount: number;
  credits: number;
  extras: string[];
  cta: string;
};

const planDefinitions: PlanDefinition[] = [
  {
    name: "Basic",
    description: "Launch fast with a bonus cushion for testing.",
    amount: 100,
    credits: 125,
    badge: null,
    extras: ["1 AI assistant", "2 active campaigns", "Lead upload + smart dialer", "Standard analytics", "Email support"],
    cta: "Top up $100",
  },
  {
    name: "Pro",
    description: "Scale multi-team workflows with collaboration.",
    amount: 250,
    credits: 330,
    badge: "Most popular",
    extras: [
      "4 AI assistants",
      "Unlimited campaigns",
      "Workflow automations + lead scoring",
      "Team analytics dashboard",
      "Priority chat + email support",
    ],
    cta: "Top up $250",
  },
  {
    name: "Premium",
    description: "High-volume calling with ops-level controls.",
    amount: 500,
    credits: 700,
    badge: null,
    extras: [
      "10 AI assistants",
      "Unlimited campaigns + workspaces",
      "Playbooks, QA scoring, compliance tools",
      "Real-time insights & alerts",
      "Dedicated success manager",
    ],
    cta: "Top up $500",
  },
];

const plans = planDefinitions.map((plan) => {
  const bonus = Math.max(0, plan.credits - plan.amount);
  const minutes = Math.round(creditsToMinutes(plan.credits));
  return {
    ...plan,
    bonus,
    minutes,
    price: `$${plan.amount}`,
    features: [
      `${plan.credits} credits${bonus ? ` (+${bonus} bonus)` : ""}`,
      `≈ ${minutes} call minutes at $${USER_RATE_PER_MINUTE.toFixed(2)}/min`,
      ...plan.extras,
    ],
  };
});

type SearchParams = Record<string, string | string[] | undefined>;

function getParamValue(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

function parseNumber(value?: string | string[]) {
  const raw = getParamValue(value);
  if (!raw) return undefined;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : undefined;
}

export default async function PricingPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const amountParam = parseNumber(params?.amount);
  const bonusParam = parseNumber(params?.bonus);
  const selection =
    amountParam && amountParam >= 10
      ? {
          amount: Math.round(amountParam),
          bonusCredits: Math.max(0, Math.round(bonusParam ?? 0)),
        }
      : undefined;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(62,30,115,0.4),_transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(10,131,171,0.25),_transparent_55%)]" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <div className="px-4 pt-10 sm:px-8">
          <Navbar />
        </div>

        <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 py-16 text-center sm:px-10">
          <div className="space-y-5">
            <Badge className="mx-auto border border-white/15 bg-white/5 text-white/90">
              Flexible, pay-as-you-go
            </Badge>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Pricing that scales with your call volume
            </h1>
            <p className="mx-auto max-w-3xl text-lg text-white/70">
              Choose the plan that matches your workflow and keep calls on a flat ${USER_RATE_PER_MINUTE.toFixed(
                2
              )}/minute. No hidden fees, ever.
            </p>
          </div>

          <div className="mt-12 grid gap-6 text-left md:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan) => {
              const href = `/pricing?amount=${plan.amount}&bonus=${plan.bonus}#pricing-checkout`;
              return (
                <Card
                  key={plan.name}
                  className={cn(
                    "relative flex h-full flex-col border-white/10 bg-white/5 py-6 text-white shadow-[0px_20px_40px_rgba(8,8,10,0.35)] backdrop-blur",
                    plan.badge && "border-white/30 bg-white/10"
                  )}
                >
                  <CardHeader className="space-y-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-2xl">{plan.name}</CardTitle>
                      {plan.badge ? (
                        <Badge variant="secondary" className="border border-white/30 bg-white/20 text-xs text-white">
                          {plan.badge}
                        </Badge>
                      ) : null}
                    </div>
                    <div>
                      <p className="text-4xl font-semibold">{plan.price}</p>
                      <p className="text-sm text-white/60">{plan.description}</p>
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col space-y-4">
                    <Separator className="bg-white/10" />
                    <ul className="space-y-3 text-sm text-white/80">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2">
                          <span className="inline-flex h-2 w-2 rounded-full bg-white/50" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-4">
                      <Link
                        href={href}
                        className={cn(
                          buttonVariants({ size: "lg" }),
                          "w-full bg-white text-black hover:bg-white/90",
                          plan.badge && "bg-[#E4F72E] text-black hover:bg-[#d4e829]"
                        )}
                      >
                        {plan.cta}
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div id="pricing-checkout" className="mt-16 w-full text-left">
            <Card className="border-white/10 bg-white/5 backdrop-blur">
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-2xl text-white">Add minutes as you need them</CardTitle>
                    <CardDescription className="text-white/60">
                      Buy credits through Stripe Checkout. Credits convert to minutes automatically at ${USER_RATE_PER_MINUTE.toFixed(
                        2
                      )}/min.
                    </CardDescription>
                  </div>
                  <Badge className="border border-white/15 bg-white/10 text-white">Powered by Stripe</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <PricingCheckoutCard selection={selection} />
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Footer with Legal Links */}
        <footer className="mt-20 border-t border-white/10 py-8">
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/60">
              <Link href="/terms" className="hover:text-white transition">
                Terms & Conditions
              </Link>
              <span>·</span>
              <Link href="/privacy" className="hover:text-white transition">
                Privacy Policy
              </Link>
              <span>·</span>
              <Link href="/refund" className="hover:text-white transition">
                Refund Policy
              </Link>
            </div>
            <p className="text-center text-xs text-white/40 mt-4">
              © {new Date().getFullYear()} Voixly. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}

