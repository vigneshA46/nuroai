import { BookOpen, FileText, GitCommitHorizontal } from "lucide-react";
import PageLayout from "../components/layout/PageLayout";
import Badge from "../components/ui/Badge";
import FinalCtaSection from "../components/sections/FinalCtaSection";

const resourceCards = [
  {
    id: "docs",
    icon: BookOpen,
    title: "Product Documentation Hub (Planned)",
    badge: "Architecture Slot",
    description:
      "Dedicated structured documentation space for API setup, chatbot configuration, and automation workflows as products launch.",
  },
  {
    id: "updates",
    icon: GitCommitHorizontal,
    title: "Product Updates & Roadmap",
    badge: "Grounded in Existing Roadmap",
    description:
      "Tracks ongoing initiatives from NuroAI's existing roadmap: Voice recognition, cross-industry chatbot adaptability, customization, and API integrations.",
  },
  {
    id: "case-studies",
    icon: FileText,
    title: "Case Studies & Guides (Placeholder)",
    badge: "Awaiting Client Data",
    description:
      "Space reserved for verified customer case studies, ROI metrics, and technical architecture walkthroughs.",
  },
];

export default function Resources() {
  return (
    <PageLayout
      title="Resources & Documentation — NuroAI"
      description="Documentation hub, product roadmap updates, and placeholder case studies for NuroAI."
    >
      <section className="hero-ambient-mesh text-white pt-28 sm:pt-32 pb-16 lg:pb-20">
        <div className="container-page max-w-3xl mx-auto text-center">
          <Badge tone="darkBrand" className="mb-4">
            Resources &amp; Knowledge
          </Badge>
          <h1 className="display-h1 text-white">
            Documentation, Updates &amp; <span className="text-brand-glow">Guides</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            Structured placeholder hub ready for MDX documentation, release notes, and verified case studies.
          </p>
        </div>
      </section>

      <section className="py-16 bg-canvas">
        <div className="container-page grid grid-cols-1 md:grid-cols-3 gap-6">
          {resourceCards.map((card) => (
            <div
              id={card.id}
              key={card.id}
              className="rounded-2xl border border-slate-200 bg-white p-7 shadow-card"
            >
              <card.icon className="h-6 w-6 text-brand-600 mb-4" />
              <Badge tone="amber" className="mb-3">
                {card.badge}
              </Badge>
              <h2 className="text-xl font-semibold text-slate-950">{card.title}</h2>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        <div id="legal" className="container-page mt-12">
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600">
            <strong className="text-slate-900">Legal Pages Placeholder:</strong> Dedicated Privacy Policy and Terms of Service routes should be authored with legal counsel before production launch.
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </PageLayout>
  );
}
