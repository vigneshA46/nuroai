import PageLayout from "../components/layout/PageLayout";
import WhyNuroSection from "../components/sections/WhyNuroSection";
import FinalCtaSection from "../components/sections/FinalCtaSection";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import logoImg from "../assets/bgnura.png";

export default function About() {
  return (
    <PageLayout
      title="About NuroAI — AI & Automation Solutions"
      description="Learn about NuroAI's AI automation, tailored chatbots, automated reporting, and custom software engineering."
    >
      <section className="hero-ambient-mesh text-white pt-28 sm:pt-32 pb-16 lg:pb-24">
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <Badge tone="darkBrand">About NuroAI</Badge>
            <h1 className="display-h1 text-white">
              Building Practical <span className="text-brand-glow">AI &amp; Automation</span> for Modern Businesses
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              NuroAI delivers AI automation, tailored chatbots, automated reporting, and custom web, mobile app, and software development—helping teams simplify workflows and scale efficiently.
            </p>
            <div className="pt-2">
              <Button to="/contact?intent=demo" variant="white" size="lg">
                Connect with NuroAI
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-bento bg-white p-8 text-slate-900 shadow-device space-y-4">
              <div className="flex items-center gap-3">
                <img src={logoImg} alt="NuroAI emblem" className="h-12 w-12 object-contain" />
                <div>
                  <div className="text-xl font-bold">NuroAI</div>
                  <div className="text-xs text-slate-500">AI &amp; Automation Solutions</div>
                </div>
              </div>
              <ul className="space-y-3 text-sm text-slate-600">
                <li><strong className="text-slate-900">Services.</strong> AI model development and AI services, plus web, mobile and custom software development for clients.</li>
                <li><strong className="text-slate-900">Products.</strong> ClassBase, our LMS for institutes, and our ERP suite, both live. More products are in development.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <WhyNuroSection />
      <FinalCtaSection />
    </PageLayout>
  );
}
