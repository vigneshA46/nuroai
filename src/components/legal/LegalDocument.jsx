import { Link } from "react-router-dom";
import { Clock, Mail } from "lucide-react";
import { verifiedContacts } from "../../data/navigation";

/** The body of a legal page: a table of contents beside one readable white card. */
export default function LegalDocument({ page, supportPath }) {
  const ready = page.sections.length > 0;
  // While developing, list blanks like [City] that still need filling before launch.
  const blanks = import.meta.env.DEV
    ? [...new Set(JSON.stringify(page.sections).match(/\[[A-Z][^\][]{2,80}\]/g) || [])]
    : [];

  return (
    <section className="py-12 sm:py-16 bg-canvas">
      <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {ready && (
          <aside className="lg:col-span-3 print:hidden">
            <div className="lg:sticky lg:top-32 rounded-bento border border-slate-200 bg-white p-5 shadow-card">
              <h2 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-3">On this page</h2>
              <ol className="space-y-2 text-sm">
                {page.sections.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="flex gap-2 text-slate-600 hover:text-cobalt transition-colors">
                      <span className="text-slate-400 tabular-nums">{i + 1}.</span>
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        )}

        <div className={ready ? "lg:col-span-9" : "lg:col-span-8 lg:col-start-3"}>
          {blanks.length > 0 && (
            <div className="mb-5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-900">
              <strong>Draft (shown only in development).</strong> Fill these in{" "}
              <code>src/data/legal/config.js</code> before launch: {blanks.join(", ")}
            </div>
          )}
          <article className="rounded-bento border border-slate-200 bg-white p-7 sm:p-10 shadow-card">
            {page.updated && (
              <p className="flex items-center gap-2 text-xs text-slate-500 mb-6">
                <Clock className="h-3.5 w-3.5" />
                Last updated {page.updated}
              </p>
            )}

            {ready ? (
              <div className="space-y-9">
                {page.sections.map((s, i) => (
                  <section key={s.id} id={s.id} className="scroll-mt-32">
                    <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink">
                      <span className="text-cobalt tabular-nums">{i + 1}.</span> {s.heading}
                    </h2>
                    {s.paragraphs?.map((p) => (
                      <p key={p} className="mt-3 text-[15px] leading-relaxed text-slate-600">{p}</p>
                    ))}
                    {s.bullets?.length > 0 && (
                      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-slate-600">
                        {s.bullets.map((b) => <li key={b}>{b}</li>)}
                      </ul>
                    )}
                  </section>
                ))}
              </div>
            ) : (
              <div className="py-6 text-center space-y-3">
                <h2 className="font-display text-2xl font-semibold text-ink">This page is being finalised</h2>
                <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto">
                  We are completing the {page.title.toLowerCase()} and will publish it here before launch.
                  If you need it sooner, write to us and we will send it directly.
                </p>
                <a
                  href={`mailto:${verifiedContacts.primaryEmail}?subject=${encodeURIComponent(page.title)}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-cobalt hover:text-cobalt-700"
                >
                  <Mail className="h-4 w-4" />
                  {verifiedContacts.primaryEmail}
                </a>
              </div>
            )}
          </article>

          {supportPath && (
            <p className="mt-6 text-sm text-slate-600 text-center print:hidden">
              Questions about this page?{" "}
              <Link to={supportPath} className="font-medium text-cobalt hover:text-cobalt-700">
                Contact support
              </Link>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
