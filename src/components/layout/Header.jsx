import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X, ArrowRight, Sparkles, CheckCircle2, Zap } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import logoImg from "../../assets/bgnura.png";
import { navItems } from "../../data/navigation";
import Button from "../ui/Button";

export default function Header() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [hoveredSubIdx, setHoveredSubIdx] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeDropdownItem = navItems.find(
    (item) => item.hasDropdown && item.label === openDropdown
  );

  return (
    <>
      <AnimatePresence>
        {activeDropdownItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpenDropdown(null)}
            className="fixed inset-0 z-40 hidden lg:block bg-slate-950/15 backdrop-blur-md"
          />
        )}
      </AnimatePresence>

      <header
        onMouseLeave={() => setOpenDropdown(null)}
        className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "top-3 sm:top-4 px-2 sm:px-4" : "top-0 px-0"
        }`}
      >
        <div
          className={`mx-auto transition-all duration-300 ${
            scrolled
              ? "max-w-[1400px] rounded-2xl border border-slate-200/80 bg-white/85 backdrop-blur-xl shadow-floatingPill"
              : "max-w-full border-b border-slate-200/60 bg-[#f8f8f8]/85 backdrop-blur-md"
          }`}
        >
          <div className="container-page flex h-16 sm:h-[72px] items-center justify-between gap-4">
            <Link
              to="/"
              className="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt rounded-lg"
            >
              <img
                src={logoImg}
                alt="NuroAI logo"
                className="h-10 w-10 sm:h-11 sm:w-11 object-contain"
              />
              <div className="leading-none">
                <span className="block text-lg sm:text-xl font-bold tracking-tight text-slate-950">
                  NuroAI
                </span>
                <span className="hidden sm:block mt-0.5 font-brandSub text-[9.5px] font-semibold uppercase tracking-[0.17em] text-slate-900">
                  AI &amp; Automation
                </span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-2 xl:gap-4" aria-label="Main navigation">
              {navItems.map((item) => {
                const active =
                  item.path === "/" ? pathname === "/" : pathname.startsWith(item.path);

                if (item.hasDropdown) {
                  const isOpen = openDropdown === item.label;
                  return (
                    <div
                      key={item.label}
                      onMouseEnter={() => {
                        setOpenDropdown(item.label);
                        setHoveredSubIdx(0);
                      }}
                    >
                      <Link
                        to={item.path}
                        onClick={() => setOpenDropdown(null)}
                        className={`relative inline-flex items-center gap-1 whitespace-nowrap py-2 text-sm xl:text-[15px] font-medium transition-colors ${
                          active || isOpen
                            ? "text-slate-950"
                            : "text-[#1a1a2e] hover:text-slate-950"
                        }`}
                      >
                        <span
                          className={`border-b-[1.5px] pb-0.5 transition-colors ${
                            active || isOpen
                              ? "border-slate-950"
                              : "border-transparent hover:border-slate-400"
                          }`}
                        >
                          {item.label}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </Link>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    onMouseEnter={() => setOpenDropdown(null)}
                    className={`whitespace-nowrap py-2 text-sm xl:text-[15px] font-medium transition-colors ${
                      active
                        ? "text-slate-950"
                        : "text-[#1a1a2e] hover:text-slate-950"
                    }`}
                  >
                    <span
                      className={`border-b-[1.5px] pb-0.5 transition-colors ${
                        active
                          ? "border-slate-950"
                          : "border-transparent hover:border-slate-400"
                      }`}
                    >
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5 shrink-0">
              <Button
                to="/products"
                variant="secondary"
                size="sm"
                pill
                className="hidden xl:inline-flex whitespace-nowrap border-slate-400/70 bg-transparent hover:bg-transparent hover:border-slate-900"
              >
                Explore Products
              </Button>
              <Button
                to="/contact?intent=demo"
                variant="primary"
                size="sm"
                pill
                className="hidden sm:inline-flex whitespace-nowrap bg-coralAccent border-coralAccent hover:bg-[#ea582d]"
              >
                <Zap className="h-3.5 w-3.5" />
                Request a Demo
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
            {activeDropdownItem && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                className="hidden lg:block border-t border-slate-200/80 bg-white/95 rounded-b-2xl"
              >
                <div className="container-page py-6 grid grid-cols-12 gap-6 items-stretch">
                  <div className="col-span-4 space-y-1.5 border-r border-slate-100 pr-4">
                    <div className="px-2 pb-1 text-[11px] font-mono uppercase tracking-wider text-slate-400">
                      {activeDropdownItem.dropdownTitle}
                    </div>
                    {activeDropdownItem.dropdownItems.map((sub, idx) => {
                      const isHighlighted = hoveredSubIdx === idx;
                      return (
                        <Link
                          key={sub.path}
                          to={sub.path}
                          onMouseEnter={() => setHoveredSubIdx(idx)}
                          onClick={() => setOpenDropdown(null)}
                          className={`relative block rounded-xl p-3 transition-colors ${
                            isHighlighted ? "bg-slate-100/90" : "hover:bg-slate-50"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-slate-900">
                              {sub.title}
                            </span>
                            {sub.badge && (
                              <span className="shrink-0 rounded-full bg-cobalt-50 px-2 py-0.5 text-[10px] font-medium text-cobalt">
                                {sub.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {sub.description}
                          </p>
                        </Link>
                      );
                    })}
                  </div>

                  <div className="col-span-4 flex flex-col justify-between py-2">
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-cobalt mb-2">
                        Module Overview
                      </div>
                      <h4 className="text-lg font-semibold text-slate-950">
                        {activeDropdownItem.dropdownItems[hoveredSubIdx]?.title}
                      </h4>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {activeDropdownItem.dropdownItems[hoveredSubIdx]?.description}
                      </p>
                    </div>
                    <Link
                      to={activeDropdownItem.dropdownItems[hoveredSubIdx]?.path || "/products"}
                      onClick={() => setOpenDropdown(null)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt hover:underline pt-4"
                    >
                      Explore Details <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>

                  <div className="col-span-4 rounded-2xl hero-ambient-mesh p-5 text-white flex flex-col justify-between">
                    <div>
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-cyan-200 mb-3">
                        <Sparkles className="h-3.5 w-3.5" />
                        NuroAI Intelligence Layer
                      </div>
                      <div className="space-y-2 text-xs text-slate-200">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-cyanAccent shrink-0" />
                          <span>Multi-tenant NuroAI LMS (Student + Admin)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-cyanAccent shrink-0" />
                          <span>Watermarked video, tests, fees &amp; certs</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-cyanAccent shrink-0" />
                          <span>AI chatbots, automation &amp; custom apps</span>
                        </div>
                      </div>
                    </div>
                    <Link
                      to="/contact?intent=demo"
                      onClick={() => setOpenDropdown(null)}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-white"
                    >
                      Schedule Walkthrough <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-2 mx-3 rounded-2xl border border-slate-200 bg-white shadow-cardHover overflow-hidden"
            >
              <div className="px-5 py-4 space-y-2 max-h-[80vh] overflow-y-auto">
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
                            className="block py-1 text-sm text-slate-600 hover:text-cobalt"
                          >
                            {sub.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div className="pt-2 flex flex-col gap-2">
                  <Button to="/products" variant="cobaltOutline" pill className="w-full">
                    Explore Products
                  </Button>
                  <Button
                    to="/contact?intent=demo"
                    variant="primary"
                    pill
                    className="w-full bg-coralAccent border-coralAccent"
                  >
                    <Zap className="h-3.5 w-3.5" />
                    Request a Demo
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
