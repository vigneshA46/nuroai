import { featureAlternatingRows } from "../../data/siteContent";
import SectionHeading from "../ui/SectionHeading";
import ProductFeatureRow from "../products/ProductFeatureRow";

export default function FeatureShowcaseSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-white border-y border-slate-200/70">
      <div className="container-page">
        <SectionHeading
          eyebrow="Product Experience"
          title="Structured Interfaces Built for"
          highlight="Clarity and Speed"
          description="Inspired by AbacuX's browser-framed dashboard storytelling—adapted with sample NuroAI concept previews until final product screenshots are supplied."
        />

        <div className="mt-10 sm:mt-16 space-y-12 sm:space-y-20">
          {featureAlternatingRows.map((row, idx) => (
            <ProductFeatureRow
              key={row.productSlug}
              item={row}
              reverse={idx % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
