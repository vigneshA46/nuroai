import { motion } from "framer-motion";
import { ArrowDown, Layers, Zap } from "lucide-react";
import PageLayout from "../components/layout/PageLayout";
import IndustriesSection from "../components/sections/IndustriesSection";
import CustomerSuccessSection from "../components/sections/CustomerSuccessSection";
import FinalCtaSection from "../components/sections/FinalCtaSection";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";

export default function Industries() {
  return (
    <PageLayout
      title="Industries & Operational Domains — NuroAI"
      description="Adaptable AI automation and software solutions across B2B sales, customer support, digital commerce, and SMEs."
    >
      <section className="relative overflow-hidden hero-ambient-mesh text-white pt-28 sm:pt-32 pb-16 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-cobalt/25 blur-[95px] animate-blob-drift"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-cyanAccent/15 blur-[95px] animate-blob-drift-slow"
        />
        <div aria-hidden="true" className="fluted-glass-dark pointer-events-none absolute inset-0 opacity-60" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="container-page relative z-10 max-w-3xl mx-auto text-center"
        >
          <Badge tone="darkBrand" className="mb-4">
            <Layers className="h-3.5 w-3.5" />
            Industries &amp; Use-Case Fit
          </Badge>
          <h1 className="display-h1 text-white">
            Adaptable AI Automation for <span className="text-brand-glow">Business Teams</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            Explore how NuroAI&apos;s verified capabilities connect into interactive operational pipelines. Sector-specific compliance claims remain omitted until formally confirmed.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Button href="#verified-domains" variant="darkBlueOutline" size="lg" pill>
              <ArrowDown className="h-4 w-4" />
              Explore Live Workflows
            </Button>
            <Button
              to="/contact?intent=demo"
              variant="primary"
              size="lg"
              pill
              className="bg-coralAccent border-coralAccent hover:bg-[#ea582d]"
            >
              <Zap className="h-4 w-4" />
              Request a Demo
            </Button>
          </div>
        </motion.div>
      </section>
      <IndustriesSection />
      <CustomerSuccessSection />
      <FinalCtaSection />
    </PageLayout>
  );
}
