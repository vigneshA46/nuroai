import { Blocks, CheckCircle2 } from "lucide-react";
import { techIntegrations } from "../../data/siteContent";
import SectionHeading from "../ui/SectionHeading";

export default function TechIntegrationsSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-24 dark-mesh-subtle text-white">
      <div className="container-page">
        <SectionHeading
          dark
          eyebrow="Technology & Integrations"
          title="API-Connected Architecture"
          highlight="Ready to Extend"
          description="Displays verified NuroAI technical capabilities alongside clearly marked integration slots—no unverified partner or certification claims."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-bento border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              Verified Capabilities
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {techIntegrations.verifiedCapabilities.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-white/10 bg-obsidianCard p-4"
                >
                  <div className="text-sm font-semibold text-white">{item.name}</div>
                  <div className="text-xs text-slate-400 mt-1">{item.category}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-bento border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Blocks className="h-5 w-5 text-amber-300" />
              Integration Slots (Confirm Supported Connectors)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {techIntegrations.integrationPlaceholders.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-dashed border-white/20 bg-white/[0.02] p-4"
                >
                  <div className="text-sm font-semibold text-slate-200">{item.name}</div>
                  <div className="text-xs text-amber-200/80 mt-1">{item.status}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
