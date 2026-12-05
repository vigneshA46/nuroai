import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Layers,
  Pause,
  Play,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { products } from "../../data/products";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import ProductMockup from "../ui/ProductMockup";
import ProductCard from "../products/ProductCard";

const lmsTourTabs = [
  {
    id: "student",
    tabLabel: "01 ClassBase · Student Portal",
    badge: "ClassBase • Student Portal",
    icon: GraduationCap,
    gradient: "from-[#0f296b] via-[#1d4ed8] to-[#0284c7]",
    title: "A Calm Student Portal with Protected Video",
    description:
      "Learners pick up where they left off, browse courses, watch protected video lessons, take timed tests, and track their fees and certificates, all under the institute's own branding.",
    highlights: [
      "Continue-learning cards and a course library",
      "Learner name and email watermark on video",
      "Weekly class timetable and attendance",
      "Fee dues, wallet balance and certificates",
    ],
    logo: "/brand/classbase/classbase-logo-horizontal-for-dark-bg.svg",
    logoAlt: "ClassBase",
    variant: "lms-student",
    liveUrl: "https://nurorilms.nuroai.in/",
    liveLabel: "Visit Student Portal",
    specTo: "/products/classbase",
    specLabel: "Explore ClassBase",
  },
  {
    id: "admin",
    tabLabel: "02 ClassBase · Admin Panel",
    badge: "ClassBase • Institute Admin",
    icon: Layers,
    gradient: "from-[#0b1332] via-[#1D4E7B] to-[#0f766e]",
    title: "Run Every Branch and Batch from One Admin Panel",
    description:
      "Owners, directors and tutors manage branches, batches, timetables, attendance, tests, fees and payments, with role-based access and a full activity log.",
    highlights: [
      "Branches, batches, courses and students",
      "Fee plans, receipts and overdue tracking",
      "Revenue, enrolment and pass-rate analytics",
      "Email announcements and WhatsApp reminders",
    ],
    logo: "/brand/classbase/classbase-logo-horizontal-for-dark-bg.svg",
    logoAlt: "ClassBase",
    variant: "lms-admin",
    liveUrl: "https://nuroailmsadmin.nuroai.in/",
    liveLabel: "Visit Admin Portal",
    specTo: "/products/classbase",
    specLabel: "Explore ClassBase",
  },
  {
    id: "erp-dashboard",
    tabLabel: "03 NuroOne · CRM & Billing",
    badge: "NuroOne • CRM & GST Billing",
    icon: Wallet,
    gradient: "from-[#3b0764] via-[#6d28d9] to-[#1e1b4b]",
    title: "From Lead to Cash, with GST-Ready Invoicing",
    description:
      "Track leads through a sales pipeline, turn deals into quotes, orders and GST invoices, and see receivables and payables at a glance across your companies.",
    highlights: [
      "Sales pipeline from lead to deal",
      "Quotes, orders and GST invoices",
      "Receivables, payables and forecasts",
      "Multiple companies and GST registrations",
    ],
    logo: "/brand/nuroone/nuroone-logo-horizontal-for-dark-bg.svg",
    logoAlt: "NuroOne",
    variant: "erp-crm-billing",
    liveUrl: "https://erp.nuroai.in/",
    liveLabel: "Visit ERP App",
    specTo: "/products/nuroone",
    specLabel: "Explore NuroOne",
  },
  {
    id: "erp-books",
    tabLabel: "04 NuroOne · Books & HR",
    badge: "NuroOne • Accounting & HR",
    icon: ShieldCheck,
    gradient: "from-[#0f172a] via-[#134e4a] to-[#065f46]",
    title: "Books, GST Returns and HR in One Workspace",
    description:
      "Ledgers update automatically as you bill and buy, GST data is matched for returns, and your team's attendance and leave are tracked alongside.",
    highlights: [
      "Automatic ledgers and bank statement sync",
      "GST return matching and tax deadlines",
      "Attendance and leave management",
      "Roles and permissions for your team",
    ],
    logo: "/brand/nuroone/nuroone-logo-horizontal-for-dark-bg.svg",
    logoAlt: "NuroOne",
    variant: "erp-accounting-gst",
    specTo: "/products/nuroone",
    specLabel: "Explore NuroOne",
  },
];

