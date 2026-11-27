import {
  Activity,
  Bot,
  CheckCircle2,
  Code2,
  GitBranch,
  Layers,
  MessageSquare,
  Mic,
  TrendingUp,
  Webhook,
} from "lucide-react";

export default function ProductMockup({ variant = "overview", compact = false }) {
  if (variant === "chatbot") {
    return (
      <div className="bg-slate-50 p-4 sm:p-5 text-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-brand-600 text-white flex items-center justify-center">
              <Bot className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold">Agent Studio (Concept)</div>
              <div className="text-[11px] text-slate-500">Text + Voice + API Lookup</div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
            <Mic className="h-3 w-3" /> Voice Ready
          </span>
        </div>
        <div className="space-y-2.5 text-xs">
          <div className="rounded-xl bg-white border border-slate-200 p-3">
            <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">
              Visitor Inquiry
            </div>
            <p className="text-slate-700 font-medium">
              &ldquo;Can your automation tool sync leads with our REST API?&rdquo;
            </p>
          </div>
          <div className="rounded-xl bg-brand-600 text-white p-3">
            <div className="flex items-center justify-between text-[10px] font-mono text-brand-100 mb-1">
              <span>NuroAI Assistant Concept</span>
              <span>API Lookup: OK</span>
            </div>
            <p className="leading-relaxed text-white/95">
              Yes — external API triggers and custom routing can connect directly to your workflow pipeline. Would you like to book a technical walkthrough?
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "automation") {
    return (
      <div className="bg-slate-950 text-slate-100 p-4 sm:p-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <GitBranch className="h-4 w-4 text-cyanAccent" />
            Workflow Pipeline (Concept)
          </div>
          <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-400/20 px-2 py-0.5 rounded-full">
            Sample Flow
          </span>
        </div>
        <div className="space-y-2.5">
          {[
            { icon: Webhook, label: "01. Inbound Lead / API Webhook", status: "Trigger" },
            { icon: Bot, label: "02. AI Classification & Sales Routing", status: "Process" },
            { icon: CheckCircle2, label: "03. Automated Follow-up & AI Report", status: "Output" },
          ].map((step) => (
            <div
              key={step.label}
              className="flex items-center justify-between rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5"
            >
              <div className="flex items-center gap-2.5">
                <step.icon className="h-4 w-4 text-brand-glow shrink-0" />
                <span className="text-xs font-medium text-slate-200">{step.label}</span>
              </div>
              <span className="text-[10px] font-mono text-slate-400">{step.status}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "engineering") {
    return (
      <div className="bg-slate-50 p-4 sm:p-5 text-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-3">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <Code2 className="h-4 w-4 text-brand-600" />
            Architecture Stack (Verified Offering)
          </div>
          <span className="text-[10px] font-mono text-brand-700 bg-brand-50 px-2 py-0.5 rounded-full border border-brand-200">
            Web • App • Software
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2.5 text-center">
          {[
            { title: "Web Platforms", sub: "Conversion UI" },
            { title: "Mobile & Web Apps", sub: "Scalable UX" },
            { title: "Custom Software", sub: "AI + API Layer" },
          ].map((box) => (
            <div
              key={box.title}
              className="rounded-xl bg-white border border-slate-200 p-3 shadow-card"
            >
              <Layers className="h-4 w-4 text-brand-600 mx-auto mb-1.5" />
              <div className="text-[11px] font-semibold text-slate-900">{box.title}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">{box.sub}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 p-4 sm:p-5 text-slate-900">
      <div className="grid grid-cols-12 gap-3">
        {!compact && (
          <div className="hidden sm:flex sm:col-span-3 flex-col gap-1.5 rounded-xl bg-obsidian p-3 text-slate-300 text-[11px]">
            <div className="font-semibold text-white pb-2 mb-1 border-b border-white/10">
              NuroAI Suite
            </div>
            <div className="rounded-lg bg-brand-600/30 text-white px-2.5 py-1.5 font-medium">
              Overview
            </div>
            <div className="px-2.5 py-1.5 text-slate-400">Automation</div>
            <div className="px-2.5 py-1.5 text-slate-400">Chatbots</div>
            <div className="px-2.5 py-1.5 text-slate-400">AI Reports</div>
            <div className="px-2.5 py-1.5 text-slate-400">API Keys</div>
          </div>
        )}
        <div className={compact ? "col-span-12 space-y-3" : "col-span-12 sm:col-span-9 space-y-3"}>
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { label: "Active Workflows", value: "Sample 01", icon: Activity, color: "text-brand-600" },
              { label: "Chatbot Channels", value: "Web + Voice", icon: MessageSquare, color: "text-cyanAccent" },
              { label: "AI Reports", value: "Automated", icon: TrendingUp, color: "text-emerald-600" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-white border border-slate-200/90 p-2.5 shadow-card"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] text-slate-500 font-medium">{stat.label}</span>
                  <stat.icon className={`h-3.5 w-3.5 ${stat.color}`} />
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-900">{stat.value}</div>
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-white border border-slate-200/90 p-3 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-semibold text-slate-800">
                Sample Operational Activity Trend (Concept Graphic)
              </span>
              <span className="text-[10px] font-mono text-slate-400">Mockup UI</span>
            </div>
            <svg viewBox="0 0 360 76" className="w-full h-16 overflow-visible">
              <defs>
                <linearGradient id="nuroChartFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#6D28D9" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#6D28D9" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <path
                d="M0 62 C40 58, 70 40, 110 44 C150 48, 175 24, 215 28 C255 32, 290 14, 360 8 L360 76 L0 76 Z"
                fill="url(#nuroChartFill)"
              />
              <path
                d="M0 62 C40 58, 70 40, 110 44 C150 48, 175 24, 215 28 C255 32, 290 14, 360 8"
                fill="none"
                stroke="#6D28D9"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
