import { ArrowRight, Check } from "lucide-react";
import PageLayout from "../components/layout/PageLayout";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import FinalCtaSection from "../components/sections/FinalCtaSection";
import TechIntegrationsSection from "../components/sections/TechIntegrationsSection";
import { solutionPillars } from "../data/siteContent";

export default function Solutions() {
  return (
    <PageLayout
      title="Business Solutions — NuroAI"
      description="AI solutions designed around real outcomes: Sales Automation, Chatbot Development, AI Reporting, and Custom Engineering."
    >
      <section className="hero-ambient-mesh text-white pt-28 sm:pt-32 pb-16 lg:pb-24">
        <div className="container-page max-w-3xl mx-auto text-center">
          <Badge tone="darkBrand" className="mb-4">
            Business Solutions
          </Badge>
          <h1 className="display-h1 text-white">
            AI Solutions Designed Around <span className="text-brand-glow">Real Outcomes</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            Built strictly from NuroAI&apos;s verified capabilities: Sales Automation, Chatbot Development, AI Reporting, and Custom Web, App &amp; Software Development.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-canvas">
        <div className="container-page space-y-6">
          {solutionPillars.map((sol) => (
            <div
              id={sol.id}
              key={sol.id}
              className="rounded-bento border border-slate-200 bg-white p-8 sm:p-10 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 space-y-3">
                <Badge tone="brand">{sol.badge}</Badge>
                <h2 className="text-2xl sm:text-3xl font-semibold text-slate-950">
                  {sol.title}
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">{sol.description}</p>
              </div>
              <div className="lg:col-span-5 space-y-4 bg-mutedBand rounded-2xl p-6 border border-slate-200/80">
                <ul className="space-y-2.5 text-sm text-slate-800">
                  {sol.outcomes.map((o) => (
                    <li key={o} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-brand-600 shrink-0" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
                <Button to={`/products/${sol.productSlug}`} variant="primary" size="sm">
                  View Related Module
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <TechIntegrationsSection />
      <FinalCtaSection />
    </PageLayout>
  );
}
