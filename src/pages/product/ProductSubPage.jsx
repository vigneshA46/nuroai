import { Navigate, useParams } from "react-router-dom";
import PageLayout from "../../components/layout/PageLayout";
import PageHero from "../../components/legal/PageHero";
import ProductSubNav from "../../components/legal/ProductSubNav";
import LegalDocument from "../../components/legal/LegalDocument";
import { products } from "../../data/products";
import { productLegal } from "../../data/legal";
import SupportPage from "./SupportPage";
import DemoPage from "./DemoPage";

/** /products/:slug/:page for terms, refund-policy, privacy, support and demo. */
export default function ProductSubPage() {
  const { slug, page } = useParams();
  const product = products.find((p) => p.slug === slug);
  const legal = productLegal[slug];

  if (!product || !legal) return <Navigate to="/products" replace />;
  if (page === "support") return <SupportPage product={product} />;
  if (page === "demo") return <DemoPage product={product} />;

  const doc = legal[page];
  if (!doc) return <Navigate to={`/products/${slug}`} replace />;

  return (
    <PageLayout title={`${doc.title} — ${product.shortName} | NuroAI`} description={doc.description}>
      <PageHero
        backTo={`/products/${slug}`}
        backLabel={`Back to ${product.shortName}`}
        logo={product.logo?.onDark}
        logoAlt={product.logo?.alt}
        badge={`${product.shortName} · Legal`}
        title={doc.title}
        description={doc.description}
      />
      <ProductSubNav slug={slug} current={page} />
      <LegalDocument page={doc} supportPath={`/products/${slug}/support`} />
    </PageLayout>
  );
}
