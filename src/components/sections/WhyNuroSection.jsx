import { Cpu, Lock, PlugZap, Sparkles } from "lucide-react";
import { whyNuroPoints } from "../../data/siteContent";
import SectionHeading from "../ui/SectionHeading";

const icons = [PlugZap, Sparkles, Cpu, Lock];

export default function WhyNuroSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-mutedBand border-y border-slate-200/70">
      <div className="container-page">
        <SectionHeading
          eyebrow="Why NuroAI"
          title="Automation Engineered for"
          highlight="Real Business Workflows"
          description="Retaining NuroAI's core pillars—seamless integration, smart automation, cross-industry adaptability, and security-conscious delivery."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyNuroPoints.map((point, index) => {
            const Icon = icons[index % icons.length];
            return (
              <div
                key={point.title}
                className="rounded-bento border border-slate-200 bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-cardHover"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 mb-5">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  {point.tag}
                </div>
                <h3 className="text-lg font-semibold text-slate-950">{point.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
