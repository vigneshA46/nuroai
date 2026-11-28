import PageLayout from "../components/layout/PageLayout";
import HeroSection from "../components/sections/HeroSection";
import ProductPortfolioSection from "../components/sections/ProductPortfolioSection";
import WhyNuroSection from "../components/sections/WhyNuroSection";
import SolutionsSection from "../components/sections/SolutionsSection";
import IndustriesSection from "../components/sections/IndustriesSection";
import FeatureShowcaseSection from "../components/sections/FeatureShowcaseSection";
import TechIntegrationsSection from "../components/sections/TechIntegrationsSection";
import CustomerSuccessSection from "../components/sections/CustomerSuccessSection";
import FinalCtaSection from "../components/sections/FinalCtaSection";

export default function Home() {
  return (
    <PageLayout
      title="NuroAI — AI Automation & Software Products"
      description="Unify sales automation, customizable AI chatbots, automated reporting, and custom web & mobile engineering."
    >
      <HeroSection />
      <ProductPortfolioSection />
      <WhyNuroSection />
      <SolutionsSection />
      <IndustriesSection />
      <FeatureShowcaseSection />
      <TechIntegrationsSection />
      <CustomerSuccessSection />
      <FinalCtaSection />
    </PageLayout>
  );
}
