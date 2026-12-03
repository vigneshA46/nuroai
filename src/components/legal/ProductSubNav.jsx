import { Link } from "react-router-dom";
import { productPageTabs } from "../../data/legal";

/** The row of pill links under a product page's hero. */
export default function ProductSubNav({ slug, current }) {
  return (
    <nav
      aria-label="Product pages"
      className="border-b border-slate-200 bg-white/90 backdrop-blur"
    >
      <div className="container-page flex gap-2 overflow-x-auto py-3">
        {productPageTabs.map((tab) => {
          const active = tab.key === current;
          return (
            <Link
              key={tab.key}
              to={`/products/${slug}/${tab.key}`}
              aria-current={active ? "page" : undefined}
              className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                active
                  ? "border-cobalt bg-cobalt text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-cobalt/50 hover:text-cobalt"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
