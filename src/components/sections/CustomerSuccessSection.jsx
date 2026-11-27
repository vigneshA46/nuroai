import { Quote } from "lucide-react";
import { customerSuccessSamples } from "../../data/siteContent";
import SectionHeading from "../ui/SectionHeading";

export default function CustomerSuccessSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-mutedBand">
      <div className="container-page">
        <SectionHeading
          eyebrow="Customer Success (Sample Layout)"
          title="Built for Measurable"
          highlight="Business Outcomes"
          description={customerSuccessSamples.notice}
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {customerSuccessSamples.sampleMetrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center"
            >
              <div className="text-[11px] font-mono uppercase tracking-wider text-amber-700 mb-1">
                {m.label}
              </div>
              <div className="text-3xl font-bold text-slate-900">{m.value}</div>
              <p className="mt-1.5 text-xs text-slate-500">{m.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {customerSuccessSamples.sampleCases.map((c) => (
            <div
              key={c.clientLabel}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-card"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-mono text-slate-600">
                    {c.clientLabel}
                  </span>
                  <Quote className="h-4 w-4 text-brand-500" />
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{c.quote}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100">
                <div className="text-xs font-semibold text-slate-900">{c.author}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{c.sector}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
