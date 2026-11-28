import Badge from "./Badge";

export default function SectionHeading({
  eyebrow,
  lightPrefix,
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
      <h2 className={`display-h2 ${dark ? "text-white" : "text-ink"}`}>
        {lightPrefix && <span className="font-extralight">{lightPrefix} </span>}
        {title && <span className="font-semibold">{title} </span>}
        {highlight && (
          <span
            className={`font-semibold ${
              dark
                ? "bg-gradient-to-r from-[#5B8CFF] to-[#47B2FF] bg-clip-text text-transparent"
                : "text-cobalt"
            }`}
          >
            {highlight}
          </span>
        )}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-relaxed ${
            dark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
