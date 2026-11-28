import { useState } from "react";
import { ArrowRight } from "lucide-react";
import PageLayout from "../components/layout/PageLayout";
import ProductCard from "../components/products/ProductCard";
import FinalCtaSection from "../components/sections/FinalCtaSection";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import { productCategories, products } from "../data/products";

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <PageLayout
      title="Products & Suites — NuroAI"
      description="Explore NuroAI's modular AI workflow automation, conversational AI chatbots, automated AI reporting, and custom software engineering."
    >
      <section className="hero-ambient-mesh text-white pt-28 sm:pt-32 pb-16 lg:pb-24">
        <div className="container-page text-center max-w-3xl mx-auto">
          <Badge tone="darkBrand" className="mb-4">
            Multi-Product Corporate Portfolio (Prototype)
          </Badge>
          <h1 className="display-h1 text-white">
            Explore NuroAI <span className="text-brand-glow">Products &amp; Suites</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            A data-driven product showcase designed to scale as your product catalog launches. Unknown product titles are clearly marked as concept slots awaiting verified specifications.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-canvas">
        <div className="container-page">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-slate-200">
            <div className="flex flex-wrap gap-2">
              {productCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium border transition-colors ${
                    activeCategory === cat
                      ? "bg-cobalt text-white border-cobalt"
                      : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <span className="text-xs font-mono text-slate-500">
              Showing {filtered.length} of {products.length} entries
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>

          <div className="mt-16 rounded-bento border border-slate-200 bg-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-card">
            <div>
              <Badge tone="amber" className="mb-3">
                Custom Product Launch Readiness
              </Badge>
              <h2 className="text-2xl font-semibold text-slate-950">
                Need a Tailored Combination or Product Walkthrough?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
                Each product card routes to a standardized 12-section product specification page powered directly by structured data in <code>src/data/products.js</code>.
              </p>
            </div>
            <Button to="/contact?intent=demo" variant="primary" size="lg" className="shrink-0">
              Request a Demo
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </PageLayout>
  );
}
