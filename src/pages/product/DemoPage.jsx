import { CheckCircle2 } from "lucide-react";
import PageLayout from "../../components/layout/PageLayout";
import PageHero from "../../components/legal/PageHero";
import ProductSubNav from "../../components/legal/ProductSubNav";
import InquiryForm from "../../components/forms/InquiryForm";

export default function DemoPage({ product }) {
  const points = [
    "A guided tour on a fully loaded demo institute: branches, batches, timetable, fees and results",
    "See both sides: the institute admin panel and the student portal",
    "Talk through your own setup: branches, fee plans, courses and how you run classes today",
    "No commitment. We reply within one working day to fix a time",
  ];

  return (
    <PageLayout
      title={`Request a ${product.shortName} Demo — NuroAI`}
      description={`See ${product.shortName} running on a real institute. Request a personalised walkthrough from the NuroAI team.`}
    >
      <PageHero
        backTo={`/products/${product.slug}`}
        backLabel={`Back to ${product.shortName}`}
        logo={product.logo?.onDark}
        logoAlt={product.logo?.alt}
        badge={`${product.shortName} · Demo`}
        title="See it running on"
        highlight="your kind of institute"
        description={product.tagline}
      />
      <ProductSubNav slug={product.slug} current="demo" />

      <section className="py-14 sm:py-16 bg-canvas">
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="display-h2 text-ink">
              <span className="font-extralight">What the </span>
              <span className="font-semibold text-cobalt">demo covers</span>
            </h2>
            <ul className="space-y-4">
              {points.map((p) => (
                <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-slate-600">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="rounded-bento border border-slate-200 bg-white p-5 shadow-card grid grid-cols-3 gap-3 text-center">
              {[["16", "admin modules"], ["2", "apps: admin + student"], ["Multi", "branch ready"]].map(([n, l]) => (
                <div key={l}>
                  <div className="font-display text-2xl font-semibold text-cobalt">{n}</div>
                  <div className="mt-1 text-xs text-slate-500">{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7">
            <InquiryForm
              variant="demo"
              initialProduct={product.shortName}
              initialIntent="Product Demo"
              messageLabel="Anything we should know? *"
              messagePlaceholder="For example: how many branches you have, how you take fees today, or what you want to fix."
              submitLabel="Request My Demo"
              successTitle="Demo Request Submitted"
            />
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
