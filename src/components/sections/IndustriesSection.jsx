import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Building2,
  CheckCircle2,
  Cpu,
  Headset,
  Pause,
  Play,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";
import { verifiedIndustries } from "../../data/siteContent";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import { FadeInUp } from "../ui/MotionPrimitives";

const domainFlows = [
  {
    shortTab: "01 B2B Sales",
    icon: TrendingUp,
    accentBar: "from-cobalt via-blue-500 to-cyanAccent",
    glowClass: "from-cobalt/20 via-blue-500/15 to-cyanAccent/20",
    badgeText: "text-cobalt",
    iconWrap: "bg-cobalt-50 text-cobalt border-cobalt/25",
    focus: "Lead Intake & Pipeline Workflows",
    route: "/solutions#sales-automation",
    pipeline: {
      inputLabel: "Inbound Signal",
      inputTitle: "Website Forms & Prospect Inquiries",
      engineTitle: "Sales Automation + AI Reports",
      outputLabel: "Verified Execution",
      outputTitle: "Automated Follow-ups & Web Conversion",
      summary:
        "Connects incoming prospect leads directly to automated follow-up workflows and executive AI reporting dashboards.",
    },
  },
  {
    shortTab: "02 Customer Support",
    icon: Headset,
    accentBar: "from-coralAccent via-orange-400 to-amberAccent",
    glowClass: "from-coralAccent/20 via-orange-400/15 to-amberAccent/20",
    badgeText: "text-coralAccent",
    iconWrap: "bg-orange-50 text-coralAccent border-coralAccent/25",
    focus: "24/7 Web & Voice Customer Queries",
    route: "/solutions#customer-support",
    pipeline: {
      inputLabel: "Customer Channel",
      inputTitle: "Web Chat & Voice Requests",
      engineTitle: "Customizable Chatbots + Voice AI",
      outputLabel: "Verified Execution",
      outputTitle: "Direct Branded Answers Without Search Friction",
      summary:
        "Resolves customer queries in real time across chat and voice interfaces while querying external APIs on demand.",
    },
  },
  {
    shortTab: "03 Digital Commerce",
    icon: ShoppingBag,
    accentBar: "from-brand-600 via-purple-500 to-pink-500",
    glowClass: "from-brand-600/20 via-purple-500/15 to-pink-500/20",
    badgeText: "text-brand-600",
    iconWrap: "bg-brand-50 text-brand-600 border-brand-200",
    focus: "Conversion Web & Mobile Storefronts",
    route: "/solutions#custom-engineering",
    pipeline: {
      inputLabel: "Digital Storefront",
      inputTitle: "Web & Mobile App User Journeys",
      engineTitle: "Custom Web/App + API Integration",
      outputLabel: "Verified Execution",
      outputTitle: "High-Conversion Experiences & Embedded Assistants",
      summary:
        "Unifies custom storefront development, mobile apps, and external REST API orchestration in one responsive layer.",
    },
  },
  {
    shortTab: "04 Growing SMEs",
    icon: Building2,
    accentBar: "from-emerald-600 via-teal-500 to-cyanAccent",
    glowClass: "from-emerald-500/20 via-teal-500/15 to-cyanAccent/20",
    badgeText: "text-emerald-700",
    iconWrap: "bg-emerald-50 text-emerald-700 border-emerald-200",
    focus: "Custom Internal Software & Reporting",
    route: "/solutions#reporting-apis",
    pipeline: {
      inputLabel: "Team Operations",
      inputTitle: "Internal Processes & Disparate Tools",
      engineTitle: "Custom Software + Smart Automation",
      outputLabel: "Verified Execution",
      outputTitle: "Tailored Cross-Industry Workflow Adaptability",
      summary:
        "Replaces manual team coordination with custom software modules engineered around specific operational constraints.",
    },
  },
];

const CYCLE_MS = 4800;

