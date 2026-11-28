import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { products } from "../../data/products";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import ProductMockup from "../ui/ProductMockup";
import ProductCard from "../products/ProductCard";

const deckGradients = [
  "bg-gradient-to-br from-[#0f296b] via-[#1d4ed8] to-[#0284c7]",
  "bg-gradient-to-br from-[#7c2d12] via-[#c2410c] to-[#0f172a]",
  "bg-gradient-to-br from-[#3b0764] via-[#6d28d9] to-[#1e1b4b]",
  "bg-gradient-to-br from-[#0f172a] via-[#134e4a] to-[#0f766e]",
];

export default function ProductPortfolioSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [showAllGrid, setShowAllGrid] = useState(false);

  const activeProduct = products[activeIdx];
  const prevIdx = (activeIdx - 1 + products.length) % products.length;

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-canvas">
      <div className="container-page">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Product Portfolio (Concept Architecture)"
            lightPrefix="One Modular Ecosystem,"
            title="Four Core Capabilities"
            description="Switch tabs to explore NuroAI's upcoming product slots and verified engineering solutions in an interactive stacked deck—or expand the full comparison grid."
          />
          <button
            type="button"
            onClick={() => setShowAllGrid((v) => !v)}
            className="self-start lg:self-end inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs sm:text-sm font-medium text-slate-800 hover:border-cobalt hover:text-cobalt transition-colors shrink-0"
          >
            <Layers className="h-4 w-4" />
            {showAllGrid ? "Focus Stacked Deck" : "View All 4 Cards Grid"}
          </button>
        </div>

        {/* Edmingle-Style 4-Tab Bar with Sliding Blue Underline */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-b border-slate-200">
          {products.map((p, idx) => {
            const isActive = activeIdx === idx;
            return (
              <button
                key={p.slug}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`relative px-3 py-4 text-center text-xs sm:text-sm font-medium transition-colors ${
                  isActive ? "text-ink font-semibold" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {p.shortName}
                {isActive && (
                  <motion.div
                    layoutId="productDeckUnderline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-cobalt"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Physical Stacked Fluted Card Deck */}
        <div className="relative mt-10 pt-5">
          {/* Peeking background deck card */}
          <div
            aria-hidden="true"
            className={`hidden sm:block mx-auto w-[92%] h-14 -mb-9 rounded-t-3xl ${deckGradients[prevIdx]} opacity-45 scale-[0.96] transition-all duration-500`}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct.slug}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={`relative overflow-hidden rounded-3xl ${deckGradients[activeIdx]} text-white shadow-device`}
            >
              <div aria-hidden="true" className="fluted-glass pointer-events-none absolute inset-0 opacity-60" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 lg:p-12">
                <div className="lg:col-span-6 space-y-5">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-sm px-3.5 py-1 text-xs font-medium">
                    <span>{activeProduct.category}</span>
                    <span className="opacity-60">•</span>
                    <span className="text-amber-200">{activeProduct.statusLabel}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-tight">
                    {activeProduct.name}
                  </h3>

                  <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                    {activeProduct.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {activeProduct.keyCapabilities.map((cap) => (
                      <span
                        key={cap}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/20 backdrop-blur-sm px-3 py-1.5 text-[11px] font-medium uppercase tracking-wide text-white/95"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-cyan-300 shrink-0" />
                        {cap}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <Button to={`/products/${activeProduct.slug}`} variant="white" size="md">
                      Explore Product
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                    <Button
                      to={`/contact?intent=demo&product=${encodeURIComponent(
                        activeProduct.shortName
                      )}`}
                      variant="darkOutline"
                      size="md"
                    >
                      Request Demo
                    </Button>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="rounded-2xl border border-white/20 bg-white/95 shadow-device overflow-hidden">
                    <ProductMockup variant={activeProduct.mockupVariant} />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Optional Expanded Portfolio Grid */}
        {showAllGrid && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </motion.div>
        )}

        <div className="mt-10 text-center">
          <Button to="/products" variant="secondary" size="lg">
            Browse Full Product Portfolio
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
