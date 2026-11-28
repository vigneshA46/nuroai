import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { solutionPillars } from "../../data/siteContent";
import SectionHeading from "../ui/SectionHeading";
import ProductMockup from "../ui/ProductMockup";

const variantMap = ["automation", "chatbot", "lms-admin", "lms-student"];

export default function SolutionsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % solutionPillars.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const current = solutionPillars[activeIdx];

  return (
    <section
      className="py-16 lg:py-24 bg-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Purpose-Built Solutions"
          lightPrefix="How NuroAI Solves"
          title="Operational Bottlenecks"
          description="Select any solution track (or let tabs auto-advance) to inspect how verified NuroAI capabilities combine for business workflows."
        />

        {/* Edmingle-Style Auto-Advancing Progress Underline Tabs */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-b border-slate-200">
          {solutionPillars.map((sol, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={sol.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`relative px-3 py-4 text-center text-xs sm:text-sm font-medium transition-colors ${
                  isActive ? "text-ink font-semibold" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {sol.badge}
                {isActive && (
                  <motion.div
                    key={`progress-${activeIdx}-${paused}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: paused ? 0.25 : 6,
                      ease: "linear",
                    }}
                    className="origin-left absolute bottom-0 left-0 right-0 h-[2.5px] bg-cobalt"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Edmingle Inset White Card + Visual Backdrop Split */}
        <div className="mt-8 rounded-3xl hero-aurora-bg border border-slate-200/80 p-4 sm:p-8 lg:p-10 relative overflow-hidden">
          <div aria-hidden="true" className="fluted-glass pointer-events-none absolute inset-0 opacity-65" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
            >
              <div className="lg:col-span-6 rounded-2xl bg-white/95 backdrop-blur-md p-6 sm:p-8 shadow-floatCard border border-slate-200/70">
                <span className="inline-block rounded-full bg-cobalt-50 px-3 py-1 text-xs font-semibold text-cobalt mb-3">
                  {current.badge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extralight text-ink leading-snug">
                  <span className="font-semibold text-cobalt">{current.title}</span>
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {current.description}
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-800">
                  {current.outcomes.map((o) => (
                    <li key={o} className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-cobalt shrink-0" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to={`/products/${current.productSlug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt hover:underline"
                  >
                    Explore related module
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/solutions"
                    className="text-xs font-medium text-slate-500 hover:text-slate-900"
                  >
                    All Solutions →
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-white/60 bg-white/90 shadow-device overflow-hidden">
                  <ProductMockup variant={variantMap[activeIdx]} />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
