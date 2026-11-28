import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  GitBranch,
  Mic,
  MousePointer2,
  Sparkles,
  TrendingUp,
  Webhook,
} from "lucide-react";
import Button from "../ui/Button";
import { FloatingCard } from "../ui/MotionPrimitives";

const marqueeCapabilities = [
  "AI Workflow Automation",
  "Sales Pipeline Triggers",
  "Custom Business Chatbots",
  "Voice Recognition Support",
  "Automated AI Reports",
  "External REST API Integration",
  "Conversion Web Development",
  "Mobile & Custom Software",
];

const placeholderClients = [
  "[Client Logo Slot 01]",
  "[Client Logo Slot 02]",
  "[Client Logo Slot 03]",
  "[Client Logo Slot 04]",
  "[Client Logo Slot 05]",
  "[Client Logo Slot 06]",
];

export default function HeroSection() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const dashboardRotateX = useTransform(scrollYProgress, [0, 0.45], [10, 0]);
  const dashboardScale = useTransform(scrollYProgress, [0, 0.45], [0.94, 1]);

  return (
    <section ref={heroRef} className="relative overflow-hidden hero-aurora-bg pt-24 sm:pt-32">
      {/* Edmingle-inspired vertical fluted glass overlay */}
      <div aria-hidden="true" className="fluted-glass pointer-events-none absolute inset-0 opacity-75" />

      <div className="container-page relative z-10 pb-12 sm:pb-16">
        {/* Centered Edmingle Editorial Hero Block */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-cobalt/35 bg-white/80 backdrop-blur-sm px-4 py-1.5 text-xs font-medium text-cobalt shadow-card mb-6">
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI Automation, Chatbots &amp; Custom Software Platform</span>
          </div>

          <h1 className="display-h1 text-ink">
            <span className="font-extralight">Turn Business Workflows Into </span>
            <span className="relative inline-block font-semibold">
              Growth.
              <svg
                aria-hidden="true"
                viewBox="0 0 180 14"
                className="absolute -bottom-1.5 left-0 w-full h-3 text-cobalt"
                fill="none"
              >
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.85, delay: 0.25, ease: "easeOut" }}
                  d="M3 10.5C58 2.5 122 2.5 177 9.5"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <br />
            <span className="font-semibold">Automate Operations. </span>
            <span className="font-extralight">Scale Faster.</span>
          </h1>

          <p className="mt-5 mx-auto max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">
            Unify sales automation, customizable AI chatbots, automated reporting, and custom web &amp; mobile engineering — structured into one scalable NuroAI ecosystem.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Button to="/products" variant="cobaltOutline" size="lg">
              Explore Products
            </Button>
            <Button to="/contact?intent=demo" variant="primary" size="lg">
              Request a Demo
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>

        {/* Edmingle Floating Micro-Cards + Animated Wandering Cursors */}
        <div className="relative mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-center">
          {/* Animated wandering cursors on desktop */}
          <motion.div
            aria-hidden="true"
            animate={{
              x: [12, 165, 90, 12],
              y: [-16, -26, -8, -16],
            }}
            transition={{ duration: 9, repeat: Infinity, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex pointer-events-none absolute left-4 -top-2 z-30 items-center gap-1"
          >
            <MousePointer2 className="h-5 w-5 fill-cobalt text-white drop-shadow" />
            <span className="rounded-full bg-cobalt px-2 py-0.5 text-[10px] font-medium text-white shadow">
              Automation
            </span>
          </motion.div>

          <motion.div
            aria-hidden="true"
            animate={{
              x: [-10, -150, -70, -10],
              y: [-14, -26, -6, -14],
            }}
            transition={{ duration: 10.5, repeat: Infinity, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex pointer-events-none absolute right-6 -top-2 z-30 items-center gap-1"
          >
            <MousePointer2 className="h-5 w-5 fill-brand-600 text-white drop-shadow" />
            <span className="rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-medium text-white shadow">
              AI Chat
            </span>
          </motion.div>

          {/* Floating Left Micro-Card: Workflow Trigger */}
          <div className="lg:col-span-3">
            <FloatingCard delay={0} yOffset={8}>
              <div className="rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-floatCard">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                    <GitBranch className="h-4 w-4 text-cobalt" />
                    Sales Automation
                  </span>
                  <span className="rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10px] font-medium text-amber-800">
                    Concept
                  </span>
                </div>
                <div className="space-y-1.5 text-[11px] text-slate-600">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Lead captured via Web API
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-cobalt" />
                    AI routed &amp; summary sent
                  </div>
                </div>
              </div>
            </FloatingCard>
          </div>

          {/* Center Micro-Card: AI Reports Sparkline */}
          <div className="lg:col-span-3">
            <FloatingCard delay={1.2} yOffset={10}>
              <div className="rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-floatCard">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[11px] text-slate-500">AI Reports (Concept)</div>
                    <div className="text-lg font-bold text-slate-950">Automated</div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                    <TrendingUp className="h-3 w-3" /> Live Sync
                  </span>
                </div>
                <svg viewBox="0 0 180 34" className="mt-2 h-8 w-full">
                  <path
                    d="M2 28 C35 26, 55 14, 85 18 C115 22, 138 6, 178 4"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </FloatingCard>
          </div>

          {/* Right-Center Micro-Card: Conversational Agent */}
          <div className="lg:col-span-3">
            <FloatingCard delay={2.1} yOffset={7}>
              <div className="rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-floatCard">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                    <Bot className="h-4 w-4 text-brand-600" />
                    AI Chatbot Agent
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium text-cyan-700 bg-cyan-50 px-2 py-0.5 rounded-full">
                    <Mic className="h-3 w-3" /> Voice
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Custom tone, API data lookup, and cross-industry adaptability.
                </p>
              </div>
            </FloatingCard>
          </div>

          {/* Right Micro-Card: API + Engineering */}
          <div className="lg:col-span-3">
            <FloatingCard delay={0.8} yOffset={9}>
              <div className="rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-floatCard">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                    <Webhook className="h-4 w-4 text-coralAccent" />
                    API &amp; Web Stack
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Web, mobile apps &amp; custom software built to convert.
                </p>
              </div>
            </FloatingCard>
          </div>
        </div>

        {/* Edmingle 3D Un-Tilting Dashboard + AbacuX Safari KPI Frame */}
        <div className="mt-8 sm:mt-10 [perspective:1400px]">
          <motion.div
            style={{ rotateX: dashboardRotateX, scale: dashboardScale }}
            className="mx-auto max-w-5xl rounded-[24px] ring-8 ring-white/50 border border-slate-200/80 bg-white shadow-device overflow-hidden"
          >
            {/* Dark App Header + Left Sidebar Hybrid */}
            <div className="flex items-center justify-between bg-[#0E1122] px-4 py-2.5 text-white border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 text-xs font-medium text-slate-200">
                  NuroAI Command Workspace
                </span>
              </div>
              <span className="rounded-full bg-amber-500/20 border border-amber-400/30 px-2.5 py-0.5 text-[10px] font-mono text-amber-200">
                Concept UI Preview
              </span>
            </div>

            <div className="grid grid-cols-12 bg-slate-50">
              <aside className="hidden md:flex md:col-span-3 flex-col gap-1 bg-[#0E1122] p-4 text-xs text-slate-300">
                {[
                  "Overview",
                  "Sales Automation",
                  "AI Chatbots",
                  "AI Reports",
                  "API Integrations",
                  "Custom Apps",
                ].map((nav, idx) => (
                  <div
                    key={nav}
                    className={`rounded-lg px-3 py-2 font-medium ${
                      idx === 0 ? "bg-cobalt text-white" : "text-slate-400"
                    }`}
                  >
                    {nav}
                  </div>
                ))}
              </aside>

              <div className="col-span-12 md:col-span-9 p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      Unified Operations &amp; AI Telemetry (Sample Concept)
                    </div>
                    <div className="text-xs text-slate-500">
                      Placeholder visual demonstrating AbacuX-style clarity &amp; Edmingle layout
                    </div>
                  </div>
                  <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-mono text-slate-600">
                    Concept Mockup
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: "AI Workflows", val: "Module 01", tone: "text-cobalt" },
                    { label: "Chatbots", val: "Web + Voice", tone: "text-brand-600" },
                    { label: "AI Reports", val: "Automated", tone: "text-emerald-600" },
                    { label: "API Links", val: "Connected", tone: "text-coralAccent" },
                  ].map((kpi) => (
                    <div
                      key={kpi.label}
                      className="rounded-xl border border-slate-200/90 bg-white p-3 shadow-card"
                    >
                      <div className="text-[11px] text-slate-500">{kpi.label}</div>
                      <div className={`mt-1 text-sm sm:text-base font-bold ${kpi.tone}`}>
                        {kpi.val}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-8 rounded-xl border border-slate-200/90 bg-white p-4 shadow-card">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-slate-800">
                        Workflow Activity Trend (Sample Graphic)
                      </span>
                      <span className="text-[11px] font-mono text-emerald-600">
                        Placeholder
                      </span>
                    </div>
                    <svg viewBox="0 0 360 80" className="w-full h-20">
                      <defs>
                        <linearGradient id="heroChartFill" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="#293FFF" stopOpacity="0.22" />
                          <stop offset="100%" stopColor="#293FFF" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 64 C50 60, 80 34, 130 40 C180 46, 220 18, 275 24 C315 28, 338 10, 360 8 L360 80 L0 80 Z"
                        fill="url(#heroChartFill)"
                      />
                      <path
                        d="M0 64 C50 60, 80 34, 130 40 C180 46, 220 18, 275 24 C315 28, 338 10, 360 8"
                        fill="none"
                        stroke="#293FFF"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <div className="sm:col-span-4 rounded-xl border border-slate-200/90 bg-white p-4 shadow-card flex flex-col justify-between">
                    <div className="text-xs font-semibold text-slate-800">
                      Channel Mix (Sample)
                    </div>
                    <div className="my-2 flex items-center justify-center">
                      <div className="h-16 w-16 rounded-full border-[7px] border-cobalt border-r-cyanAccent border-b-brand-500 flex items-center justify-center text-[11px] font-bold text-slate-900">
                        AI Suite
                      </div>
                    </div>
                    <div className="text-[11px] text-slate-500 text-center">
                      Web • Chat • APIs
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Edmingle Dual-Row Opposing Trust & Capability Marquee */}
      <div className="bg-white border-y border-slate-200/80 py-7 space-y-4 overflow-hidden">
        <div className="mask-edge-x overflow-hidden">
          <div className="flex w-max animate-marquee-left gap-4">
            {[...marqueeCapabilities, ...marqueeCapabilities].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mask-edge-x overflow-hidden">
          <div className="flex w-max animate-marquee-right gap-4">
            {[...placeholderClients, ...placeholderClients, ...placeholderClients].map(
              (slot, i) => (
                <span
                  key={`${slot}-${i}`}
                  className="inline-flex items-center rounded-lg border border-dashed border-slate-300 bg-white px-4 py-1.5 text-[11px] font-mono text-slate-400 whitespace-nowrap"
                >
                  {slot}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
