import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { solutionPillars } from "../../data/siteContent";
import SectionHeading from "../ui/SectionHeading";

export default function SolutionsSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-white">
      <div className="container-page">
        <SectionHeading
          eyebrow="Solutions"
          title="How NuroAI Solves"
          highlight="Operational Bottlenecks"
          description="Practical automation and software solutions structured around verified NuroAI capabilities."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {solutionPillars.map((sol, idx) => {
            const isHighlighted = idx === 0;
            return (
              <div
                key={sol.id}
                className={`rounded-bento p-7 sm:p-8 border transition-all ${
                  isHighlighted
                    ? "bg-obsidian text-white border-white/10 shadow-device"
                    : "bg-mutedBand text-slate-900 border-slate-200/80"
                }`}
              >
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-medium mb-4 ${
                    isHighlighted
                      ? "bg-brand-500/20 text-brand-200 border border-brand-400/30"
                      : "bg-white text-brand-700 border border-slate-200"
                  }`}
                >
                  {sol.badge}
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold">{sol.title}</h3>
                <p
                  className={`mt-2.5 text-sm sm:text-base leading-relaxed ${
                    isHighlighted ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {sol.description}
                </p>
                <ul className="mt-5 space-y-2 text-sm">
                  {sol.outcomes.map((o) => (
                    <li key={o} className="flex items-center gap-2">
                      <Check
                        className={`h-4 w-4 shrink-0 ${
                          isHighlighted ? "text-cyanAccent" : "text-brand-600"
                        }`}
                      />
                      <span className={isHighlighted ? "text-slate-200" : "text-slate-700"}>
                        {o}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-4 border-t border-current/10">
                  <Link
                    to={`/products/${sol.productSlug}`}
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                      isHighlighted
                        ? "text-cyanAccent hover:text-white"
                        : "text-brand-700 hover:text-brand-600"
                    }`}
                  >
                    Explore related module
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
