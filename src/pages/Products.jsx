import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  GraduationCap,
  Layers,
  ReceiptText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import PageLayout from "../components/layout/PageLayout";
import ProductCard from "../components/products/ProductCard";
import FinalCtaSection from "../components/sections/FinalCtaSection";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import ProductMockup from "../components/ui/ProductMockup";
import { FadeInUp } from "../components/ui/MotionPrimitives";
import { productCategories, products } from "../data/products";

const platformExplorers = {
  erp: {
    id: "erp",
    switchLabel: "NuroAI ERP Suite",
    heading: "Inside NuroAI ERP Suite",
    productSlug: "nuroai-erp",
    specCta: "Full NuroAI ERP Specs",
    slides: [
      {
        id: "erp-client",
        label: "ERP Suite App",
        icon: Building2,
        variant: "erp-client",
        title: "ERP Suite — Executive Dashboard & Pipeline",
        detail:
          "Indian lakh/crore visibility across receivables, payables, open CRM pipeline, weighted forecasts, and multi-company GSTIN switching.",
        url: "https://erp.nuroai.in/",
      },
      {
        id: "erp-crm-billing",
        label: "CRM & GST Billing",
        icon: ReceiptText,
        variant: "erp-crm-billing",
        title: "Leads-to-Cash Kanban & Gapless GST Invoicing",
        detail:
          "Convert CRM deals to quotes, sales orders, GST invoices, e-invoices (IRN), e-way bills, and WhatsApp payment links.",
        url: "https://erp.nuroai.in/",
      },
      {
        id: "erp-accounting-gst",
        label: "Books, GST & HR",
        icon: FileSpreadsheet,
        variant: "erp-accounting-gst",
        title: "Automated Books, GSTR-2B Match & HR Operations",
        detail:
          "Auto-posted ledgers, bank statement sync, TDS deadlines, 180-day ITC checks, fixed assets, period locks, and attendance/leave management.",
      },
      {
        id: "erp-admin",
        label: "ERP Control Room",
        icon: ShieldCheck,
        variant: "erp-admin",
        title: "ERP Admin — 156 RBAC Rights & Live Theme Customizer",
        detail:
          "Manage tenant companies, GST branches, Starter/Growth/Scale quotas, immutable staff audit logs, and versioned customer-app styling.",
        url: "https://erpadminleodass.nuroai.in/",
      },
    ],
  },
  lms: {
    id: "lms",
    switchLabel: "NuroAI LMS (nuro.)",
    heading: "Inside NuroAI LMS (nuro.)",
    productSlug: "nuroai-lms",
    specCta: "Full NuroAI LMS Specs",
    slides: [
      {
        id: "student",
        label: "Student Portal",
        icon: GraduationCap,
        variant: "lms-student",
        title: "NuroAI Learning — Distraction-Free Client Experience",
        detail:
          "Continue Learning dashboards, watermarked HD video playback, weekly class schedules, fee installments, wallet refunds & verifiable certificates.",
        url: "https://nurorilms.nuroai.in/",
      },
      {
        id: "admin",
        label: "Admin Panel",
        icon: Layers,
        variant: "lms-admin",
        title: "NuroAI Admin — 16-Module Multi-Tenant Console",
        detail:
          "Platform Admin controls multiple institutions & branches with Owner, Director, Tutor, and Student roles plus immutable cross-tenant audit logs.",
        url: "https://nuroailmsadmin.nuroai.in/",
      },
      {
        id: "assessments",
        label: "Tests & Certificates",
        icon: Award,
        variant: "lms-assessments",
        title: "Question Bank, Threshold Attendance & Public Verify",
        detail:
          "Randomized test sets from reusable topic banks, configurable low-attendance alerts, graded assignments, and public certificate check pages.",
      },
      {
        id: "security",
        label: "Fees, Wallet & 2FA",
        icon: ShieldCheck,
        variant: "lms-finance-security",
        title: "Receipts, Coin Refunds & Simultaneous Stream Caps",
        detail:
          "Track overdue dues, Cash/UPI/Bank receipts, promo codes, referrals, staff 2FA sign-in policies, and per-student concurrent video limits.",
      },
    ],
  },
};

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activePlatformKey, setActivePlatformKey] = useState("erp");
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const activeExplorer = platformExplorers[activePlatformKey];
  const slides = activeExplorer.slides;

  useEffect(() => {
    setSpotlightIdx(0);
  }, [activePlatformKey]);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setSpotlightIdx((prev) => (prev + 1) % slides.length);
    }, 4600);
    return () => clearInterval(timer);
  }, [paused, slides.length, spotlightIdx]);

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const activeSlide = slides[spotlightIdx] || slides[0];

  return (
    <PageLayout
      title="NuroAI Products — LMS, ERP Suite & Custom Software"
      description="Explore NuroAI's live multi-tenant NuroAI LMS and NuroAI ERP Suite alongside custom web, mobile app, and AI automation engineering."
    >
      <section className="relative overflow-hidden hero-ambient-mesh text-white pt-28 sm:pt-32 pb-16 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-cobalt/30 blur-[100px] animate-blob-drift"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-cyanAccent/15 blur-[95px] animate-blob-drift-slow"
        />
        <div aria-hidden="true" className="fluted-glass-dark pointer-events-none absolute inset-0 opacity-60" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="container-page relative z-10 text-center max-w-3xl mx-auto"
        >
          <Badge tone="darkBrand" className="mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            Live LMS, ERP Suite &amp; Engineering Platforms
          </Badge>
          <h1 className="display-h1 text-white">
            Explore NuroAI <span className="text-brand-glow">Products &amp; Platforms</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            Discover our live multi-tenant NuroAI LMS and NuroAI ERP Suite alongside bespoke AI automation, chatbots, web apps, and custom software engineering.
          </p>
        </motion.div>
      </section>

      <section className="py-16 lg:py-20 bg-canvas">
        <div className="container-page">
          {/* Spring-Animated Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-slate-200">
            <div className="flex flex-wrap gap-2">
              {productCategories.map((cat) => {
                const selected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat);
                      if (cat === "LMS Platform") setActivePlatformKey("lms");
                      if (cat === "ERP Platform") setActivePlatformKey("erp");
                    }}
                    className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium border transition-colors ${
                      selected
                        ? "text-white border-cobalt"
                        : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="productsFilterPill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-cobalt"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-mono text-slate-500">
              Showing {filtered.length} of {products.length} platforms
            </span>
          </div>

          {/* Animated Product Cards Grid (3-Col Balanced on Desktop) */}
          <motion.div
            layout
            className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((product, idx) => (
                <motion.div
                  key={product.slug}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, delay: idx * 0.06 }}
                  className="h-full"
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Dual Interactive Flagship Explorer (ERP Suite & NuroAI LMS) */}
          <FadeInUp delay={0.08}>
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="mt-14 rounded-3xl bg-[#060916] text-white border border-white/10 shadow-device relative overflow-hidden p-6 sm:p-8 lg:p-10"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 12% 20%, rgba(94, 128, 227, 0.3) 0%, transparent 50%), radial-gradient(circle at 88% 82%, rgba(6, 182, 212, 0.2) 0%, transparent 50%)",
                }}
              />
              <div aria-hidden="true" className="fluted-glass-dark pointer-events-none absolute inset-0 opacity-55" />

              {/* Top Bar: Platform Switcher (ERP Suite <-> LMS) + Module Tabs */}
              <div className="relative z-10 space-y-5 pb-6 border-b border-white/10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-cyan-300">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      Interactive Flagship Explorer
                    </span>
                    <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-white">
                      {activeExplorer.heading}
                    </h2>
                  </div>

                  {/* Platform Switcher */}
                  <div className="inline-flex self-start rounded-full border border-white/15 bg-white/5 p-1 gap-1">
                    {Object.values(platformExplorers).map((plat) => {
                      const isCurrent = activePlatformKey === plat.id;
                      return (
                        <button
                          key={plat.id}
                          type="button"
                          onClick={() => setActivePlatformKey(plat.id)}
                          className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                            isCurrent ? "text-slate-950" : "text-slate-300 hover:text-white"
                          }`}
                        >
                          {isCurrent && (
                            <motion.span
                              layoutId="platformExplorerSwitch"
                              transition={{ type: "spring", stiffness: 360, damping: 28 }}
                              className="absolute inset-0 rounded-full bg-white"
                            />
                          )}
                          <span className="relative z-10">{plat.switchLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Module Tabs */}
                <div className="flex flex-wrap gap-2">
                  {slides.map((slide, idx) => {
                    const active = idx === spotlightIdx;
                    const Icon = slide.icon;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => setSpotlightIdx(idx)}
                        className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
                          active
                            ? "text-white"
                            : "text-slate-300 bg-white/5 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="productsSpotlightPill"
                            transition={{ type: "spring", stiffness: 360, damping: 28 }}
                            className="absolute inset-0 rounded-full bg-cobalt"
                          />
                        )}
                        <Icon className="relative z-10 h-3.5 w-3.5" />
                        <span className="relative z-10">{slide.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activePlatformKey}-${activeSlide.id}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 pt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-5 space-y-4">
                    <h3 className="text-xl sm:text-2xl font-semibold text-white">
                      {activeSlide.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      {activeSlide.detail}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Button to={`/products/${activeExplorer.productSlug}`} variant="white" size="md" pill>
                        {activeExplorer.specCta}
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                      {activeSlide.url && (
                        <Button href={activeSlide.url} variant="darkBlueOutline" size="md" pill>
                          Open Live Portal
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Button>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="rounded-2xl border border-white/15 bg-white/95 shadow-device overflow-hidden">
                      <ProductMockup variant={activeSlide.variant} />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.1}>
            <div className="mt-14 rounded-bento border border-slate-200 bg-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-card">
              <div>
                <Badge tone="brand" className="mb-3">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Guided Platform Walkthrough
                </Badge>
                <h2 className="text-2xl font-semibold text-slate-950">
                  Ready to Launch NuroAI LMS, ERP Suite, or Custom Automation?
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
                  Schedule a live walkthrough of our LMS &amp; ERP portals, or speak with our team about bespoke websites, mobile apps, and AI workflows.
                </p>
              </div>
              <Button
                to="/contact?intent=demo"
                variant="primary"
                size="lg"
                pill
                className="shrink-0 bg-coralAccent border-coralAccent hover:bg-[#ea582d]"
              >
                Request a Demo
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </FadeInUp>
        </div>
      </section>

      <FinalCtaSection />
    </PageLayout>
  );
}
