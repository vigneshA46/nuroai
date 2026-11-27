import { ArrowRight, Check } from "lucide-react";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import ProductMockup from "../ui/ProductMockup";

export default function ProductCard({ product }) {
  const isVerified = product.statusLabel.startsWith("Verified");

  return (
    <article className="group flex flex-col rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-cardHover">
      <div className="border-b border-slate-200/80">
        <ProductMockup variant={product.mockupVariant} compact />
      </div>

      <div className="flex-1 flex flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <Badge tone={isVerified ? "cyan" : "amber"}>{product.category}</Badge>
          <span className="text-[11px] font-mono text-slate-500">
            {isVerified ? "Verified Offering" : "Concept Placeholder"}
          </span>
        </div>

        <h3 className="text-xl font-semibold text-slate-950 leading-snug">
          {product.name}
        </h3>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          {product.shortDescription}
        </p>

        <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
          {product.keyCapabilities.map((cap) => (
            <li key={cap} className="flex items-start gap-2">
              <Check className="h-4 w-4 text-brand-600 shrink-0 mt-0.5" />
              <span>{cap}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <Button
            to={`/products/${product.slug}`}
            variant="secondary"
            size="sm"
            className="w-full justify-between"
          >
            <span>Explore Product</span>
            <ArrowRight className="h-4 w-4 text-brand-600 transition-transform group-hover:translate-x-0.5" />
          </Button>
        </div>
      </div>
    </article>
  );
}
