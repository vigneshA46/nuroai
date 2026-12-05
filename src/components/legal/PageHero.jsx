import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Badge from "../ui/Badge";

/** The dark band at the top of every legal, support and demo page. */
export default function PageHero({ backTo, backLabel, badge, logo, logoAlt, title, highlight, description, children }) {
  return (
    <section className="relative overflow-hidden hero-ambient-mesh text-white pt-28 sm:pt-32 pb-12 lg:pb-16">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-cobalt/25 blur-[95px] animate-blob-drift" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-cyanAccent/15 blur-[95px] animate-blob-drift-slow" />
      <div aria-hidden="true" className="fluted-glass-dark pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-page relative z-10 max-w-4xl">
        {backTo && (
          <Link to={backTo} className="flex w-fit items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white mb-6">
            <ArrowLeft className="h-3.5 w-3.5" />
            {backLabel}
          </Link>
        )}
        {logo && <img src={logo} alt={logoAlt} className="mb-5 h-11 w-auto" />}
        <Badge tone="darkBrand" className="mb-4">{badge}</Badge>
        <h1 className="display-h1 text-white">
          {title} {highlight && <span className="text-brand-glow">{highlight}</span>}
        </h1>
        {description && <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl">{description}</p>}
        {children}
      </div>
    </section>
  );
}
