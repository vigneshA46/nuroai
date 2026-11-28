import { Link } from "react-router-dom";

const variants = {
  primary:
    "bg-cobalt text-white hover:bg-cobalt-700 border border-cobalt shadow-sm hover:shadow-md",
  cobaltOutline:
    "bg-transparent text-cobalt border border-cobalt hover:bg-cobalt hover:text-white",
  violet:
    "bg-brand-600 text-white hover:bg-brand-700 border border-transparent shadow-sm hover:shadow-md",
  secondary:
    "bg-white text-slate-900 border border-slate-300 hover:border-slate-400 hover:bg-slate-50",
  darkOutline:
    "bg-transparent text-white border border-white/30 hover:bg-white/10 hover:border-white/50",
  darkBlueOutline:
    "bg-transparent text-white border border-[#3452ff] hover:bg-[#3452ff]",
  white:
    "bg-white text-slate-950 hover:bg-slate-100 border border-transparent shadow-sm",
  ghost:
    "bg-transparent text-cobalt hover:text-cobalt-700 px-0",
};

const sizes = {
  sm: "text-xs sm:text-sm px-5 py-2",
  md: "text-sm px-6 py-2.5",
  lg: "text-sm sm:text-[15px] px-7 py-3",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  pill = true,
  to,
  href,
  className = "",
  ...props
}) {
  const radius = pill ? "rounded-full" : "rounded-lg";
  const classes = `inline-flex items-center justify-center gap-2 ${radius} font-medium transition-all duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
