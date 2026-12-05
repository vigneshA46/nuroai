import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Layers,
  Plug,
  ShieldCheck,
  Zap,
} from "lucide-react";
import PageLayout from "../components/layout/PageLayout";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import DeviceFrame from "../components/ui/DeviceFrame";
import ProductMockup from "../components/ui/ProductMockup";
import SectionHeading from "../components/ui/SectionHeading";
import { FadeInUp } from "../components/ui/MotionPrimitives";
import { products } from "../data/products";
import { productLegal, productPageTabs } from "../data/legal";

const resolveFrameUrl = (product, variant) => {
  if (product.slug === "classbase") {
    return variant === "lms-admin" || variant === "lms-finance-security"
      ? "nuroailmsadmin.nuroai.in"
      : "nurorilms.nuroai.in";
  }
  if (product.slug === "nuroone") {
    return "erp.nuroai.in";
  }
  return `nuroai.in/${product.slug}`;
};

export default function ProductDetails() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug) || products[0];
  const hasPages = Boolean(productLegal[product.slug]);
  const demoLink = hasPages
    ? `/products/${product.slug}/demo`
    : `/contact?intent=demo&product=${encodeURIComponent(product.shortName)}`;
  const [openFaq, setOpenFaq] = useState(0);
  const [heroScreenIdx, setHeroScreenIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  const heroScreens = product.galleryItems?.length
    ? product.galleryItems
    : [{ title: product.shortName, variant: product.mockupVariant }];

  useEffect(() => {
    setHeroScreenIdx(0);
    setHeroPaused(false);
    setOpenFaq(0);
  }, [slug]);

  useEffect(() => {
    if (heroScreens.length <= 1 || heroPaused) return undefined;
    const timer = setInterval(() => {
      setHeroScreenIdx((prev) => (prev + 1) % heroScreens.length);
    }, 4400);
    return () => clearInterval(timer);
  }, [heroScreens.length, heroScreenIdx, heroPaused]);

  const currentHeroScreen = heroScreens[heroScreenIdx] || heroScreens[0];

  return (
    <PageLayout
      title={`${product.shortName} — NuroAI`}
      description={product.tagline}
    >
      {/* 1. Product Hero with Interactive Animated Screen Switcher */}
      <section className="relative overflow-hidden hero-ambient-mesh text-white pt-28 sm:pt-32 pb-14 lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-cobalt/25 blur-[95px] animate-blob-drift"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-cyanAccent/15 blur-[95px] animate-blob-drift-slow"
        />
        <div aria-hidden="true" className="fluted-glass-dark pointer-events-none absolute inset-0 opacity-60" />

        <div className="container-page relative z-10">
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Product Portfolio
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-5"
            >
              {product.logo && (
                <img src={product.logo.onDark} alt={product.logo.alt} className="h-11 sm:h-12 w-auto" />
              )}
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="darkBrand">{product.category}</Badge>
                <Badge tone="darkBrand">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                  {product.statusLabel}
                </Badge>
              </div>
              <h1 className="display-h1 text-white">{product.name}</h1>
              <p className="text-lg text-slate-300 leading-relaxed">{product.tagline}</p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  to={demoLink}
                  variant="primary"
                  size="lg"
                  pill
                  className="bg-coralAccent border-coralAccent hover:bg-[#ea582d]"
                >
                  Request a Demo
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="#gallery" variant="darkBlueOutline" size="lg" pill>
                  Inspect Product Screens
                </Button>
              </div>

              {hasPages && (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-slate-300">
                  {productPageTabs.filter((t) => t.key !== "demo").map((t) => (
                    <Link key={t.key} to={`/products/${product.slug}/${t.key}`} className="underline-offset-4 hover:text-white hover:underline">
                      {t.label}
                    </Link>
                  ))}
                </div>
              )}

              {product.liveLinks?.length > 0 && (
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {product.liveLinks.map((ext) => (
                    <a
                      key={ext.url}
                      href={ext.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-cyan-200 hover:bg-white/10 hover:text-white transition-colors"
                    >
                      <span>{ext.label}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              )}
            </motion.div>

            {/* 2. Interactive Animated Screen Switcher */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setHeroPaused(true)}
              onMouseLeave={() => setHeroPaused(false)}
              className="lg:col-span-6 space-y-3"
            >
              {heroScreens.length > 1 && (
                <div className="flex flex-wrap gap-1.5">
                  {heroScreens.map((scr, idx) => {
                    const selected = idx === heroScreenIdx;
                    return (
                      <button
                        key={scr.title}
                        type="button"
                        onClick={() => setHeroScreenIdx(idx)}
                        className={`relative rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                          selected
                            ? "text-white"
                            : "text-slate-300 bg-white/5 hover:bg-white/10"
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId="detailHeroScreenPill"
                            transition={{ type: "spring", stiffness: 360, damping: 28 }}
                            className="absolute inset-0 rounded-full bg-cobalt"
                          />
                        )}
                        <span className="relative z-10">View 0{idx + 1}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              <DeviceFrame
                url={resolveFrameUrl(product, currentHeroScreen.variant || product.mockupVariant)}
                badge={product.statusLabel}
                darkChrome
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentHeroScreen.variant || product.mockupVariant}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.26 }}
                  >
                    <ProductMockup
                      variant={currentHeroScreen.variant || product.mockupVariant}
                    />
                  </motion.div>
                </AnimatePresence>
              </DeviceFrame>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Product Introduction */}
      <section className="py-14 bg-white border-b border-slate-200">
        <FadeInUp className="container-page max-w-4xl">
          <h2 className="text-sm font-mono uppercase tracking-wider text-cobalt mb-3">
            Platform Overview
          </h2>
          <p className="text-lg sm:text-xl text-slate-800 leading-relaxed font-medium">
            {product.introduction}
          </p>
        </FadeInUp>
      </section>

      {/* 4. Problems Solved */}
      <section className="py-16 bg-canvas">
        <div className="container-page">
          <SectionHeading
            eyebrow="Problems Solved"
            title="Operational Challenges"
            highlight="Addressed"
          />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {product.problemsSolved.map((prob, idx) => (
              <FadeInUp key={prob.title} delay={idx * 0.06}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-card hover:shadow-cardHover hover:border-cobalt/30 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-slate-950">{prob.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {prob.description}
                  </p>
                </motion.div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Key Features */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="container-page">
          <SectionHeading
            eyebrow="Key Capabilities"
            title="Core Platform"
            highlight="Modules"
          />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {product.features.map((feat, idx) => (
              <FadeInUp key={feat.title} delay={idx * 0.05}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="group h-full flex gap-4 rounded-2xl border border-slate-200 bg-mutedBand p-6 hover:bg-white hover:shadow-card hover:border-cobalt/35 transition-all"
                >
                  <div className="h-10 w-10 rounded-xl bg-cobalt text-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Zap className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-950">{feat.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </motion.div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Product Workflow */}
      <section className="py-16 bg-mutedBand">
        <div className="container-page">
          <SectionHeading
            eyebrow="Product Workflow"
            title="How It Works"
            highlight="Step by Step"
          />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {product.workflowSteps.map((wf, idx) => (
              <FadeInUp key={wf.step} delay={idx * 0.08}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-card hover:shadow-cardHover transition-shadow"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-cobalt-50 px-2.5 py-1 text-xs font-mono font-semibold text-cobalt mb-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-cobalt animate-pulse" />
                    STEP {wf.step}
                  </span>
                  <h3 className="text-lg font-semibold text-slate-950">{wf.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{wf.detail}</p>
                </motion.div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Interface Gallery */}
      <section id="gallery" className="py-16 bg-white border-y border-slate-200">
        <div className="container-page">
          <SectionHeading
            eyebrow="Interface Tour"
            title="Portal Screens &"
            highlight="Modules"
            description="Interactive interface views modeling ClassBase, ClassBase Admin, assessments, fees, and security workflows."
          />
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {product.galleryItems.map((gal, idx) => (
              <FadeInUp key={gal.title} delay={idx * 0.06}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                  className="space-y-3"
                >
                  <DeviceFrame
                    url={resolveFrameUrl(product, gal.variant || product.mockupVariant)}
                    badge="Live Module View"
                  >
                    <ProductMockup variant={gal.variant || product.mockupVariant} />
                  </DeviceFrame>
                  <div className="px-1">
                    <div className="text-sm font-semibold text-slate-900">{gal.title}</div>
                    <div className="text-xs text-slate-500">{gal.caption}</div>
                  </div>
                </motion.div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Integrations & 9. Use Cases & 10. Benefits */}
      <section className="py-16 bg-canvas">
        <div className="container-page grid grid-cols-1 lg:grid-cols-3 gap-6">
          <FadeInUp delay={0.04}>
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-card hover:shadow-cardHover transition-shadow">
              <div className="flex items-center gap-2 text-cobalt font-semibold text-sm mb-4">
                <Plug className="h-4 w-4" />
                Platform Capabilities
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {product.integrations.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cobalt shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.1}>
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-card hover:shadow-cardHover transition-shadow">
              <div className="flex items-center gap-2 text-cyan-700 font-semibold text-sm mb-4">
                <Layers className="h-4 w-4" />
                Use Cases
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {product.useCases.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.16}>
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-card hover:shadow-cardHover transition-shadow">
              <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm mb-4">
                <ShieldCheck className="h-4 w-4" />
                Key Benefits
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {product.benefits.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* 11. FAQs */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="container-page max-w-3xl">
          <SectionHeading eyebrow="FAQs" title="Frequently Asked" highlight="Questions" />
          <div className="mt-8 space-y-3">
            {product.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-slate-200 bg-canvas overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left font-semibold text-slate-900"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="px-5 pb-5 text-sm text-slate-600 leading-relaxed overflow-hidden"
                      >
                        {faq.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. Request a Demo CTA */}
      <section className="py-16 bg-white">
        <div className="container-page">
          <div className="hero-ambient-mesh rounded-hero px-8 py-12 text-center text-white">
            <h2 className="display-h2 text-white">
              Interested in {product.shortName}?
            </h2>
            <p className="mt-3 text-slate-300 max-w-xl mx-auto">
              Request a guided walkthrough of {product.shortName}, or talk with NuroAI about deploying tailored institute portals and workflows.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button
                to={demoLink}
                variant="primary"
                size="lg"
                pill
                className="bg-coralAccent border-coralAccent hover:bg-[#ea582d]"
              >
                Request a Demo
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
