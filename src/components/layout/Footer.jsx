import { Link } from "react-router-dom";
import { Mail, Linkedin, Instagram } from "lucide-react";
import logoImg from "../../assets/bgnura.png";
import { footerColumns, verifiedContacts } from "../../data/navigation";

export default function Footer() {
  return (
    <footer className="bg-obsidian text-slate-300 border-t border-white/10">
      <div className="container-page py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="rounded-xl bg-white p-1.5">
                <img src={logoImg} alt="NuroAI" className="h-7 w-7 object-contain" />
              </div>
              <div>
                <span className="block text-lg font-bold text-white">NuroAI</span>
                <span className="block text-xs text-slate-400">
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
                <Mail className="h-4 w-4 text-brand-glow" />
                {verifiedContacts.primaryEmail}
              </a>
              <p className="text-[11px] text-slate-500">
                {verifiedContacts.secondaryEmailNote}
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={verifiedContacts.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NuroAI LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={verifiedContacts.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NuroAI Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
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
            <Link to="/resources#legal" className="hover:text-white transition-colors">
              Privacy Policy (Planned)
            </Link>
            <Link to="/resources#legal" className="hover:text-white transition-colors">
              Terms of Service (Planned)
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
