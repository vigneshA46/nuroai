import { Cpu, Lock, PlugZap, Sparkles } from "lucide-react";
import { whyNuroPoints } from "../../data/siteContent";
import SectionHeading from "../ui/SectionHeading";
import { FadeInUp } from "../ui/MotionPrimitives";

const icons = [PlugZap, Sparkles, Cpu, Lock];

const bentoStyles = [
  "bg-white text-slate-900 border-slate-200/90",
  "bg-amberAccent text-slate-950 border-amber-400/50",
  "bg-cobalt text-white border-cobalt-700",
  "bg-[#143244] text-white border-slate-700",
];

export default function WhyNuroSection() {
  return (
    <section className="pt-14 sm:pt-20 pb-8 bg-mutedBand border-t border-slate-200/70 overflow-hidden">
      <div className="container-page">
        <SectionHeading
          eyebrow="Why NuroAI"
          lightPrefix="Automation Engineered for"
          title="Real Business Workflows"
          description="AbacuX-inspired color-blocked bento architecture showcasing NuroAI's four verified operational strengths."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {whyNuroPoints.map((point, index) => {
            const Icon = icons[index % icons.length];
            const isDark = index >= 2;
            const isAmber = index === 1;
            return (
              <FadeInUp key={point.title} delay={index * 0.07}>
                <div
                  className={`h-full rounded-bento border p-6 sm:p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-cardHover ${bentoStyles[index]}`}
                >
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl mb-5 ${
                      isDark
                        ? "bg-white/15 text-white"
                        : isAmber
                        ? "bg-slate-950/10 text-slate-950"
                        : "bg-cobalt-50 text-cobalt"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div
                    className={`text-[11px] font-mono uppercase tracking-wider mb-1.5 ${
                      isDark
                        ? "text-white/70"
                        : isAmber
                        ? "text-slate-900/70"
                        : "text-slate-400"
                    }`}
                  >
                    {point.tag}
                  </div>
                  <h3 className="text-xl font-semibold">{point.title}</h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isDark
                        ? "text-white/85"
                        : isAmber
                        ? "text-slate-900/85"
                        : "text-slate-600"
                    }`}
                  >
                    {point.description}
                  </p>
                </div>
              </FadeInUp>
            );
          })}
        </div>
      </div>

      {/* AbacuX-Inspired Crisscross Kinetic Marquee Ribbons */}
      <div className="relative mt-16 py-10 overflow-hidden select-none">
        <div className="-rotate-[1.8deg] scale-105 bg-cobalt py-3.5 text-white shadow-lg">
          <div className="flex w-max animate-marquee-left gap-8 text-xl sm:text-2xl font-semibold tracking-tight">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className="inline-flex items-center gap-6 whitespace-nowrap">
                <span>Built for Growing Businesses</span>
                <span className="text-cyan-300">✦</span>
                <span>AI Workflow Automation</span>
                <span className="text-cyan-300">✦</span>
              </span>
            ))}
          </div>
        </div>

        <div className="rotate-[1.8deg] scale-105 -mt-3 bg-[#FFCE59] py-3.5 text-slate-950 shadow-md">
          <div className="flex w-max animate-marquee-right gap-8 text-xl sm:text-2xl font-semibold tracking-tight">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className="inline-flex items-center gap-6 whitespace-nowrap">
                <span>Tailored AI Chatbots &amp; Reports</span>
                <span>•</span>
                <span>Web, App &amp; Custom Software</span>
                <span>•</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
