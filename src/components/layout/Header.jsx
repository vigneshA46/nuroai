import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import logoImg from "../../assets/bgnura.png";
import { navItems } from "../../data/navigation";
import Button from "../ui/Button";

export default function Header() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-canvas/85 backdrop-blur-md">
      <div className="container-page flex h-16 sm:h-20 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-lg"
        >
          <img
            src={logoImg}
            alt="NuroAI logo"
            className="h-9 w-9 sm:h-10 sm:w-10 object-contain"
          />
          <div className="leading-none">
            <span className="block text-lg sm:text-xl font-bold tracking-tight text-slate-950">
              NuroAI
            </span>
            <span className="hidden sm:block text-[10px] font-mono uppercase tracking-widest text-slate-500">
              AI &amp; Automation
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const active =
              item.path === "/"
                ? pathname === "/"
                : pathname.startsWith(item.path);

            if (item.hasDropdown) {
              const isOpen = openDropdown === item.label;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    to={item.path}
                    onClick={() => setOpenDropdown(null)}
                    className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "text-brand-700 bg-brand-50"
                        : "text-slate-700 hover:text-slate-950 hover:bg-slate-100"
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </Link>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-0 top-full pt-2 w-80 z-50"
                      >
                        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-cardHover">
                          <div className="px-2.5 pb-2 mb-1.5 border-b border-slate-100 text-[11px] font-mono uppercase tracking-wider text-slate-400">
                            {item.dropdownTitle}
                          </div>
                          <div className="space-y-1">
                            {item.dropdownItems.map((sub) => (
                              <Link
                                key={sub.path}
                                to={sub.path}
                                className="block rounded-xl p-2.5 transition-colors hover:bg-slate-50"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-sm font-semibold text-slate-900">
                                    {sub.title}
                                  </span>
                                  {sub.badge && (
                                    <span className="shrink-0 rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-medium text-brand-700">
                                      {sub.badge}
                                    </span>
                                  )}
                                </div>
                                <p className="mt-0.5 text-xs text-slate-500">
                                  {sub.description}
                                </p>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                to={item.path}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-brand-700 bg-brand-50"
                    : "text-slate-700 hover:text-slate-950 hover:bg-slate-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <Button
            to="/contact?intent=demo"
            variant="primary"
            size="sm"
            className="hidden sm:inline-flex"
          >
            Request a Demo
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden items-center justify-center rounded-full border border-slate-300 bg-white p-2 text-slate-800 hover:bg-slate-100"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-slate-200 bg-white overflow-hidden"
          >
            <div className="container-page py-4 space-y-2">
              {navItems.map((item) => (
                <div key={item.label} className="border-b border-slate-100 last:border-0 pb-2">
                  <Link
                    to={item.path}
                    className="block py-2 text-base font-semibold text-slate-900"
                  >
                    {item.label}
                  </Link>
                  {item.dropdownItems && (
                    <div className="pl-3 space-y-1 pb-1">
                      {item.dropdownItems.map((sub) => (
                        <Link
                          key={sub.path}
                          to={sub.path}
                          className="block py-1 text-sm text-slate-600 hover:text-brand-600"
                        >
                          {sub.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-2">
                <Button to="/contact?intent=demo" variant="primary" className="w-full">
                  Request a Demo
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
