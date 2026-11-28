import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Blocks,
  Bot,
  CheckCircle2,
  Code2,
  Cpu,
  GitBranch,
  Lock,
  Sparkles,
  TrendingUp,
  Webhook,
} from "lucide-react";
import { techIntegrations } from "../../data/siteContent";
import ParticleField from "../ui/ParticleField";
import Button from "../ui/Button";

const architectureSlides = [
  {
    title: "API-First System Connectivity",
    description:
      "Verified REST and external API integration roadmap enables NuroAI workflows and chatbots to pull live context cleanly.",
    points: [
      "Structured webhook & REST API orchestration",
      "Modular connectors ready for CRM / ERP mapping",
    ],
  },
  {
    title: "Controlled Data Boundaries",
    description:
      "Designed around clean separation between client workspaces, form payloads, and external AI model endpoints.",
    points: [
      "Environment-scoped endpoint & secret management",
      "Role-aware portal foundations for Phase 3 expansion",
    ],
  },
  {
    title: "Custom Deployment Flexibility",
    description:
      "Backed by NuroAI's custom web, mobile app, and software engineering capabilities to fit existing corporate stacks.",
    points: [
      "Custom web/mobile UI & backend integrations",
      "Extensible architecture without rigid template lock-in",
    ],
  },
];

const developerCards = [
  {
    icon: Webhook,
    title: "Webhook Triggers",
    desc: "Trigger automated workflows instantly from forms, apps, and external API events.",
  },
  {
    icon: Code2,
    title: "REST API Integration",
    desc: "Connect chatbots and reporting dashboards to verified internal and external data APIs.",
  },
  {
    icon: Blocks,
    title: "Modular Connectors",
    desc: "Extensible integration slots prepared for CRM, WhatsApp, Slack, and ERP pipelines.",
  },
  {
    icon: Cpu,
    title: "Custom App SDKs",
    desc: "Embed NuroAI conversational and automation layers inside custom web & mobile apps.",
  },
];

