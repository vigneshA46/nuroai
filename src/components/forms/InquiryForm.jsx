import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import Button from "../ui/Button";
import { products } from "../../data/products";
import { submitContactInquiry } from "../../lib/contactService";

const inputClass =
  "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/20";
const labelClass = "block text-xs font-semibold text-slate-700 mb-1.5";

/**
 * The inquiry / demo form used on the Contact page and on each product's demo and support pages.
 *
 * variant "demo" adds phone and student-count fields and fixes the product.
 * inquiryTypes lets a page narrow the choice (for example support only).
 */
export default function InquiryForm({
  initialProduct = "",
  initialIntent = "General Inquiry",
  variant = "contact",
  inquiryTypes,
  messageLabel = "Project Goals or Questions *",
  messagePlaceholder = "Describe the workflows, chatbot goals, or software project you want to discuss...",
  submitLabel = "Submit Demo Request",
  successTitle,
}) {
  const demo = variant === "demo";
  const types = inquiryTypes || [
    "Product Demo",
    "Custom AI Automation Quote",
    "Web / App / Software Inquiry",
    "General Inquiry",
  ];
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    studentCount: "",
    inquiryType: initialIntent,
    product: initialProduct,
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const set = (key) => (e) => setFormData({ ...formData, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      setResult(await submitContactInquiry(formData));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit inquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-bento border border-slate-200 bg-white p-7 sm:p-10 shadow-card">
      {result ? (
        <div className="py-8 text-center space-y-4">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-semibold text-slate-950">
            {result.status === "sent"
              ? successTitle || "Request Submitted"
              : "Ready to Send Your Inquiry"}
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
              <label htmlFor="name" className={labelClass}>Full Name *</label>
              <input id="name" type="text" autoComplete="name" required placeholder="Your full name"
                value={formData.name} onChange={set("name")} className={inputClass} />
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>Work Email *</label>
              <input id="email" type="email" autoComplete="email" required placeholder="you@company.com"
                value={formData.email} onChange={set("email")} className={inputClass} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="company" className={labelClass}>
                {demo ? "Institute Name" : "Company Name"}
              </label>
              <input id="company" type="text" autoComplete="organization"
                placeholder={demo ? "Your institute or academy" : "Your organization"}
                value={formData.company} onChange={set("company")} className={inputClass} />
            </div>
            {demo ? (
              <div>
                <label htmlFor="phone" className={labelClass}>Phone / WhatsApp</label>
                <input id="phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210"
                  value={formData.phone} onChange={set("phone")} className={inputClass} />
              </div>
            ) : (
              <div>
                <label htmlFor="inquiryType" className={labelClass}>Inquiry Type</label>
                <select id="inquiryType" value={formData.inquiryType} onChange={set("inquiryType")}
                  className={`${inputClass} bg-white`}>
                  {types.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
            )}
          </div>

          {demo ? (
            <div>
              <label htmlFor="studentCount" className={labelClass}>Approximate number of students</label>
              <select id="studentCount" value={formData.studentCount} onChange={set("studentCount")}
                className={`${inputClass} bg-white`}>
                <option value="">Select a range</option>
                <option>Under 100</option>
                <option>100 – 500</option>
                <option>500 – 2,000</option>
                <option>2,000+</option>
              </select>
            </div>
          ) : (
            <div>
              <label htmlFor="product" className={labelClass}>Product / Solution of Interest</label>
              <select id="product" value={formData.product} onChange={set("product")}
                className={`${inputClass} bg-white`}>
                <option value="">Select a product or general suite</option>
                {products.map((p) => (
                  <option key={p.slug} value={p.shortName}>{p.name}</option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label htmlFor="message" className={labelClass}>{messageLabel}</label>
            <textarea id="message" rows={4} required placeholder={messagePlaceholder}
              value={formData.message} onChange={set("message")} className={inputClass} />
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full" disabled={submitting}>
            {submitting ? "Submitting..." : submitLabel}
          </Button>
        </form>
      )}
    </div>
  );
}
