import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import ProductMockup from "../ui/ProductMockup";

export default function ProductCard({ product }) {
  const isFlagship = product.statusLabel.startsWith("Live");

  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 280, damping: 24 }}
      className="group relative h-full flex flex-col rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-card hover:shadow-cardHover hover:border-cobalt/35 transition-colors duration-300"
    >
      {/* Animated Top Gradient Bar */}
      <div className="relative h-1.5 w-full bg-slate-100 overflow-hidden">
        <div
          className={`h-full w-full bg-gradient-to-r ${
            isFlagship
              ? "from-cobalt via-blue-500 to-cyanAccent"
              : "from-brand-600 via-purple-500 to-coralAccent"
          }`}
        />
        <motion.div
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "linear" }}
          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent"
        />
      </div>

      <div className="border-b border-slate-200/80 transition-transform duration-300 group-hover:scale-[1.01]">
        <ProductMockup variant={product.mockupVariant} compact />
      </div>

      <div className="flex-1 flex flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <Badge tone={isFlagship ? "brand" : "cyan"}>{product.category}</Badge>
            <span
              className={`inline-flex items-center gap-1.5 text-[11px] font-mono ${
                isFlagship ? "text-emerald-600 font-semibold" : "text-slate-500"
              }`}
            >
              {isFlagship && (
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
              )}
              {product.statusLabel}
            </span>
          </div>

          {product.logo && (
            <img src={product.logo.onLight} alt={product.logo.alt} className="mb-3 h-8 w-auto" />
          )}
          <h3 className="text-xl font-semibold text-slate-950 leading-snug group-hover:text-cobalt transition-colors">
            {product.name}
          </h3>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            {product.shortDescription}
          </p>

          <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
            {product.keyCapabilities.map((cap) => (
              <li key={cap} className="flex items-start gap-2">
                <Check className="h-4 w-4 text-cobalt shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <Button
            to={`/products/${product.slug}`}
            variant="secondary"
            size="sm"
            pill
            className="w-full justify-between group-hover:border-cobalt group-hover:text-cobalt"
          >
            <span>Explore Product</span>
            <ArrowRight className="h-4 w-4 text-cobalt transition-transform duration-200 group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
