import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Bot,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Coins,
  FileSpreadsheet,
  GitBranch,
  Layers,
  Lock,
  Mic,
  MonitorSmartphone,
  Palette,
  Play,
  ReceiptText,
  ShieldCheck,
  TrendingUp,
  Users,
  Wallet,
  Webhook,
} from "lucide-react";

export default function ProductMockup({ variant = "lms-student", compact = false }) {
  if (variant === "lms-student") {
    return (
      <div className="bg-[#F8FAFC] p-4 sm:p-5 text-slate-900">
        <div className="grid grid-cols-12 gap-3.5">
          {!compact && (
            <div className="hidden sm:flex sm:col-span-4 flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5 text-[11px]">
              <div>
                <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100">
                  <span className="text-base font-bold tracking-tight text-slate-950 font-serif">
                    nuro<span className="text-[#1D4E7B]">.</span>
                  </span>
                  <span className="rounded-md bg-[#EBF3FB] px-2 py-0.5 text-[10px] font-medium text-[#1D4E7B]">
                    Student Portal
                  </span>
                </div>
                <div className="space-y-1 text-slate-600">
                  {[
                    { label: "Home & Continue Learning", active: true },
                    { label: "Course Library", active: false },
                    { label: "My Classes & Attendance", active: false },
                    { label: "Wallet & Fees", active: false },
                    { label: "Certificates & Internships", active: false },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className={`rounded-lg px-2.5 py-1.5 font-medium ${
                        item.active
                          ? "bg-[#E8F1FA] text-[#1D4E7B] font-semibold"
                          : "text-slate-500"
                      }`}
                    >
                      {item.label}
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-3 mt-3 border-t border-slate-100 flex items-center gap-2 text-[10px] text-slate-500">
                <MonitorSmartphone className="h-3.5 w-3.5 text-[#1D4E7B]" />
                <span>White-labeled Tenant Workspace</span>
              </div>
            </div>
          )}

          <div className={compact ? "col-span-12 space-y-3" : "col-span-12 sm:col-span-8 space-y-3"}>
            {/* Continue Learning Card */}
            <div className="rounded-xl border border-slate-200/90 bg-[#EDF4FC] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#1D4E7B]">
                  Continue Learning
                </span>
                <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#1D4E7B] border border-[#1D4E7B]/15">
                  Module 01
                </span>
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-950 font-serif">
                Structured Curriculum &amp; Protected Video
              </div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-white overflow-hidden">
                <motion.div
                  initial={{ width: "22%" }}
                  animate={{ width: ["35%", "72%", "35%"] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="h-full rounded-full bg-[#1D4E7B]"
                />
              </div>
            </div>

            {/* Watermarked Video Player Card */}
            <div className="relative overflow-hidden rounded-xl bg-slate-950 text-white p-3.5 shadow-sm">
              <div className="flex items-center justify-between text-[10px] text-slate-300 mb-2">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Play className="h-3 w-3 text-cyan-300" /> Lesson Video Player
                </span>
                <span className="rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2 py-0.5 text-emerald-200 font-mono">
                  Anti-Piracy Watermark
                </span>
              </div>

              <div className="relative h-20 rounded-lg bg-gradient-to-br from-[#0f172a] via-[#13294b] to-[#090d1a] border border-white/10 flex items-center justify-center overflow-hidden">
                <motion.div
                  animate={{ x: [-28, 32, -28], y: [-8, 10, -8] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="rounded bg-white/10 backdrop-blur-sm px-2.5 py-1 text-[10px] font-mono text-white/75 border border-white/15"
                >
                  Learner Name · learner@domain
                </motion.div>
              </div>

              <div className="mt-2.5 flex items-center justify-between text-[10px]">
                <span className="text-slate-400">Mark as Complete &amp; Next Lesson</span>
                <span className="inline-flex items-center gap-1 text-emerald-300 font-medium">
                  <CheckCircle2 className="h-3 w-3" /> Tracked Progress
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "lms-admin") {
    return (
      <div className="bg-[#F8FAFC] p-4 sm:p-5 text-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-3.5">
          <div className="flex items-center gap-2.5">
            <span className="text-base font-bold tracking-tight text-slate-950 font-serif">
              nuro<span className="text-[#1D4E7B]">.</span>
            </span>
            <span className="rounded-full bg-[#E8F1FA] px-2.5 py-0.5 text-[10px] font-semibold text-[#1D4E7B]">
              16-Module Institute Admin
            </span>
          </div>
          <div className="flex items-center gap-1 text-[10px] font-medium text-slate-500">
            <span className="rounded bg-white border border-slate-200 px-1.5 py-0.5">7d</span>
            <span className="rounded bg-[#1D4E7B] text-white px-1.5 py-0.5">30d</span>
            <span className="rounded bg-white border border-slate-200 px-1.5 py-0.5">90d</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 mb-3">
          {[
            { label: "Multi-Tenant", value: "Institutions", sub: "Branches + Audit", icon: Users, tone: "text-[#1D4E7B]" },
            { label: "Fee & Revenue", value: "Ledger", sub: "Cash • UPI • Bank", icon: Wallet, tone: "text-emerald-600" },
            { label: "Pass & Attendance", value: "Live KPIs", sub: "75% Alert Rule", icon: ClipboardCheck, tone: "text-amber-600" },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl border border-slate-200/90 bg-white p-2.5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-slate-500 font-medium">{kpi.label}</span>
                <kpi.icon className={`h-3.5 w-3.5 ${kpi.tone}`} />
              </div>
              <div className="mt-1 text-xs font-bold text-slate-950">{kpi.value}</div>
              <div className="text-[9.5px] text-slate-400 mt-0.5">{kpi.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-12 gap-2.5">
          <div className="col-span-7 rounded-xl border border-slate-200/90 bg-white p-3">
            <div className="flex items-center justify-between text-[10px] font-semibold text-slate-700 mb-1.5">
              <span>Money Received Trend</span>
              <span className="text-emerald-600 font-mono">Live Analytics</span>
            </div>
            <svg viewBox="0 0 240 62" className="w-full h-14 overflow-visible">
              <defs>
                <linearGradient id="lmsAdminChart" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 54 C45 50, 75 44, 115 36 C155 28, 190 14, 240 6 L240 62 L0 62 Z"
                fill="url(#lmsAdminChart)"
              />
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, ease: "easeOut" }}
                d="M0 54 C45 50, 75 44, 115 36 C155 28, 190 14, 240 6"
                fill="none"
                stroke="#059669"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="col-span-5 rounded-xl border border-slate-200/90 bg-white p-3 flex flex-col justify-between">
            <div className="text-[10px] font-semibold text-slate-700">Role-Based Access</div>
            <div className="space-y-1 mt-1.5 text-[10px]">
              {["Platform Admin", "Owner & Director", "Tutors & Students"].map((role) => (
                <div
                  key={role}
                  className="flex items-center justify-between rounded bg-slate-50 px-2 py-1 border border-slate-100"
                >
                  <span className="text-slate-700 font-medium">{role}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "lms-assessments") {
    return (
      <div className="bg-[#F8FAFC] p-4 sm:p-5 text-slate-900 space-y-3">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
            <BookOpen className="h-4 w-4 text-[#1D4E7B]" />
            Question Bank, Tests &amp; Certificates
          </div>
          <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
            PASSED 100%
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-2">
            <div className="flex items-center justify-between text-[10px] text-slate-500">
              <span>Randomized Question Bank</span>
              <span className="font-mono text-[#1D4E7B]">Auto-Locked</span>
            </div>
            <div className="space-y-1.5 text-[11px]">
              <div className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5">
                <span className="font-medium text-slate-700">Timed Assessment &amp; Review</span>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              </div>
              <div className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5">
                <span className="font-medium text-slate-700">Graded Text &amp; Link Tasks</span>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-900">
                <Award className="h-4 w-4 text-[#1D4E7B]" />
                Certificate Verify Link
              </span>
              <motion.span
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="rounded bg-[#E8F1FA] px-2 py-0.5 text-[9.5px] font-mono text-[#1D4E7B]"
              >
                Verified ID
              </motion.span>
            </div>
            <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500">
              <span className="inline-flex items-center gap-1">
                <CalendarDays className="h-3.5 w-3.5 text-amber-600" /> Attendance &ge; 75%
              </span>
              <span className="font-medium text-slate-700">Internships Board</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "lms-finance-security") {
    return (
      <div className="bg-slate-950 text-white p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <ShieldCheck className="h-4 w-4 text-cyanAccent" />
            Fee Ledger, Coin Wallet &amp; Anti-Piracy Lock
          </div>
          <span className="rounded-full bg-emerald-500/15 border border-emerald-400/25 px-2 py-0.5 text-[10px] font-mono text-emerald-300">
            2FA Policy
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono text-cyan-300">
              <span className="inline-flex items-center gap-1">
                <Coins className="h-3.5 w-3.5" /> Wallet &amp; Fees
              </span>
              <span>Receipts R-0001+</span>
            </div>
            <p className="text-[11px] text-slate-200 leading-relaxed">
              Installment schedules, overdue dues alerts, promo discounts, friend referrals, and self-service coin refunds (&lt;20% in 30d).
            </p>
          </div>

          <div className="rounded-xl border border-cobalt/40 bg-cobalt/15 p-3 space-y-2 relative overflow-hidden">
            <motion.div
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute top-0 left-0 h-[1.5px] w-1/2 bg-gradient-to-r from-transparent via-cyan-300 to-transparent"
            />
            <div className="flex items-center justify-between text-[10px] font-mono text-amber-200">
              <span className="inline-flex items-center gap-1">
                <Lock className="h-3.5 w-3.5" /> Stream Limit
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                Active Rule
              </span>
            </div>
            <p className="text-[11px] text-slate-100 leading-relaxed">
              Simultaneous video cap per student stops account sharing, paired with device session sign-out and immutable audit logs.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "erp-client") {
    return (
      <div className="bg-[#0B0F17] p-4 sm:p-5 text-[#F2F4F7] border border-[#232B3B]">
        <div className="flex items-center justify-between border-b border-[#232B3B] pb-3 mb-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#5E80E3] text-[#0B0F17] font-bold text-xs">
              M
            </span>
            <div className="leading-tight">
              <div className="text-xs font-semibold text-white">NuroOne</div>
              <div className="text-[10px] text-slate-400">for growing businesses · GSTIN Verified</div>
            </div>
          </div>
          <span className="rounded-full bg-[#5E80E3]/15 border border-[#5E80E3]/35 px-2.5 py-0.5 text-[10px] font-mono text-[#93AFF9]">
            Live Client App
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 mb-3">
          {[
            { label: "Open Pipeline", val: "₹1.1Cr", sub: "Deals Forecast ₹49L", tone: "text-[#93AFF9]" },
            { label: "Won Deals", val: "₹10L", sub: "Last 30 Days", tone: "text-emerald-400" },
            { label: "GST & Invoices", val: "Ready", sub: "GSTR-1 • E-Invoice", tone: "text-amber-300" },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl border border-[#232B3B] bg-white/[0.03] p-2.5"
            >
              <div className="text-[10px] text-slate-400">{kpi.label}</div>
              <div className={`mt-1 text-xs sm:text-sm font-bold ${kpi.tone}`}>{kpi.val}</div>
              <div className="text-[9.5px] text-slate-500 mt-0.5">{kpi.sub}</div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-[#232B3B] bg-white/[0.02] p-3 space-y-2">
          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span>Pipeline by Stage</span>
            <span className="text-emerald-400 font-mono">Leads to Cash</span>
          </div>
          {[
            { label: "Proposal Sent", val: "82%", color: "bg-[#5E80E3]" },
            { label: "Converted", val: "64%", color: "bg-emerald-500" },
          ].map((bar, idx) => (
            <div key={bar.label} className="space-y-1">
              <div className="flex justify-between text-[10px] text-slate-300">
                <span>{bar.label}</span>
                <span>{bar.val}</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: "15%" }}
                  animate={{ width: bar.val }}
                  transition={{ duration: 1.1, delay: idx * 0.15, ease: "easeOut" }}
                  className={`h-full rounded-full ${bar.color}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "erp-crm-billing") {
    return (
      <div className="bg-[#0B0F17] p-4 sm:p-5 text-[#F2F4F7] border border-[#232B3B] space-y-3">
        <div className="flex items-center justify-between border-b border-[#232B3B] pb-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <ReceiptText className="h-4 w-4 text-[#5E80E3]" />
            CRM Kanban, Quotes &amp; GST Invoices
          </div>
          <span className="rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 text-[10px] font-mono text-emerald-300">
            WhatsApp Share
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-[10px]">
          {[
            { stage: "Proposal (40%)", amt: "₹1.1Cr", dot: "bg-[#5E80E3]" },
            { stage: "Negotiation (70%)", amt: "₹10L", dot: "bg-amber-400" },
            { stage: "Won (100%)", amt: "Invoiced", dot: "bg-emerald-400" },
          ].map((col, idx) => (
            <motion.div
              key={col.stage}
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 3, delay: idx * 0.4, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-xl border border-[#232B3B] bg-white/[0.03] p-2.5 space-y-1.5"
            >
              <div className="flex items-center gap-1.5 text-slate-300 font-medium">
                <span className={`h-1.5 w-1.5 rounded-full ${col.dot}`} />
                <span className="truncate">{col.stage}</span>
              </div>
              <div className="text-xs font-bold text-white">{col.amt}</div>
            </motion.div>
          ))}
        </div>

        <div className="rounded-xl border border-[#232B3B] bg-white/[0.03] px-3 py-2 flex items-center justify-between text-[10px] text-slate-300">
          <span>Gapless GSTIN Invoice Series + IRN E-Invoice</span>
          <span className="font-mono text-[#93AFF9]">CGST • SGST • IGST</span>
        </div>
      </div>
    );
  }

  if (variant === "erp-accounting-gst") {
    return (
      <div className="bg-[#0B0F17] p-4 sm:p-5 text-[#F2F4F7] border border-[#232B3B] space-y-3">
        <div className="flex items-center justify-between border-b border-[#232B3B] pb-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <FileSpreadsheet className="h-4 w-4 text-emerald-400" />
            Books, GSTR-2B Match, TDS &amp; HR Suite
          </div>
          <span className="rounded-full bg-amber-500/15 border border-amber-400/30 px-2 py-0.5 text-[10px] font-mono text-amber-200">
            Books Lock
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 text-[11px]">
          {[
            { title: "Auto-Posted Ledger", sub: "P&L, Balance Sheet, Trial Balance" },
            { title: "GSTR-2B & ITC Guard", sub: "180-Day & MSME 45-Day Watch" },
            { title: "Bank & Fixed Assets", sub: "Statement Import & Depreciation" },
            { title: "People & HR Operations", sub: "Shifts, Attendance Lock & Leaves" },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[#232B3B] bg-white/[0.03] p-2.5"
            >
              <div className="font-semibold text-white">{item.title}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{item.sub}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "erp-admin") {
    return (
      <div className="bg-[#0D0F16] p-4 sm:p-5 text-[#F2F4F7] border border-white/10 space-y-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <ShieldCheck className="h-4 w-4 text-[#8B9CFF]" />
            NuroOne Admin <span className="text-[10px] font-mono text-slate-400">control room</span>
          </div>
          <span className="rounded-full bg-[#5E80E3]/20 border border-[#5E80E3]/40 px-2.5 py-0.5 text-[10px] font-mono text-[#93AFF9]">
            156 RBAC Rights
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-[10px]">
          {[
            { label: "Multi-Tenant", val: "Companies + GSTIN" },
            { label: "Plans & Quota", val: "Starter • Scale" },
            { label: "Audit Log", val: "Append-Only" },
          ].map((card) => (
            <div
              key={card.label}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5"
            >
              <div className="text-slate-400">{card.label}</div>
              <div className="font-semibold text-white mt-0.5">{card.val}</div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5 flex items-center justify-between gap-2 text-[10px]">
          <span className="inline-flex items-center gap-1.5 text-slate-200 font-medium">
            <Palette className="h-3.5 w-3.5 text-[#8B9CFF]" />
            Customer Appearance Customizer
          </span>
          <div className="flex items-center gap-1">
            {["bg-[#1f4fd8]", "bg-emerald-500", "bg-teal-500", "bg-violet-500", "bg-orange-500"].map(
              (c, i) => (
                <motion.span
                  key={c}
                  animate={{ scale: [1, 1.25, 1] }}
                  transition={{ duration: 2, delay: i * 0.25, repeat: Infinity }}
                  className={`h-2.5 w-2.5 rounded-full ${c}`}
                />
              )
            )}
          </div>
        </div>
      </div>
    );
  }

  if (variant === "engineering") {
    return (
      <div className="bg-slate-50 p-4 sm:p-5 text-slate-900 space-y-3">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <Code2 className="h-4 w-4 text-cobalt" />
            Custom Web, Mobile &amp; AI Engineering
          </div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-cobalt bg-cobalt-50 px-2.5 py-0.5 rounded-full border border-cobalt/20">
            <span className="h-1.5 w-1.5 rounded-full bg-cobalt animate-pulse" />
            Web • App • AI Stack
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 text-center">
          {[
            { title: "Web Platforms", sub: "Conversion UI", icon: Layers },
            { title: "AI & Chatbots", sub: "Voice + APIs", icon: TrendingUp },
            { title: "Custom Software", sub: "Scalable Logic", icon: FileSpreadsheet },
          ].map((box, idx) => (
            <motion.div
              key={box.title}
              animate={{ y: [0, -3.5, 0] }}
              transition={{ duration: 3.2, delay: idx * 0.45, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-xl bg-white border border-slate-200 p-3 shadow-card"
            >
              <box.icon className="h-4 w-4 text-cobalt mx-auto mb-1.5" />
              <div className="text-[11px] font-semibold text-slate-900">{box.title}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">{box.sub}</div>
            </motion.div>
          ))}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 flex items-center justify-between gap-2 text-[10px] font-mono text-slate-500">
          <span>Frontend + Mobile</span>
          <div className="relative flex-1 h-0.5 rounded-full bg-slate-100 overflow-hidden">
            <motion.div
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
              className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-cobalt to-cyanAccent"
            />
          </div>
          <span className="text-cobalt font-semibold">AI + REST APIs</span>
        </div>
      </div>
    );
  }

  if (variant === "chatbot") {
    return (
      <div className="bg-slate-50 p-4 sm:p-5 text-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-brand-600 text-white flex items-center justify-center">
              <Bot className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold">Tailored Business Assistant</div>
              <div className="text-[11px] text-slate-500">Text + Voice + External API Lookup</div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
            <Mic className="h-3 w-3" /> Voice Ready
          </span>
        </div>
        <div className="space-y-2.5 text-xs">
          <div className="rounded-xl bg-white border border-slate-200 p-3">
            <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">
              Customer Query
            </div>
            <p className="text-slate-700 font-medium">
              &ldquo;Can your automation tool sync leads with our REST API?&rdquo;
            </p>
          </div>
          <div className="rounded-xl bg-cobalt text-white p-3">
            <div className="flex items-center justify-between text-[10px] font-mono text-cobalt-100 mb-1">
              <span>NuroAI Assistant</span>
              <span>API Lookup: Active</span>
            </div>
            <p className="leading-relaxed text-white/95">
              Yes — external API triggers and custom routing connect directly to your business workflow. Would you like to schedule a walkthrough?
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
            Sales &amp; Workflow Automation
          </div>
          <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-400/20 px-2 py-0.5 rounded-full">
            Live Flow
          </span>
        </div>
        <div className="space-y-2.5">
          {[
            { icon: Webhook, label: "01. Inbound Lead / API Webhook", status: "Trigger" },
            { icon: Bot, label: "02. Smart Routing & Follow-Up", status: "Process" },
            { icon: CheckCircle2, label: "03. Automated AI Report Update", status: "Output" },
          ].map((step) => (
            <div
              key={step.label}
              className="flex items-center justify-between rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5"
            >
              <div className="flex items-center gap-2.5">
                <step.icon className="h-4 w-4 text-cyan-300 shrink-0" />
                <span className="text-xs font-medium text-slate-200">{step.label}</span>
              </div>
              <span className="text-[10px] font-mono text-slate-400">{step.status}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8FAFC] p-4 sm:p-5 text-slate-900">
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="text-xs font-semibold text-slate-900">ClassBase Platform</div>
        <p className="text-xs text-slate-500 mt-1">
          Student Portal &amp; 16-Module Institute Admin Console
        </p>
      </div>
    </div>
  );
}
