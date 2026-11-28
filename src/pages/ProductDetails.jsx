import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Layers,
  Plug,
  ShieldCheck,
  Zap,
} from "lucide-react";
import PageLayout from "../components/layout/PageLayout";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import DeviceFrame from "../components/ui/DeviceFrame";
import ProductMockup from "../components/ui/ProductMockup";
import SectionHeading from "../components/ui/SectionHeading";
import { products } from "../data/products";

export default function ProductDetails() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug) || products[0];
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <PageLayout
      title={`${product.shortName} — NuroAI`}
      description={product.tagline}
    >
      {/* 1. Product Hero */}
      <section className="hero-ambient-mesh text-white pt-28 sm:pt-32 pb-14 lg:pb-20">
        <div className="container-page">
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Product Portfolio
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="darkBrand">{product.category}</Badge>
                <Badge tone="darkAmber">{product.statusLabel}</Badge>
              </div>
              <h1 className="display-h1 text-white">{product.name}</h1>
              <p className="text-lg text-slate-300 leading-relaxed">{product.tagline}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  to={`/contact?intent=demo&product=${encodeURIComponent(product.shortName)}`}
                  variant="white"
                  size="lg"
                >
                  Request a Demo
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="#gallery" variant="darkOutline" size="lg">
                  Inspect Interface Preview
                </Button>
              </div>
            </div>

            {/* 3. Main Product Screenshot (Hero Framed Concept) */}
            <div className="lg:col-span-6">
              <DeviceFrame
                url={`app.nuroai.concept/${product.slug}`}
                badge="Concept UI Mockup"
                darkChrome
              >
                <ProductMockup variant={product.mockupVariant} />
              </DeviceFrame>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Product Introduction */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="container-page max-w-4xl">
          <h2 className="text-sm font-mono uppercase tracking-wider text-brand-600 mb-3">
            Product Overview
          </h2>
          <p className="text-lg sm:text-xl text-slate-800 leading-relaxed font-medium">
            {product.introduction}
          </p>
        </div>
      </section>

      {/* 4. Problems Solved */}
      <section className="py-16 bg-canvas">
        <div className="container-page">
          <SectionHeading
            eyebrow="Problems Solved"
            title="Operational Challenges"
            highlight="Addressed"
          />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {product.problemsSolved.map((prob) => (
              <div
                key={prob.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card"
              >
                <h3 className="text-lg font-semibold text-slate-950">{prob.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {prob.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Key Features */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="container-page">
          <SectionHeading
            eyebrow="Key Features"
            title="Core Module"
            highlight="Capabilities"
          />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {product.features.map((feat) => (
              <div
                key={feat.title}
                className="flex gap-4 rounded-2xl border border-slate-200 bg-mutedBand p-6"
              >
                <div className="h-10 w-10 rounded-xl bg-brand-600 text-white flex items-center justify-center shrink-0">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-950">{feat.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Product Workflow */}
      <section className="py-16 bg-mutedBand">
        <div className="container-page">
          <SectionHeading
            eyebrow="Product Workflow"
            title="How It Works"
            highlight="Step by Step"
          />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {product.workflowSteps.map((wf) => (
              <div
                key={wf.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card"
              >
                <span className="inline-block rounded-lg bg-brand-50 px-2.5 py-1 text-xs font-mono font-semibold text-brand-700 mb-3">
                  STEP {wf.step}
                </span>
                <h3 className="text-lg font-semibold text-slate-950">{wf.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{wf.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Dashboard / Interface Gallery */}
      <section id="gallery" className="py-16 bg-white border-y border-slate-200">
        <div className="container-page">
          <SectionHeading
            eyebrow="Interface Gallery"
            title="Product Screens &"
            highlight="Visual Concepts"
            description="Sample UI mockups rendered inside structured frames. Replace with verified product screenshots before production launch."
          />
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {product.galleryItems.map((gal) => (
              <div key={gal.title} className="space-y-3">
                <DeviceFrame url={`preview.nuroai.concept/${product.slug}`} badge="Concept Screen">
                  <ProductMockup variant={gal.variant || product.mockupVariant} />
                </DeviceFrame>
                <div className="px-1">
                  <div className="text-sm font-semibold text-slate-900">{gal.title}</div>
                  <div className="text-xs text-slate-500">{gal.caption}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Integrations & 9. Use Cases & 10. Benefits */}
      <section className="py-16 bg-canvas">
        <div className="container-page grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <div className="flex items-center gap-2 text-brand-600 font-semibold text-sm mb-4">
              <Plug className="h-4 w-4" />
              Integrations
            </div>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {product.integrations.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-brand-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <div className="flex items-center gap-2 text-cyan-700 font-semibold text-sm mb-4">
              <Layers className="h-4 w-4" />
              Use Cases
            </div>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {product.useCases.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-cyan-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm mb-4">
              <ShieldCheck className="h-4 w-4" />
              Key Benefits
            </div>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {product.benefits.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 11. FAQs */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="container-page max-w-3xl">
          <SectionHeading eyebrow="FAQs" title="Frequently Asked" highlight="Questions" />
          <div className="mt-8 space-y-3">
            {product.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-slate-200 bg-canvas overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left font-semibold text-slate-900"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. Request a Demo CTA */}
      <section className="py-16 bg-white">
        <div className="container-page">
          <div className="hero-ambient-mesh rounded-hero px-8 py-12 text-center text-white">
            <h2 className="display-h2 text-white">
              Interested in {product.shortName}?
            </h2>
            <p className="mt-3 text-slate-300 max-w-xl mx-auto">
              Request a guided walkthrough pre-filled for this module, or speak with NuroAI about custom workflow requirements.
            </p>
            <div className="mt-7 flex justify-center gap-3">
              <Button
                to={`/contact?intent=demo&product=${encodeURIComponent(product.shortName)}`}
                variant="white"
                size="lg"
              >
                Request a Demo
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
