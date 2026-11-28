import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { customerSuccessSamples } from "../../data/siteContent";
import SectionHeading from "../ui/SectionHeading";

export default function CustomerSuccessSection() {
  const cases = customerSuccessSamples.sampleCases;
  const [activeIdx, setActiveIdx] = useState(0);

  const prev = () => setActiveIdx((i) => (i - 1 + cases.length) % cases.length);
  const next = () => setActiveIdx((i) => (i + 1) % cases.length);

  return (
    <section className="py-16 lg:py-24 bg-canvas overflow-hidden">
      <div className="container-page">
        <SectionHeading
          eyebrow="Customer Success (Sample Layout)"
          lightPrefix="Built for Measurable"
          title="Business Outcomes"
          description={customerSuccessSamples.notice}
        />

        {/* Sample Metrics Strip */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {customerSuccessSamples.sampleMetrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center"
            >
              <div className="text-[11px] font-mono uppercase tracking-wider text-amber-700 mb-1">
                {m.label}
              </div>
              <div className="text-3xl font-bold text-ink">{m.value}</div>
              <p className="mt-1.5 text-xs text-slate-500">{m.detail}</p>
            </div>
          ))}
        </div>

        {/* AbacuX Coral Speech-Bubble Testimonial Carousel */}
        <div className="mt-14">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {cases.map((item, idx) => {
              const isCenter = idx === activeIdx;
              return (
                <div
                  key={item.clientLabel}
                  onClick={() => setActiveIdx(idx)}
                  className={`cursor-pointer flex flex-col justify-between transition-all duration-300 ${
                    isCenter ? "opacity-100 scale-100" : "opacity-55 hover:opacity-80 lg:scale-95"
                  }`}
                >
                  <div
                    className={`relative rounded-[20px] p-7 transition-all duration-300 ${
                      isCenter
                        ? "bg-coralAccent text-white shadow-coralBubble"
                        : "bg-white text-slate-700 border border-slate-200"
                    }`}
                  >
                    <Quote
                      className={`h-6 w-6 mb-3 ${
                        isCenter ? "text-white/50" : "text-slate-300"
                      }`}
                    />
                    <p className="text-sm sm:text-base leading-relaxed">{item.quote}</p>

                    {isCenter && (
                      <div
                        aria-hidden="true"
                        className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 h-5 w-5 rotate-45 bg-coralAccent"
                      />
                    )}
                  </div>

                  <div className="mt-6 text-center">
                    <div className="text-sm font-semibold text-ink">{item.author}</div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {item.clientLabel} • {item.sector}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous sample testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 hover:border-cobalt hover:text-cobalt transition-colors shadow-card"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next sample testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 hover:border-cobalt hover:text-cobalt transition-colors shadow-card"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
