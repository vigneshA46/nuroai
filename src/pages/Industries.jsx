import PageLayout from "../components/layout/PageLayout";
import IndustriesSection from "../components/sections/IndustriesSection";
import CustomerSuccessSection from "../components/sections/CustomerSuccessSection";
import FinalCtaSection from "../components/sections/FinalCtaSection";
import Badge from "../components/ui/Badge";

export default function Industries() {
  return (
    <PageLayout
      title="Industries & Operational Domains — NuroAI"
      description="Adaptable AI automation and software solutions across B2B sales, customer support, digital commerce, and SMEs."
    >
      <section className="hero-ambient-mesh text-white pt-28 sm:pt-32 pb-16 lg:pb-24">
        <div className="container-page max-w-3xl mx-auto text-center">
          <Badge tone="darkBrand" className="mb-4">
            Industries &amp; Use-Case Fit
          </Badge>
          <h1 className="display-h1 text-white">
            Adaptable AI Automation for <span className="text-brand-glow">Business Teams</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            Presents operational domains supported by NuroAI&apos;s verified capabilities. Sector-specific compliance claims are intentionally omitted unless verified.
          </p>
        </div>
      </section>
      <IndustriesSection />
      <CustomerSuccessSection />
      <FinalCtaSection />
    </PageLayout>
  );
}
