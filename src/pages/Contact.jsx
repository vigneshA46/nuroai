import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Mail, Phone, Linkedin, Instagram } from "lucide-react";
import PageLayout from "../components/layout/PageLayout";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import { products } from "../data/products";
import { verifiedContacts } from "../data/navigation";
import { submitContactInquiry } from "../lib/contactService";

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialProduct = searchParams.get("product") || "";
  const initialIntent = searchParams.get("intent") === "demo" ? "Product Demo" : "General Inquiry";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    inquiryType: initialIntent,
    product: initialProduct,
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await submitContactInquiry(formData);
      setResult(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit inquiry.");
    } finally {
      setSubmitting(false);
    }
  };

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
            <div className="rounded-bento border border-slate-200 bg-white p-7 sm:p-10 shadow-card">
              {result ? (
                <div className="py-8 text-center space-y-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h2 className="text-2xl font-semibold text-slate-950">
                    {result.status === "sent" ? "Request Submitted" : "Ready to Send Your Inquiry"}
                  </h2>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">{result.message}</p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    {result.mailtoUrl && (
                      <Button href={result.mailtoUrl} variant="primary">
                        Open Email Draft
                      </Button>
                    )}
                    <Button onClick={() => setResult(null)} variant="secondary">
                      Send Another Message
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {error && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-800">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Work Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="company" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Company Name
                      </label>
                      <input
                        id="company"
                        type="text"
                        autoComplete="organization"
                        placeholder="Your organization"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="inquiryType" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Inquiry Type
                      </label>
                      <select
                        id="inquiryType"
                        value={formData.inquiryType}
                        onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                      >
                        <option>Product Demo</option>
                        <option>Custom AI Automation Quote</option>
                        <option>Web / App / Software Inquiry</option>
                        <option>General Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="product" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Product / Solution of Interest
                    </label>
                    <select
                      id="product"
                      value={formData.product}
                      onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    >
                      <option value="">Select a product or general suite</option>
                      {products.map((p) => (
                        <option key={p.slug} value={p.shortName}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Project Goals or Questions *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      placeholder="Describe the workflows, chatbot goals, or software project you want to discuss..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    disabled={submitting}
                  >
                    {submitting ? "Submitting..." : "Submit Demo Request"}
                  </Button>
                </form>
              )}
            </div>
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
