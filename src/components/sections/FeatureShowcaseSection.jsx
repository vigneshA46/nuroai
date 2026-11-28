import { featureAlternatingRows } from "../../data/siteContent";
import SectionHeading from "../ui/SectionHeading";
import ProductFeatureRow from "../products/ProductFeatureRow";
import { FadeInUp } from "../ui/MotionPrimitives";

export default function FeatureShowcaseSection() {
  return (
    <section className="py-16 lg:py-24 bg-white border-y border-slate-200/70">
      <div className="container-page">
        <SectionHeading
          eyebrow="Product Experience"
          lightPrefix="Structured Interfaces Built for"
          title="Clarity and Speed"
          description="AbacuX-style browser-framed dashboard storytelling paired with Edmingle-inspired motion—clearly labelled as sample concept previews."
        />

        <div className="mt-14 sm:mt-16 space-y-16 sm:space-y-24">
          {featureAlternatingRows.map((row, idx) => (
            <FadeInUp key={row.productSlug} delay={0.05}>
              <ProductFeatureRow item={row} reverse={idx % 2 === 1} />
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
