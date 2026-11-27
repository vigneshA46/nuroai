import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { productCategories, products } from "../../data/products";
import SectionHeading from "../ui/SectionHeading";
import ProductCard from "../products/ProductCard";
import Button from "../ui/Button";

export default function ProductPortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const visibleProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-canvas">
      <div className="container-page">
        <SectionHeading
          eyebrow="Product Portfolio (Concept Architecture)"
          title="Modular Products Built Around"
          highlight="Verified NuroAI Capabilities"
          description="Explore the proposed multi-product showcase. Unknown product names are clearly labelled as placeholders until your official product details are confirmed."
        />

        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {productCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors border ${
                  active
                    ? "bg-slate-950 text-white border-slate-950"
                    : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {visibleProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button to="/products" variant="secondary" size="lg">
            View Full Product Portfolio
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