export default function IndustriesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % verifiedIndustries.length);
    }, CYCLE_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const activeIndustry = verifiedIndustries[activeIdx];
  const activeMeta = domainFlows[activeIdx];
  const ActiveIcon = activeMeta.icon;

  return (
    <section
      id="verified-domains"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden py-16 lg:py-24 bg-[#f3f5f9] border-t border-slate-200/70"
    >
      {/* Animated Ambient Corner Glows + Architectural Grid Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-cobalt/15 blur-[100px] animate-blob-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-96 w-96 rounded-full bg-coralAccent/10 blur-[100px] animate-blob-drift-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(rgba(15, 23, 42, 0.12) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="container-page relative z-10">
        <div className="flex flex-col items-center">
          <SectionHeading
            eyebrow="Industries & Business Functions"
            lightPrefix="Adaptable Automation Across"
            title="Verified Operational Domains"
            description="Only business functions directly supported by NuroAI's verified offerings are displayed here; select or hover any operational domain below to inspect its live automation flow."
          />
        </div>

        {/* Interactive Staggered 4-Card Matrix */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {verifiedIndustries.map((ind, idx) => {
            const meta = domainFlows[idx % domainFlows.length];
            const Icon = meta.icon;
            const isActive = idx === activeIdx;

            return (
              <FadeInUp key={ind.title} delay={idx * 0.08} className="h-full">
                <motion.article
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIdx(idx);
                    }
                  }}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className={`relative h-full flex flex-col justify-between rounded-2xl bg-white overflow-hidden cursor-pointer transition-shadow duration-300 ${
                    isActive
                      ? "ring-2 ring-cobalt/75 shadow-cardHover"
                      : "border border-slate-200/90 shadow-card hover:shadow-cardHover hover:border-slate-300"
                  }`}
                >
                  {/* Animated Active Highlight Halo */}
                  {isActive && (
                    <motion.div
                      layoutId="activeDomainWash"
                      transition={{ type: "spring", stiffness: 280, damping: 28 }}
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${meta.glowClass} opacity-35`}
                    />
                  )}

                  <div className="relative z-10">
                    {/* Top Progress / Accent Strip */}
                    <div className="relative h-1.5 w-full bg-slate-100 overflow-hidden">
                      <div className={`h-full w-full bg-gradient-to-r ${meta.accentBar} opacity-35`} />
                      {isActive && (
                        <motion.div
                          key={`domain-bar-${activeIdx}-${paused}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: paused ? 0.25 : CYCLE_MS / 1000,
                            ease: "linear",
                          }}
                          className={`origin-left absolute inset-0 bg-gradient-to-r ${meta.accentBar}`}
                        />
                      )}
                    </div>

                    <div className="p-6">
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <motion.div
                          animate={
                            isActive
                              ? { scale: [1, 1.07, 1], rotate: [0, -3, 0] }
                              : { scale: 1, rotate: 0 }
                          }
                          transition={{
                            duration: 2.8,
                            repeat: isActive ? Infinity : 0,
                            ease: "easeInOut",
                          }}
                          className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border shadow-sm ${meta.iconWrap}`}
                        >
                          <Icon className="h-6 w-6" strokeWidth={1.75} />
                        </motion.div>

                        <div className="flex items-center gap-1.5">
                          {isActive ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-700">
                              <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                              </span>
                              Active 0{idx + 1}
                            </span>
                          ) : (
                            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                              Domain 0{idx + 1}
                            </span>
                          )}
                        </div>
                      </div>

                      <h3 className="text-lg font-semibold text-ink leading-snug">
                        {ind.title}
                      </h3>

                      <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-white/90 border border-slate-200/90 px-2.5 py-1 text-[11px] font-medium text-slate-700 shadow-sm">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                        <span>{meta.focus}</span>
                      </div>

                      <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                        {ind.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {ind.capabilities.map((c) => (
                          <span
                            key={c}
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                              isActive
                                ? "border-cobalt/25 bg-white text-slate-900"
                                : "border-slate-200 bg-slate-50 text-slate-700"
                            }`}
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 px-6 py-4 bg-white/80 backdrop-blur-sm border-t border-slate-100 flex items-center justify-between">
                    <Link
                      to={meta.route}
                      onClick={(e) => e.stopPropagation()}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        isActive ? "text-cobalt underline" : "text-slate-700 hover:text-cobalt"
                      }`}
                    >
                      Explore Workflow
                      <ArrowRight
                        className={`h-3.5 w-3.5 transition-transform ${
                          isActive ? "translate-x-1" : "group-hover:translate-x-0.5"
                        }`}
                      />
                    </Link>
                    <span className="text-[10px] font-mono text-slate-400">Verified Fit</span>
                  </div>
                </motion.article>
              </FadeInUp>
            );
          })}
        </div>

        {/* Synchronized Live Adaptive Pipeline Stage (Dark AbacuX/Edmingle Glass Canvas) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 rounded-[22px] bg-[#060916] text-white border border-white/10 shadow-device relative overflow-hidden p-5 sm:p-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 12% 18%, rgba(41, 63, 255, 0.28) 0%, transparent 45%), radial-gradient(circle at 88% 82%, rgba(6, 182, 212, 0.2) 0%, transparent 45%)",
            }}
          />
          <div aria-hidden="true" className="fluted-glass-dark pointer-events-none absolute inset-0 opacity-60" />

          {/* Top Bar: Selected Domain Pill Selector + Cycle Control */}
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div className="flex flex-wrap items-center gap-2">
              {domainFlows.map((flow, idx) => {
                const selected = idx === activeIdx;
                return (
                  <button
                    key={flow.shortTab}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      selected
                        ? "text-white"
                        : "text-slate-400 hover:text-white bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="domainStagePill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-cobalt shadow-md"
                      />
                    )}
                    <span className="relative z-10">{flow.shortTab}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume automatic domain cycle" : "Pause automatic domain cycle"}
              className="self-start lg:self-auto inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-mono text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
            >
              {paused ? <Play className="h-3 w-3 text-emerald-400" /> : <Pause className="h-3 w-3 text-cyan-300" />}
              {paused ? "Paused • Click to Play" : "Auto-Cycling Flows"}
            </button>
          </div>

          {/* Animated 3-Node Live Flow Canvas */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndustry.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 pt-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-center">
                {/* Node 1: Input Signal */}
                <div className="lg:col-span-3 rounded-2xl border border-white/[0.12] bg-white/[0.04] backdrop-blur-md p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider text-cyan-300">
                    <span className="inline-flex items-center gap-1.5">
                      <Activity className="h-3.5 w-3.5" />
                      {activeMeta.pipeline.inputLabel}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                  </div>
                  <p className="mt-2.5 text-sm sm:text-base font-semibold text-white">
                    {activeMeta.pipeline.inputTitle}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{activeMeta.focus}</p>
                </div>

                {/* Animated Connector 1 -> 2 */}
                <div className="lg:col-span-1 flex items-center justify-center py-1 lg:py-0" aria-hidden="true">
                  <div className="relative h-8 w-0.5 lg:h-0.5 lg:w-full rounded-full bg-white/15 overflow-hidden">
                    <motion.div
                      animate={{ x: ["-100%", "200%"] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
                      className="hidden lg:block h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-cyan-400 to-cobalt"
                    />
                    <motion.div
                      animate={{ y: ["-100%", "200%"] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
                      className="lg:hidden w-full h-1/2 rounded-full bg-gradient-to-b from-transparent via-cyan-400 to-cobalt"
                    />
                  </div>
                </div>

                {/* Node 2: NuroAI Adaptive Core */}
                <div className="lg:col-span-3 rounded-2xl border border-cobalt/50 bg-gradient-to-br from-cobalt/25 via-[#0e1535] to-brand-600/20 backdrop-blur-md p-4 sm:p-5 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 border border-white/20">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0.5 rounded-[10px] border border-dashed border-cyan-300/40"
                      />
                      <ActiveIcon className="h-5 w-5 text-cyan-200 relative z-10" />
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-amber-200">
                        <Cpu className="h-3 w-3" />
                        NuroAI Core
                      </span>
                      <p className="text-sm font-semibold text-white">
                        {activeMeta.pipeline.engineTitle}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {activeIndustry.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] font-medium text-slate-100"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Animated Connector 2 -> 3 */}
                <div className="lg:col-span-1 flex items-center justify-center py-1 lg:py-0" aria-hidden="true">
                  <div className="relative h-8 w-0.5 lg:h-0.5 lg:w-full rounded-full bg-white/15 overflow-hidden">
                    <motion.div
                      animate={{ x: ["-100%", "200%"] }}
                      transition={{ duration: 1.6, repeat: Infinity, delay: 0.4, ease: "linear" }}
                      className="hidden lg:block h-full w-1/2 rounded-full bg-gradient-to-r from-cobalt via-emerald-400 to-transparent"
                    />
                    <motion.div
                      animate={{ y: ["-100%", "200%"] }}
                      transition={{ duration: 1.6, repeat: Infinity, delay: 0.4, ease: "linear" }}
                      className="lg:hidden w-full h-1/2 rounded-full bg-gradient-to-b from-cobalt via-emerald-400 to-transparent"
                    />
                  </div>
                </div>

                {/* Node 3: Verified Outcome */}
                <div className="lg:col-span-3 rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.07] backdrop-blur-md p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider text-emerald-300">
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5" />
                      {activeMeta.pipeline.outputLabel}
                    </span>
                    <span className="text-[10px] text-emerald-200/80">Ready</span>
                  </div>
                  <p className="mt-2.5 text-sm sm:text-base font-semibold text-white">
                    {activeMeta.pipeline.outputTitle}
                  </p>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                    {activeMeta.pipeline.summary}
                  </p>
                </div>
              </div>

              {/* Bottom Summary + CTA Bar */}
              <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Selected Domain:
                  </span>{" "}
                  <span className="text-sm font-semibold text-white">{activeIndustry.title}</span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Button to={activeMeta.route} variant="darkBlueOutline" size="sm" pill>
                    Inspect Workflow
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    to="/contact?intent=demo"
                    variant="primary"
                    size="sm"
                    pill
                    className="bg-coralAccent border-coralAccent hover:bg-[#ea582d]"
                  >
                    <Zap className="h-3.5 w-3.5" />
                    Request a Demo
                  </Button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
