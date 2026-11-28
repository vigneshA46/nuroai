import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Bot,
  Code2,
  GitBranch,
  Mic,
  TrendingUp,
  Webhook,
  Zap,
} from "lucide-react";
import logoImg from "../../assets/bgnura.png";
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

const heroCards = [
  {
    icon: GitBranch,
    label: "Sales Automation",
    metric: "Workflow 01",
    tag: "Concept",
    color: "text-cobalt bg-cobalt-50",
  },
  {
    icon: Bot,
    label: "AI Chatbots",
    metric: "Web + Voice",
    tag: "Ready",
    color: "text-brand-600 bg-brand-50",
  },
  {
    icon: TrendingUp,
    label: "AI Reports",
    metric: "Automated",
    tag: "Insights",
    color: "text-emerald-600 bg-emerald-50",
  },
  {
    icon: Webhook,
    label: "API Integration",
    metric: "REST + Web",
    tag: "Connected",
    color: "text-coralAccent bg-orange-50",
  },
  {
    icon: Code2,
    label: "Custom Software",
    metric: "Web & Apps",
    tag: "Verified",
    color: "text-cyan-700 bg-cyan-50",
  },
];

export default function HeroSection() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const dashboardRotateX = useTransform(scrollYProgress, [0, 0.45], [8, 0]);
  const dashboardScale = useTransform(scrollYProgress, [0, 0.45], [0.95, 1]);

  return (
    <section ref={heroRef} className="relative overflow-hidden bg-[#f8f8f8] pt-20 sm:pt-24">
      {/* AbacuX-Style Dark Rounded Inset Hero Card */}
      <div className="container-page pb-10 sm:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[22px] bg-[#040610] text-white shadow-device px-5 pt-12 pb-8 sm:px-7 sm:pt-16 sm:pb-10 lg:px-10 lg:pt-20 lg:pb-12"
        >
          {/* Ambient AbacuX Deep Cobalt/Navy Corner Mesh + Edmingle Fluted Ribbing */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 55% 60% at 88% 18%, rgba(41, 63, 255, 0.46) 0%, transparent 68%), radial-gradient(ellipse 48% 55% at 15% 88%, rgba(37, 99, 235, 0.34) 0%, transparent 65%), radial-gradient(circle at 50% 100%, rgba(109, 40, 217, 0.22) 0%, transparent 55%)",
            }}
          />
          <div
            aria-hidden="true"
            className="fluted-glass-dark pointer-events-none absolute inset-0 opacity-45"
          />

          {/* Top 2-Column AbacuX Hero Split */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Headline + Curved Pill CTAs */}
            <div className="lg:col-span-7 space-y-7">
              <h1 className="font-display text-[2.35rem] leading-[1.08] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06] font-medium tracking-[-0.03em] text-white">
                <span className="relative inline-block">
                  Powerful
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 210 14"
                    className="absolute -bottom-1.5 left-0 w-full h-3 text-white"
                    fill="none"
                  >
                    <motion.path
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.85, delay: 0.2, ease: "easeOut" }}
                      d="M3 10.5C68 3 142 3 207 9.5"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                AI automation{" "}
                <span className="font-extralight text-slate-200">software for</span>{" "}
                businesses
              </h1>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Button to="/products" variant="darkBlueOutline" size="lg" pill>
                  Explore Products
                </Button>
                <Button
                  to="/contact?intent=demo"
                  variant="primary"
                  size="lg"
                  pill
                  className="bg-coralAccent border-coralAccent hover:bg-[#ea582d]"
                >
                  <Zap className="h-4 w-4" />
                  Request a Demo
                </Button>
              </div>
            </div>

            {/* Right NuroAI Brand + Summary Paragraph (AbacuX style) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3.5">
                <div className="h-14 w-14 rounded-2xl bg-white p-1 flex items-center justify-center shadow-lg shrink-0">
                  <img src={logoImg} alt="NuroAI emblem" className="h-full w-full object-contain" />
                </div>
                <div className="leading-tight">
                  <div className="text-3xl font-bold tracking-tight text-white">NuroAI</div>
                  <div className="font-brandSub text-[10.5px] font-semibold uppercase tracking-[0.19em] text-slate-100 mt-1">
                    AI &amp; Automation
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed">
                NuroAI is a modular AI automation and custom software platform built for growing businesses and operational teams. Unify sales automation, customizable chatbots, automated AI reporting, and custom web &amp; mobile engineering in one connected ecosystem.
              </p>
            </div>
          </div>

          {/* Bottom Row inside Dark Hero Card: AbacuX-Style Floating White Summary Cards */}
          <div className="relative z-10 mt-12 pt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {heroCards.map((card, i) => (
              <FloatingCard key={card.label} delay={i * 0.45} yOffset={5} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-2xl bg-white p-4 text-slate-900 shadow-floatCard transition-transform duration-200 hover:-translate-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-500 whitespace-nowrap">{card.label}</span>
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${card.color}`}
                    >
                      <card.icon className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-baseline justify-between gap-2">
                    <span className="text-[15px] font-bold text-slate-950 whitespace-nowrap">{card.metric}</span>
                    <span className="text-[10px] font-mono text-emerald-600 whitespace-nowrap shrink-0">{card.tag}</span>
                  </div>
                </div>
              </FloatingCard>
            ))}
          </div>
        </motion.div>

        {/* Edmingle 3D Un-Tilting Interactive Command Workspace Showcase Below Hero Card */}
        <div className="mt-10 sm:mt-12 [perspective:1400px]">
          <motion.div
            style={{ rotateX: dashboardRotateX, scale: dashboardScale }}
            className="mx-auto max-w-6xl rounded-[24px] ring-8 ring-white/80 border border-slate-200/90 bg-white shadow-device overflow-hidden"
          >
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
                      Placeholder visual combining AbacuX KPI clarity &amp; Edmingle interactive layout
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-mono text-slate-600">
                    <Mic className="h-3 w-3 text-cobalt" /> Voice + Chat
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

      {/* Dual-Row Opposing Trust & Capability Marquee */}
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
                  className="inline-flex items-center rounded-full border border-dashed border-slate-300 bg-white px-4 py-1.5 text-[11px] font-mono text-slate-400 whitespace-nowrap"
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
