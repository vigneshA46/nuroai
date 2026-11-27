import { Link } from "react-router-dom";

const variants = {
  primary:
    "bg-brand-600 text-white hover:bg-brand-700 shadow-sm hover:shadow-md border border-transparent",
  secondary:
    "bg-white text-slate-900 border border-slate-300 hover:border-slate-400 hover:bg-slate-50",
  darkOutline:
    "bg-transparent text-white border border-white/25 hover:bg-white/10 hover:border-white/40",
  white:
    "bg-white text-slate-950 hover:bg-slate-100 border border-transparent shadow-sm",
  ghost:
    "bg-transparent text-brand-600 hover:text-brand-700 px-0",
};

const sizes = {
  sm: "text-xs px-4 py-2",
  md: "text-sm px-5 py-2.5",
  lg: "text-sm sm:text-base px-6 py-3",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  to,
  href,
  className = "",
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${variants[variant]} ${sizes[size]} ${className}`;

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
