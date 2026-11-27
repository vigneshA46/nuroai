export default function DeviceFrame({
  url = "app.nuroai.concept",
  badge = "Concept Preview",
  darkChrome = false,
  children,
  className = "",
}) {
  return (
    <div
      className={`rounded-2xl overflow-hidden border shadow-device ${
        darkChrome
          ? "bg-obsidianCard border-white/10"
          : "bg-white border-slate-200/90"
      } ${className}`}
    >
      <div
        className={`flex items-center justify-between gap-3 px-4 py-2.5 border-b ${
          darkChrome
            ? "bg-slate-900/90 border-white/10"
            : "bg-slate-100/90 border-slate-200/80"
        }`}
      >
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <div
          className={`flex-1 max-w-xs truncate rounded-md px-3 py-1 text-[11px] font-mono text-center ${
            darkChrome
              ? "bg-slate-800 text-slate-300"
              : "bg-white text-slate-500 border border-slate-200/70"
          }`}
        >
          {url}
        </div>
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${
            darkChrome
              ? "bg-amber-500/15 text-amber-200 border border-amber-400/25"
              : "bg-amber-50 text-amber-800 border border-amber-200"
          }`}
        >
          {badge}
        </span>
      </div>
      <div>{children}</div>
    </div>
  );
}
