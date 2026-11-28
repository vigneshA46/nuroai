import { ArrowRight, CheckCircle2 } from "lucide-react";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import DeviceFrame from "../ui/DeviceFrame";
import ProductMockup from "../ui/ProductMockup";

export default function ProductFeatureRow({ item, reverse = false }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      <div className={`lg:col-span-5 space-y-4 ${reverse ? "lg:order-2" : ""}`}>
        <Badge tone="brand">{item.eyebrow}</Badge>
        <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950">
          {item.title}
        </h3>
        <p className="text-base text-slate-600 leading-relaxed">
          {item.description}
        </p>
        <ul className="space-y-2.5 pt-2">
          {item.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
              <CheckCircle2 className="h-5 w-5 text-brand-600 shrink-0 mt-0.5" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
        <div className="pt-2">
          <Button to={`/products/${item.productSlug}`} variant="ghost">
            Explore full specifications
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className={`lg:col-span-7 ${reverse ? "lg:order-1" : ""}`}>
        <DeviceFrame
          url={item.portalUrl || `nuroai.in/${item.mockupVariant}`}
          badge={item.badgeLabel || "Live Product UI"}
        >
          <ProductMockup variant={item.mockupVariant} />
        </DeviceFrame>
      </div>
    </div>
  );
}
