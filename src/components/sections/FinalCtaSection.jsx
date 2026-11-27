import { ArrowRight } from "lucide-react";
import Button from "../ui/Button";

export default function FinalCtaSection() {
  return (
    <section className="py-10 sm:py-16 lg:py-20 bg-white">
      <div className="container-page">
        <div className="hero-ambient-mesh rounded-hero border border-white/10 px-6 py-14 sm:px-12 sm:py-16 text-center text-white shadow-device">
          <span className="inline-block rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-brand-200 mb-4">
            Start Your Automation Transformation
          </span>
          <h2 className="display-h2 max-w-2xl mx-auto text-white">
            Ready to See NuroAI Tailored to Your Business?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-xl mx-auto">
            Schedule a product walkthrough, discuss custom AI automation, or explore tailored software engineering with the NuroAI team.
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
    </section>
  );
}