const LMS_CYCLE_MS = 5600;

export default function ProductPortfolioSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [showPortfolioCards, setShowPortfolioCards] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % lmsTourTabs.length);
    }, LMS_CYCLE_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const activeTab = lmsTourTabs[activeIdx];
  const prevIdx = (activeIdx - 1 + lmsTourTabs.length) % lmsTourTabs.length;
  const ActiveIcon = activeTab.icon;

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="py-14 sm:py-20 lg:py-24 bg-canvas"
    >
      <div className="container-page">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Our Products • ClassBase & NuroOne"
            lightPrefix="Products We Build,"
            title="Run, and Keep Improving"
            description="Alongside client work, we build our own software. ClassBase runs institutes, and NuroOne runs growing businesses. More products are in development."
          />
          <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-end shrink-0">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:border-cobalt hover:text-cobalt transition-colors"
            >
              {paused ? <Play className="h-3.5 w-3.5 text-emerald-600" /> : <Pause className="h-3.5 w-3.5 text-cobalt" />}
              {paused ? "Resume Tour" : "Auto-Tour On"}
            </button>
            <button
              type="button"
              onClick={() => setShowPortfolioCards((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs sm:text-sm font-medium text-slate-800 hover:border-cobalt hover:text-cobalt transition-colors"
            >
              <Wallet className="h-4 w-4 text-cobalt" />
              {showPortfolioCards ? "Hide Product Cards" : "Compare Products & Services"}
            </button>
          </div>
        </div>

        {/* Edmingle-Style 4-Tab Bar with Spring Sliding Underline */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-b border-slate-200">
          {lmsTourTabs.map((tab, idx) => {
            const isActive = activeIdx === idx;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`relative px-3 py-4 text-center text-xs sm:text-sm font-medium transition-colors ${
                  isActive ? "text-ink font-semibold" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {tab.tabLabel}
                {isActive && (
                  <motion.div
                    layoutId="lmsDeckUnderline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-cobalt"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Animated Stacked Fluted Card Deck */}
        <div className="relative mt-10 pt-5">
          {/* Peeking background deck card */}
          <div
            aria-hidden="true"
            className={`hidden sm:block mx-auto w-[92%] h-14 -mb-9 rounded-t-3xl bg-gradient-to-br ${lmsTourTabs[prevIdx].gradient} opacity-45 scale-[0.96] transition-all duration-500`}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${activeTab.gradient} text-white shadow-device`}
            >
              <div aria-hidden="true" className="fluted-glass pointer-events-none absolute inset-0 opacity-60" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 lg:p-12">
                <div className="lg:col-span-6 space-y-5">
                  <img src={activeTab.logo} alt={activeTab.logoAlt} className="h-10 w-auto" />
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-sm px-3.5 py-1 text-xs font-medium">
                    <ActiveIcon className="h-3.5 w-3.5 text-cyan-200" />
                    <span>{activeTab.badge}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-tight">
                    {activeTab.title}
                  </h3>

                  <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                    {activeTab.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {activeTab.highlights.map((item, idx) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.25, delay: idx * 0.05 }}
                        className="flex items-start gap-2 rounded-xl border border-white/15 bg-black/20 backdrop-blur-sm px-3 py-2 text-xs text-white/95"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-cyan-300 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <Button to={activeTab.specTo} variant="white" size="md" pill>
                      {activeTab.specLabel}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                    {activeTab.liveUrl ? (
                      <Button href={activeTab.liveUrl} variant="darkOutline" size="md" pill>
                        {activeTab.liveLabel}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Button>
                    ) : (
                      <Button
                        to="/contact?intent=demo"
                        variant="darkOutline"
                        size="md"
                        pill
                      >
                        Request Live Demo
                      </Button>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="rounded-2xl border border-white/20 bg-white/95 shadow-device overflow-hidden">
                    <ProductMockup variant={activeTab.variant} />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Optional Product & Service Comparison Cards */}
        <AnimatePresence>
          {showPortfolioCards && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {products.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-10 text-center">
          <Button to="/products" variant="secondary" size="lg" pill>
            Explore Full Product Portfolio
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
