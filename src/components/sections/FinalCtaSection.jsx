import { ArrowRight } from "lucide-react";
import Button from "../ui/Button";

export default function FinalCtaSection() {
  return (
    <section className="py-14 sm:py-20 bg-white">
      <div className="container-page">
        <div className="hero-ambient-mesh relative overflow-hidden rounded-hero border border-white/10 px-6 py-14 sm:px-12 sm:py-16 text-center text-white shadow-device">
          <div aria-hidden="true" className="fluted-glass-dark pointer-events-none absolute inset-0 opacity-50" />
          <div className="relative z-10">
            <span className="inline-block rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-cyan-200 mb-4">
              Start Your Automation Transformation
            </span>
            <h2 className="display-h2 max-w-2xl mx-auto text-white">
              <span className="font-extralight">Ready to Turn AI Workflows Into </span>
              <span className="font-semibold">Business Growth?</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-xl mx-auto">
              Schedule a guided product walkthrough, explore custom AI automation, or discuss tailored software engineering with NuroAI.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button to="/contact?intent=demo" variant="white" size="lg">
                Request a Demo
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/products" variant="darkOutline" size="lg">
                Explore Products
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
