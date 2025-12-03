import { Metadata } from "next";
import { Navbar } from "@/components/ui/Navbar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Learn More | Voixly",
  description: "Dive deeper into how Voixly automates outbound calling with AI assistants and real-time tooling.",
};

const pillars = [
  {
    title: "AI Assistants",
    description:
      "Train fully branded voice agents to qualify leads, run follow-ups, or gather feedback 24/7.",
    bullets: ["Custom personas & scripts", "Live transfers & CRM syncing", "Analytics-ready transcripts"],
  },
  {
    title: "Campaign Engine",
    description:
      "Launch high-volume calling campaigns without engineering help using prebuilt playbooks.",
    bullets: ["CSV uploads + enrichment", "Smart scheduling & throttling", "Compliance controls"],
  },
  {
    title: "Insights & QA",
    description: "Track success, coach assistants, and keep every conversation on brand.",
    bullets: ["Moment-level analytics", "QA scoring & alerts", "Auto-tagged objections"],
  },
];

const highlights = [
  {
    label: "Minutes per credit",
    value: "5 min",
    detail: "Flat $0.20/min usage across every plan.",
  },
  {
    label: "Assistants deployed",
    value: "60+",
    detail: "From revenue teams to CX automation.",
  },
  {
    label: "Avg. setup time",
    value: "<30 min",
    detail: "Publish your first assistant without code.",
  },
];

const techStack = [
  {
    title: "Conversational AI stack",
    description:
      "We combine low-latency speech synthesis, LLM reasoning, and VoIP orchestration to deliver natural calls. Real-time diarization routes each utterance through our policy engine before sending it to the customer.",
    bullets: ["Streaming speech-to-text + custom NLU", "LLM guardrails tuned for B2B compliance", "Dual-channel call recording"],
  },
  {
    title: "Intelligence layer",
    description:
      "Every call is scored automatically with embeddings that surface intent, objections, sentiment, and competitor mentions. You can plug these signals into RevOps dashboards straight from Supabase or Snowflake.",
    bullets: ["Vector indexing for instant search", "Auto QA with customizable rubrics", "Webhook + API access for BI tools"],
  },
  {
    title: "Security & governance",
    description:
      "SOC2-ready controls include encrypted storage, role-based access, and per-market compliance packs (TCPA, GDPR, CASL). Call recordings never leave your region without explicit approval.",
    bullets: ["Regionalized storage + retention policies", "SSO + SCIM provisioning", "Audit trails across assistants"],
  },
];

export default function LearnMorePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(47,33,107,0.45),_transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(15,125,160,0.25),_transparent_55%)]" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <div className="px-4 pt-10 sm:px-8">
          <Navbar />
        </div>

        <section className="mx-auto mt-6 flex w-full max-w-6xl flex-1 flex-col gap-12 px-6 pb-20 pt-12 sm:px-10">
          <div className="text-center space-y-4">
            <Badge className="border border-white/20 bg-white/10 text-white tracking-wide uppercase">
              Learn more
            </Badge>
            <div className="space-y-3">
              <p className="text-sm font-semibold tracking-[0.3em] text-white/60">WHY VOIXLY</p>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                Everything you need for confident AI calling
              </h1>
            </div>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-white/70">
              Voixly combines hyper-realistic voice assistants, campaign automation, and real-time analytics so GTM
              teams can scale conversations without scaling headcount. Each feature is engineered on top of an AI-native stack that favors accuracy, supervision, and data ownership.
            </p>
          </div>

          <div className="grid gap-5 text-left sm:grid-cols-3">
            {highlights.map((item) => (
              <Card key={item.label} className="border-white/10 bg-white/5 text-white backdrop-blur">
                <CardHeader className="space-y-2">
                  <p className="text-sm uppercase tracking-wide text-white/50">{item.label}</p>
                  <p className="text-3xl font-semibold">{item.value}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-white/70">{item.detail}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-6 text-left lg:grid-cols-3">
            {pillars.map((pillar) => (
              <Card key={pillar.title} className="border-white/10 bg-white/5 text-white backdrop-blur">
                <CardHeader className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50">Pillar</p>
                  <CardTitle className="text-xl">{pillar.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm leading-relaxed text-white/75">
                  <p>{pillar.description}</p>
                  <Separator className="bg-white/10" />
                  <ul className="space-y-3">
                    {pillar.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2 text-white/85">
                        <span className="h-2 w-2 rounded-full bg-white/60" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-6">
            <div className="text-center space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50">Under the hood</p>
              <h2 className="text-3xl font-semibold tracking-tight">How the platform thinks, reacts, and learns</h2>
              <p className="mx-auto max-w-4xl text-base text-white/70">
                From speech pipelines to compliance tooling, each layer of Voixly’s architecture is designed to give RevOps teams the control they expect from enterprise software—without sacrificing the velocity of AI-native workflows.
              </p>
            </div>
            <div className="grid gap-6 text-left lg:grid-cols-3">
              {techStack.map((stack) => (
                <Card key={stack.title} className="border-white/10 bg-[#090909]/70 text-white shadow-lg ring-1 ring-white/5">
                  <CardHeader className="space-y-2">
                    <p className="text-xs font-medium uppercase tracking-[0.25em] text-white/50">Stack</p>
                    <CardTitle className="text-xl leading-snug">{stack.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm leading-relaxed text-white/80">
                    <p>{stack.description}</p>
                    <Separator className="bg-white/10" />
                    <ul className="space-y-3">
                      {stack.bullets.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-6 rounded bg-white/60" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