export default function TechIntegrationsSection() {
  const [secIdx, setSecIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecIdx((prev) => (prev + 1) % architectureSlides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Edmingle Meet-Veda-AI Inspired Dark Particle + Eclipse Orb Showcase */}
      <section className="relative overflow-hidden bg-[#08090f] py-20 lg:py-28 text-white">
        <ParticleField />

        {/* Breathing Eclipse Glow Orb */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 flex items-center justify-center"
        >
          <div className="h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-gradient-to-tr from-[#293FFF] via-[#06B6D4] to-[#6D28D9] opacity-40 blur-[90px] animate-orb-breathe" />
        </div>

        <div className="container-page relative z-10">
          {/* Eclipse Ring + Display Heading */}
          <div className="text-center max-w-3xl mx-auto">
            <div className="mx-auto mb-5 h-14 w-14 rounded-full bg-gradient-to-tr from-[#293FFF] to-[#47B2FF] p-[4px] shadow-[0_0_35px_rgba(41,63,255,0.65)] animate-orb-breathe">
              <div className="h-full w-full rounded-full bg-[#08090f]" />
            </div>

            <h2 className="display-h2 text-white">
              <span className="font-extralight">Meet </span>
              <span className="font-semibold bg-gradient-to-r from-[#5B8CFF] to-[#47B2FF] bg-clip-text text-transparent">
                NuroAI Intelligence
              </span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-300">
              Context-aware automation, customizable chatbots, and automated reporting engineered to unify your entire operational workflow.
            </p>
          </div>

          {/* 3-Card Veda-Style Asymmetric Dark Bento Grid */}
          <div className="mt-14 space-y-6">
            {/* Top Full-Width Bento Card */}
            <div className="dark-bento-card p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Workflow &amp; Sales Automation
                </span>
                <h3 className="text-2xl sm:text-3xl font-semibold text-white">
                  Intelligent routing, automated triggers, and live execution visibility.
                </h3>
                <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                  Replace repetitive manual handoffs with configurable AI workflow stages connected cleanly to your web forms and APIs.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  {
                    badge: "Triggered",
                    tone: "text-emerald-300 border-emerald-400/25 bg-emerald-500/10",
                    title: "Inbound Sales Inquiry",
                    sub: "Auto-classified and routed via API",
                  },
                  {
                    badge: "Active",
                    tone: "text-cyan-300 border-cyan-400/25 bg-cyan-500/10",
                    title: "AI Report Scheduled",
                    sub: "Weekly operational digest prepared",
                  },
                ].map((tile) => (
                  <div
                    key={tile.title}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <GitBranch className="h-4 w-4 text-cyanAccent" />
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-mono ${tile.tone}`}
                      >
                        {tile.badge}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-white">{tile.title}</div>
                    <div className="text-xs text-slate-400">{tile.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom 2-Column Bento Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="dark-bento-card p-6 sm:p-8 space-y-5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-brand-200">
                  <Bot className="h-3.5 w-3.5" />
                  Conversational &amp; Voice AI
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold text-white">
                  Tailored chatbots that adapt to your brand and external APIs.
                </h3>
                <div className="rounded-xl border border-white/10 bg-black/40 p-4 space-y-2 text-xs text-slate-300">
                  <div className="text-slate-400 font-mono">Concept Assistant Stream</div>
                  <div className="rounded-lg bg-white/5 px-3 py-2">
                    Visitor: &ldquo;Can you customize chatbot behavior and voice support?&rdquo;
                  </div>
                  <div className="rounded-lg bg-cobalt/30 border border-cobalt/40 px-3 py-2 text-white">
                    NuroAI: Yes — appearance, conversational logic, voice commands, and API lookups are built to adapt per business.
                  </div>
                </div>
              </div>

              <div className="dark-bento-card p-6 sm:p-8 space-y-5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-amber-200">
                  <TrendingUp className="h-3.5 w-3.5" />
                  AI Reports &amp; Business Insights
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold text-white">
                  Automated reports that surface operational clarity in seconds.
                </h3>
                <div className="rounded-xl border border-white/10 bg-black/40 p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Sample Metrics Preview</span>
                    <span className="font-mono text-cyan-300">Concept Chart</span>
                  </div>
                  <div className="flex items-end gap-2 h-20 pt-2">
                    {[38, 55, 48, 72, 66, 88, 95].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: "20%" }}
                        whileInView={{ height: `${h}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.06 }}
                        className="flex-1 rounded-t-md bg-gradient-to-t from-cobalt to-cyanAccent"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Edmingle Security & Architecture Progress Carousel */}
          <div className="mt-20 pt-16 border-t border-white/10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-mono text-slate-300 mb-3">
                  <Lock className="h-3.5 w-3.5 text-cyanAccent" />
                  Architecture &amp; Trust Principles
                </span>
                <h3 className="display-h2 text-white">
                  <span className="font-extralight">Designed for </span>
                  <span className="font-semibold">Reliability &amp; Control</span>
                </h3>
              </div>
              <p className="text-xs text-slate-400 max-w-sm">
                Focuses strictly on verified capabilities and architecture design—no unsupported compliance badges are displayed.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-3">
                {architectureSlides.map((slide, idx) => {
                  const isActive = idx === secIdx;
                  return (
                    <button
                      key={slide.title}
                      type="button"
                      onClick={() => setSecIdx(idx)}
                      className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all ${
                        isActive
                          ? "bg-white/[0.06] border-cobalt/70"
                          : "bg-transparent border-white/10 hover:border-white/25"
                      }`}
                    >
                      <div className="text-base font-semibold text-white">{slide.title}</div>
                      {isActive && (
                        <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {slide.description}
                        </p>
                      )}
                      <div className="mt-3 h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
                        {isActive && (
                          <motion.div
                            key={`sec-${secIdx}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 8, ease: "linear" }}
                            className="origin-left h-full bg-gradient-to-r from-cobalt to-cyanAccent"
                          />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={architectureSlides[secIdx].title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="dark-bento-card p-6 sm:p-8 space-y-5"
                  >
                    <div className="text-xs font-mono uppercase tracking-wider text-cyan-300">
                      Architecture Pillar 0{secIdx + 1}
                    </div>
                    <h4 className="text-2xl font-semibold text-white">
                      {architectureSlides[secIdx].title}
                    </h4>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      {architectureSlides[secIdx].description}
                    </p>
                    <ul className="space-y-2.5 pt-2">
                      {architectureSlides[secIdx].points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2.5 text-sm text-slate-200">
                          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-10 text-center">
              <Button to="/contact?intent=demo" variant="white" size="lg">
                Discuss Architecture &amp; Demo
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Edmingle Ecosystem Marquee + Developer-Friendly 4-Card API Section */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80 overflow-hidden">
        <div className="container-page text-center max-w-3xl mx-auto">
          <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-mono text-cobalt mb-4">
            Ecosystem &amp; Developer APIs
          </span>
          <h2 className="display-h2 text-ink">
            <span className="font-extralight">Built to Fit Into </span>
            <span className="font-semibold">Your Tech Ecosystem</span>
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Verified technical capabilities paired with open integration slots ready to map to your organization&apos;s tools.
          </p>
        </div>

        {/* Opposing Integration Marquees */}
        <div className="mt-10 space-y-4">
          <div className="mask-edge-x overflow-hidden">
            <div className="flex w-max animate-marquee-left gap-4">
              {[...techIntegrations.verifiedCapabilities, ...techIntegrations.verifiedCapabilities, ...techIntegrations.verifiedCapabilities].map(
                (item, i) => (
                  <div
                    key={`${item.name}-${i}`}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 shadow-card whitespace-nowrap"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">{item.name}</div>
                      <div className="text-[10px] text-slate-500">{item.category}</div>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>

          <div className="mask-edge-x overflow-hidden">
            <div className="flex w-max animate-marquee-right gap-4">
              {[...techIntegrations.integrationPlaceholders, ...techIntegrations.integrationPlaceholders, ...techIntegrations.integrationPlaceholders].map(
                (item, i) => (
                  <div
                    key={`${item.name}-${i}`}
                    className="flex items-center gap-3 rounded-xl border border-dashed border-amber-300 bg-amber-50/70 px-5 py-3 whitespace-nowrap"
                  >
                    <Blocks className="h-4 w-4 text-amber-700 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-amber-950">{item.name}</div>
                      <div className="text-[10px] text-amber-700">{item.status}</div>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        {/* 4-Card Developer-Friendly Grid */}
        <div className="container-page mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {developerCards.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-slate-200 bg-canvas p-6 shadow-card hover:-translate-y-1 hover:shadow-cardHover transition-all"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cobalt-50 text-cobalt mb-4">
                <card.icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-ink">{card.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
