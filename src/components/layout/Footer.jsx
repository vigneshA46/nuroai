import { Link } from "react-router-dom";
import { Mail, Phone, Linkedin, Instagram } from "lucide-react";
import logoImg from "../../assets/bgnura.png";
import { footerColumns, verifiedContacts } from "../../data/navigation";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#03040b] text-slate-300 border-t border-white/10">
      {/* Edmingle-inspired drifting morphing color blobs behind fluted glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-cobalt/35 blur-[85px] animate-blob-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-1/5 h-80 w-80 rounded-full bg-brand-600/30 blur-[95px] animate-blob-drift-slow"
      />
      <div aria-hidden="true" className="fluted-glass-dark pointer-events-none absolute inset-0 opacity-65" />

      <div className="container-page relative z-10 pt-14 sm:pt-16 lg:pt-20 pb-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="rounded-xl bg-white p-1">
                <img src={logoImg} alt="NuroAI" className="h-8 w-8 object-contain" />
              </div>
              <div>
                <span className="block text-lg font-bold text-white">NuroAI</span>
                <span className="block font-brandSub text-[10px] font-medium uppercase tracking-[0.16em] text-slate-200">
                  AI &amp; Automation Solutions
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              AI workflow automation, conversational agents, automated AI reporting, and custom web, app &amp; software engineering.
            </p>
            <div className="space-y-2 pt-1 text-sm">
              <a
                href={`mailto:${verifiedContacts.primaryEmail}`}
                className="inline-flex items-center gap-2 text-slate-200 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 text-cyan-300" />
                {verifiedContacts.primaryEmail}
              </a>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                {verifiedContacts.phoneNumbers.map((phone) => (
                  <a
                    key={phone.number}
                    href={phone.href}
                    className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors whitespace-nowrap"
                  >
                    <Phone className="h-3.5 w-3.5 text-cyan-300 shrink-0" />
                    {phone.number}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={verifiedContacts.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NuroAI LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 hover:bg-white/15 hover:text-white transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={verifiedContacts.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NuroAI Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 hover:bg-white/15 hover:text-white transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.path}
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} NuroAI. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/products/classbase/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/products/classbase/refund-policy" className="hover:text-white transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>

        {/* Edmingle-inspired oversized architectural bottom wordmark */}
        <div
          aria-hidden="true"
          className="mt-8 select-none overflow-hidden text-center font-display text-[4.5rem] sm:text-[8rem] lg:text-[11rem] font-bold leading-none tracking-tighter text-white/[0.04]"
        >
          NuroAI
        </div>
      </div>
    </footer>
  );
}
