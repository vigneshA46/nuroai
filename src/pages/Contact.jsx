import { useSearchParams } from "react-router-dom";
import { Mail, Phone, Linkedin, Instagram } from "lucide-react";
import PageLayout from "../components/layout/PageLayout";
import Badge from "../components/ui/Badge";
import { verifiedContacts } from "../data/navigation";
import InquiryForm from "../components/forms/InquiryForm";

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialProduct = searchParams.get("product") || "";
  const initialIntent = searchParams.get("intent") === "demo" ? "Product Demo" : "General Inquiry";

  return (
    <PageLayout
      title="Contact & Request a Demo — NuroAI"
      description="Request a product walkthrough or custom AI automation quote from NuroAI."
    >
      <section className="hero-ambient-mesh text-white pt-28 sm:pt-32 pb-14 lg:pb-20">
        <div className="container-page max-w-3xl mx-auto text-center">
          <Badge tone="darkBrand" className="mb-4">
            Contact &amp; Demo Requests
          </Badge>
          <h1 className="display-h1 text-white">
            Request a <span className="text-brand-glow">Personalized Demo</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            Select a NuroAI module or tell us about your custom automation and software goals.
          </p>
        </div>
      </section>

      <section className="py-16 bg-canvas">
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <InquiryForm initialProduct={initialProduct} initialIntent={initialIntent} />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-bento border border-slate-200 bg-white p-7 shadow-card space-y-5">
              <h2 className="text-xl font-semibold text-slate-950">Direct Contact Channels</h2>
              <div className="space-y-4 text-sm">
                <a
                  href={`mailto:${verifiedContacts.primaryEmail}`}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 p-3.5 hover:border-brand-300 transition-colors"
                >
                  <Mail className="h-5 w-5 text-brand-600 shrink-0" />
                  <div>
                    <div className="font-semibold text-slate-900">Email NuroAI</div>
                    <div className="text-slate-600">{verifiedContacts.primaryEmail}</div>
                  </div>
                </a>
                <div className="flex items-start gap-3 rounded-xl border border-slate-200 p-3.5 hover:border-brand-300 transition-colors">
                  <Phone className="h-5 w-5 text-brand-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-slate-900">Mobile</div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-600">
                      {verifiedContacts.phoneNumbers.map((phone) => (
                        <a
                          key={phone.number}
                          href={phone.href}
                          className="hover:text-brand-600 transition-colors whitespace-nowrap"
                        >
                          {phone.number}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
                <a
                  href={verifiedContacts.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-slate-200 p-3.5 hover:border-brand-300 transition-colors"
                >
                  <Linkedin className="h-5 w-5 text-brand-600 shrink-0" />
                  <div>
                    <div className="font-semibold text-slate-900">LinkedIn</div>
                    <div className="text-slate-600">linkedin.com/company/nuro-ai</div>
                  </div>
                </a>
                <a
                  href={verifiedContacts.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-slate-200 p-3.5 hover:border-brand-300 transition-colors"
                >
                  <Instagram className="h-5 w-5 text-brand-600 shrink-0" />
                  <div>
                    <div className="font-semibold text-slate-900">Instagram</div>
                    <div className="text-slate-600">@nuro__ai</div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
