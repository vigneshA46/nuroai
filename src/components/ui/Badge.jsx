const toneClasses = {
  brand: "bg-brand-50 text-brand-700 border-brand-200/80",
  darkBrand: "bg-brand-500/15 text-brand-200 border-brand-400/30",
  cyan: "bg-cyan-50 text-cyan-700 border-cyan-200/80",
  amber: "bg-amber-50 text-amber-800 border-amber-200",
  darkAmber: "bg-amber-500/15 text-amber-200 border-amber-400/30",
  neutral: "bg-slate-100 text-slate-700 border-slate-200",
  darkNeutral: "bg-white/10 text-slate-200 border-white/15",
};

export default function Badge({ children, tone = "brand", className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
