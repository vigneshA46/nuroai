import { Building2, Headset, ShoppingBag, TrendingUp } from "lucide-react";
import { verifiedIndustries } from "../../data/siteContent";
import SectionHeading from "../ui/SectionHeading";

const icons = [TrendingUp, Headset, ShoppingBag, Building2];

export default function IndustriesSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-canvas border-t border-slate-200/70">
      <div className="container-page">
        <SectionHeading
          eyebrow="Industries & Business Functions"
          title="Adaptable Automation Across"
          highlight="Verified Operational Domains"
          description="Only business domains directly supported by NuroAI's verified offerings are included here; vertical-specific case studies can be added as confirmed."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {verifiedIndustries.map((ind, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={ind.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-cardHover"
              >
                <Icon className="h-6 w-6 text-coralAccent mb-4" />
                <h3 className="text-lg font-semibold text-slate-950">{ind.title}</h3>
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
