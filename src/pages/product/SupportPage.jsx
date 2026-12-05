import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Clock, Mail, MessageCircle, Phone } from "lucide-react";
import PageLayout from "../../components/layout/PageLayout";
import PageHero from "../../components/legal/PageHero";
import ProductSubNav from "../../components/legal/ProductSubNav";
import InquiryForm from "../../components/forms/InquiryForm";
import SectionHeading from "../../components/ui/SectionHeading";
import { verifiedContacts } from "../../data/navigation";
import { productSupport } from "../../data/legal";

const whatsappHref = (number) => `https://wa.me/${number.replace(/\D/g, "")}`;

export default function SupportPage({ product }) {
  const info = productSupport[product.slug];
  const [open, setOpen] = useState(0);
  const phone = verifiedContacts.phoneNumbers[0];

  const channels = [
    { icon: Mail, title: "Email", value: verifiedContacts.primaryEmail, href: `mailto:${verifiedContacts.primaryEmail}?subject=${encodeURIComponent(`${product.shortName} support`)}` },
    { icon: MessageCircle, title: "WhatsApp", value: phone.number, href: whatsappHref(phone.number) },
    { icon: Phone, title: "Phone", value: phone.number, href: phone.href },
  ];

  return (
    <PageLayout
      title={`${product.shortName} Support — NuroAI`}
      description={`Get help with ${product.shortName}: contact the NuroAI team, read common answers, or report an issue.`}
    >
      <PageHero
        backTo={`/products/${product.slug}`}
        backLabel={`Back to ${product.shortName}`}
        logo={product.logo?.onDark}
        logoAlt={product.logo?.alt}
        badge={`${product.shortName} · Support`}
        title="How can we"
        highlight="help?"
        description="Reach the team that builds and runs the platform. Institutes and their staff get a reply within one working day."
      />
      <ProductSubNav slug={product.slug} current="support" />

      <section className="py-14 sm:py-16 bg-canvas">
        <div className="container-page">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {channels.map(({ icon: Icon, title, value, href }) => (
              <a
                key={title}
                href={href}
                target={title === "WhatsApp" ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group rounded-bento border border-slate-200 bg-white p-6 shadow-card transition-all hover:shadow-cardHover hover:-translate-y-0.5"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-4 text-lg font-semibold text-ink">{title}</h2>
                <p className="mt-1 text-sm text-slate-600 break-all">{value}</p>
              </a>
            ))}
          </div>
          <p className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-sm text-slate-600">
            <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4 text-cobalt" />{info.hours}</span>
            <span>{info.responseTime}</span>
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-mutedBand">
        <div className="container-page max-w-3xl">
          <SectionHeading eyebrow="Common questions" lightPrefix="Quick" title="answers" highlight="first" />
          <div className="mt-10 space-y-3">
            {info.faqs.map((faq, idx) => {
              const isOpen = open === idx;
              return (
                <div key={faq.q} className="rounded-2xl border border-slate-200 bg-white shadow-card">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-medium text-ink"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="report" className="py-14 sm:py-16 bg-canvas scroll-mt-24">
        <div className="container-page max-w-3xl">
          <SectionHeading eyebrow="Still stuck?" lightPrefix="Report an" title="issue" highlight="or ask for help" />
          <div className="mt-10">
            <InquiryForm
              initialProduct={product.shortName}
              initialIntent="Support Request"
              inquiryTypes={["Support Request", "Bug Report", "Billing or Refund", "Feature Request"]}
              messageLabel="What happened? *"
              messagePlaceholder="Tell us your institute name, what you were doing, and what you saw. Screenshots can be sent by email or WhatsApp."
              submitLabel="Send to Support"
              successTitle="Request Received"
            />
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
