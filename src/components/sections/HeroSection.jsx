import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  Award,
  Bot,
  Code2,
  GraduationCap,
  Lock,
  ShieldCheck,
  Wallet,
  Zap,
} from "lucide-react";
import logoImg from "../../assets/bgnura.png";
import Button from "../ui/Button";
import { FloatingCard } from "../ui/MotionPrimitives";

const marqueeCapabilities = [
  "NuroAI Learning Student Portal",
  "NuroAI Admin 16-Module Console",
  "AI Workflow Automation",
  "Custom Business Chatbots",
  "Voice Recognition Support",
  "Automated AI Reports",
  "External REST API Integration",
  "Custom Web & Mobile Software",
];

const lmsCapabilityMarquee = [
  "Multi-Tenant Institutions & Branches",
  "Dynamic On-Video Learner Watermark",
  "Concurrent Stream Limit Lock",
  "Topic Question Bank & Randomized Tests",
  "Batch Timetable & Smart Attendance",
  "Fee Installments & Coin Wallet Refunds",
  "Public Verify-Link Certificates",
  "Staff Two-Factor Auth & Audit Log",
];

const heroCards = [
  {
    icon: GraduationCap,
    label: "NuroAI LMS",
    metric: "Student + Admin",
    tag: "Live",
    color: "text-cobalt bg-cobalt-50",
  },
  {
    icon: ShieldCheck,
    label: "Video Security",
    metric: "Watermarked",
    tag: "Protected",
    color: "text-brand-600 bg-brand-50",
  },
  {
    icon: Bot,
    label: "AI Chatbots",
    metric: "Web + Voice",
    tag: "Ready",
    color: "text-emerald-600 bg-emerald-50",
  },
  {
    icon: Wallet,
    label: "Fees & Wallet",
    metric: "Plans + Coins",
    tag: "Built-in",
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

const workspaceViews = [
  {
    nav: "Overview",
    title: "NuroAI LMS & Intelligence Workspace",
    subtitle: "Unified view of Student Learning, Institute Operations, and Custom AI Workflows",
    badge: "Dual Portal Active",
    kpis: [
      { label: "LMS Portals", val: "Client + Admin", tone: "text-cobalt" },
      { label: "Video Security", val: "Watermarked", tone: "text-brand-600" },
      { label: "Institute Suite", val: "16 Modules", tone: "text-emerald-600" },
      { label: "Custom AI Stack", val: "API Ready", tone: "text-coralAccent" },
    ],
    chartLabel: "Course Progress & Batch Revenue Visibility",
    chartTag: "Live Metrics",
    donutLabel: "nuro. LMS",
    donutSub: "Client • Admin • APIs",
  },
  {
    nav: "Student Portal",
    title: "NuroAI Learning — Calm Learner Experience",
    subtitle: "White-labeled student workspaces featuring Continue Learning & protected lessons",
    badge: "nurorilms.nuroai.in",
    kpis: [
      { label: "Course Library", val: "Categorized", tone: "text-cobalt" },
      { label: "Lesson Player", val: "Watermark", tone: "text-brand-600" },
      { label: "Wallet Refunds", val: "30d / <20%", tone: "text-emerald-600" },
      { label: "Devices", val: "Session Lock", tone: "text-coralAccent" },
    ],
    chartLabel: "Lesson Completion & Test Attempt Review",
    chartTag: "Learner View",
    donutLabel: "Student",
    donutSub: "Video • Tests • Certs",
  },
  {
    nav: "Admin Panel",
    title: "NuroAI Admin — Multi-Tenant Institute Hub",
    subtitle: "Manage institutions, branches, batches, timetables, fees, and immutable audit logs",
    badge: "nuroailmsadmin.nuroai.in",
    kpis: [
      { label: "Role Access", val: "4 Tiers", tone: "text-cobalt" },
      { label: "Attendance", val: "75% Alerts", tone: "text-brand-600" },
      { label: "Payments", val: "Receipts R+", tone: "text-emerald-600" },
      { label: "Audit Trail", val: "Immutable", tone: "text-coralAccent" },
    ],
    chartLabel: "7 / 30 / 90-Day Collections & Enrolments",
    chartTag: "Institute Admin",
    donutLabel: "16 Tabs",
    donutSub: "Batches • Fees • 2FA",
  },
  {
    nav: "Security & Certs",
    title: "Anti-Piracy Locks & Public Verify Certificates",
    subtitle: "Stop account sharing with stream limits & 2FA while issuing verifiable credentials",
    badge: "Verified Security",
    kpis: [
      { label: "Stream Cap", val: "2 Concurrent", tone: "text-cobalt" },
      { label: "Staff Sign-In", val: "2FA Policy", tone: "text-brand-600" },
      { label: "Certificates", val: "Verify Link", tone: "text-emerald-600" },
      { label: "Email Alerts", val: "Resend Ready", tone: "text-coralAccent" },
    ],
    chartLabel: "Certificate Verification & Anti-Sharing Safeguards",
    chartTag: "Security Active",
    donutLabel: "Verified",
    donutSub: "2FA • Stream Lock",
  },
  {
    nav: "Custom AI & Apps",
    title: "Bespoke Web, Mobile & AI Automation",
    subtitle: "Extend NuroAI LMS with sales pipelines, custom chatbots & automated AI reporting",
    badge: "Verified Services",
    kpis: [
      { label: "Sales Flows", val: "Automated", tone: "text-cobalt" },
      { label: "Chatbots", val: "Web + Voice", tone: "text-brand-600" },
      { label: "AI Reports", val: "Scheduled", tone: "text-emerald-600" },
      { label: "REST APIs", val: "Integrated", tone: "text-coralAccent" },
    ],
    chartLabel: "Workflow Throughput & Custom App Engineering",
    chartTag: "Service Suite",
    donutLabel: "Custom",
    donutSub: "Web • App • Bots",
  },
];

export default function HeroSection() {
  const heroRef = useRef(null);
  const [workspaceIdx, setWorkspaceIdx] = useState(0);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const dashboardRotateX = useTransform(scrollYProgress, [0, 0.45], [8, 0]);
  const dashboardScale = useTransform(scrollYProgress, [0, 0.45], [0.95, 1]);
  const activeWorkspace = workspaceViews[workspaceIdx];

  return (
    <section ref={heroRef} className="relative overflow-hidden bg-[#f8f8f8] pt-20 sm:pt-[88px]">
      {/* AbacuX-Style Dark Rounded Inset Hero Card (Covers First Screen Viewport) */}
      <div className="container-page pb-10 sm:pb-14">
        <div className="sm:min-h-[calc(100svh-88px)] flex flex-col pb-5 sm:pb-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex-1 flex flex-col justify-between overflow-hidden rounded-[22px] bg-[#040610] text-white shadow-device px-5 pt-10 pb-8 sm:px-7 sm:pt-12 sm:pb-9 lg:px-10 lg:pt-14 lg:pb-10"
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
          <div className="relative z-10 my-auto py-4 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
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
                NuroAI builds our live multi-tenant NuroAI LMS (nuro.) alongside AI workflow automation, customizable chatbots, automated AI reporting, and custom web &amp; mobile engineering in one connected ecosystem.
              </p>
            </div>
          </div>

          {/* Bottom Row inside Dark Hero Card: AbacuX-Style Floating White Summary Cards */}
          <div className="relative z-10 mt-8 sm:mt-10 pt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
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
        </div>

        {/* Edmingle 3D Un-Tilting Interactive Workspace Showcase Below Hero Card */}
        <div className="mt-6 sm:mt-10 [perspective:1400px]">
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
                  NuroAI LMS &amp; Operations Workspace
                </span>
              </div>
              <span className="rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-0.5 text-[10px] font-mono text-emerald-200">
                Interactive Tour
              </span>
            </div>

            <div className="grid grid-cols-12 bg-slate-50">
              <aside className="hidden md:flex md:col-span-3 flex-col gap-1 bg-[#0E1122] p-4 text-xs text-slate-300">
                {workspaceViews.map((view, idx) => (
                  <button
                    key={view.nav}
                    type="button"
                    onClick={() => setWorkspaceIdx(idx)}
                    className={`rounded-lg px-3 py-2 text-left font-medium transition-colors ${
                      workspaceIdx === idx
                        ? "bg-cobalt text-white"
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {view.nav}
                  </button>
                ))}
              </aside>

              <div className="col-span-12 md:col-span-9 p-5 sm:p-6">
                <div className="md:hidden mb-4 flex flex-wrap gap-1.5">
                  {workspaceViews.map((view, idx) => (
                    <button
                      key={view.nav}
                      type="button"
                      onClick={() => setWorkspaceIdx(idx)}
                      className={`rounded-full px-3 py-1 text-[11px] font-medium border transition-colors ${
                        workspaceIdx === idx
                          ? "bg-cobalt text-white border-cobalt"
                          : "bg-white text-slate-600 border-slate-200"
                      }`}
                    >
                      {view.nav}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeWorkspace.nav}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-sm font-semibold text-slate-900">
                          {activeWorkspace.title}
                        </div>
                        <div className="text-xs text-slate-500">
                          {activeWorkspace.subtitle}
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-mono text-cobalt">
                        <Lock className="h-3 w-3 text-emerald-600" /> {activeWorkspace.badge}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {activeWorkspace.kpis.map((kpi) => (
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
                            {activeWorkspace.chartLabel}
                          </span>
                          <span className="text-[11px] font-mono text-emerald-600">
                            {activeWorkspace.chartTag}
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
                          Verified Architecture
                        </div>
                        <div className="my-2 flex items-center justify-center">
                          <div className="h-16 w-16 rounded-full border-[7px] border-cobalt border-r-cyanAccent border-b-brand-500 flex items-center justify-center text-[10px] font-bold text-slate-900 text-center leading-tight">
                            {activeWorkspace.donutLabel}
                          </div>
                        </div>
                        <div className="text-[11px] text-slate-500 text-center">
                          {activeWorkspace.donutSub}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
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
            {[...lmsCapabilityMarquee, ...lmsCapabilityMarquee].map((cap, i) => (
              <span
                key={`${cap}-${i}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-cobalt/15 bg-cobalt-50/50 px-4 py-1.5 text-xs font-medium text-slate-800 whitespace-nowrap"
              >
                <Award className="h-3 w-3 text-cobalt" />
                {cap}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
