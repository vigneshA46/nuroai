import PageLayout from "../components/layout/PageLayout";
import HeroSection from "../components/sections/HeroSection";
import ProductPortfolioSection from "../components/sections/ProductPortfolioSection";
import WhyNuroSection from "../components/sections/WhyNuroSection";
import SolutionsSection from "../components/sections/SolutionsSection";
import IndustriesSection from "../components/sections/IndustriesSection";
import FinalCtaSection from "../components/sections/FinalCtaSection";

export default function Home() {
  return (
    <PageLayout
      title="NuroAI — AI Automation, Software Development & Products"
      description="NuroAI builds custom AI and software for clients and makes its own products, including ClassBase (LMS) and an ERP suite."
    >
      <HeroSection />
      <ProductPortfolioSection />
      <WhyNuroSection />
      <SolutionsSection />
      <IndustriesSection />
      <FinalCtaSection />
    </PageLayout>
  );
}
