import { Building2, Headset, ShoppingBag, TrendingUp } from "lucide-react";
import { verifiedIndustries } from "../../data/siteContent";
import SectionHeading from "../ui/SectionHeading";
import { FadeInUp } from "../ui/MotionPrimitives";

const icons = [TrendingUp, Headset, ShoppingBag, Building2];

export default function IndustriesSection() {
  return (
    <section className="py-16 lg:py-24 bg-canvas border-t border-slate-200/70">
      <div className="container-page">
        <SectionHeading
          eyebrow="Industries & Business Functions"
          lightPrefix="Adaptable Automation Across"
          title="Verified Operational Domains"
          description="Only business functions directly supported by NuroAI's verified offerings are displayed here; industry-specific case studies will expand this grid once confirmed."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {verifiedIndustries.map((ind, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <FadeInUp key={ind.title} delay={idx * 0.06}>
                <div className="h-full rounded-xl border border-slate-200/90 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-cardHover">
                  <Icon className="h-7 w-7 text-coralAccent mb-4" strokeWidth={1.6} />
                  <h3 className="text-lg font-semibold text-ink">{ind.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {ind.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {ind.capabilities.map((c) => (
                      <span
                        key={c}
                        className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeInUp>
            );
          })}
        </div>

        {/* AbacuX-style bottom indicator bar */}
        <div className="mt-8 h-[2px] w-full bg-slate-200 rounded-full overflow-hidden">
          <div className="h-full w-1/3 bg-slate-900 rounded-full" />
        </div>
      </div>
    </section>
  );
}
