import Badge from "./Badge";

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
  dark = false,
  className = "",
}) {
  const alignClasses =
    align === "center" ? "text-center mx-auto max-w-3xl" : "text-left max-w-2xl";

  return (
    <div className={`${alignClasses} ${className}`}>
      {eyebrow && (
        <Badge tone={dark ? "darkBrand" : "brand"} className="mb-4">
          {eyebrow}
        </Badge>
      )}
      <h2
        className={`display-h2 ${
          dark ? "text-white" : "text-slate-900"
        }`}
      >
        {title}{" "}
        {highlight && (
          <span className={dark ? "text-brand-glow" : "text-brand-600"}>
            {highlight}
          </span>
        )}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
