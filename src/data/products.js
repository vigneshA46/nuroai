export const productCategories = [
  "All",
  "LMS Platform",
  "ERP Platform",
  "Custom Engineering",
];

export const products = [
  {
    slug: "classbase",
    logo: {
      onDark: "/brand/classbase/classbase-logo-horizontal-for-dark-bg.svg",
      onLight: "/brand/classbase/classbase-logo-horizontal-for-light-bg.svg",
      symbolOnDark: "/brand/classbase/classbase-symbol-for-dark-bg.svg",
      symbolOnLight: "/brand/classbase/classbase-symbol-for-light-bg.svg",
      alt: "ClassBase",
    },
    name: "ClassBase — Learning & Institute Operations Platform",
    shortName: "ClassBase",
    category: "LMS Platform",
    statusLabel: "Live Flagship Product",
    liveLinks: [
      { label: "Student Portal", url: "https://nurorilms.nuroai.in/" },
      { label: "Admin Portal", url: "https://nuroailmsadmin.nuroai.in/" },
    ],
    tagline:
      "Multi-tenant SaaS LMS unifying a calm white-labeled learner portal and a 16-module institute operations console.",
    shortDescription:
      "Built and running live across ClassBase and ClassBase Admin. Deliver protected video courses, randomized question-bank tests, batch timetables, fee installments, coin wallet refunds, verifiable certificates, internships, and 2FA security from one unified platform.",
    mockupVariant: "lms-student",
    keyCapabilities: [
      "White-Labeled Student Portal & 16-Module Admin Console",
      "Dynamic Video Watermarking & Concurrent Stream Limits",
      "Randomized Question Bank, Tests & Graded Assignments",
      "Batches, Fee Installments, Coin Wallet & Verify-Link Certificates",
    ],
    introduction:
      "ClassBase is NuroAI's production Learning Management & Institute Operations platform serving multi-tenant educational organizations and corporate training teams. Platform Admins manage multiple institutions and branches with immutable cross-tenant audit trails, while each institute operates its own white-labeled student portal and 16-module admin suite covering courses, cohorts, assessments, attendance, fees, certificates, and internships.",
    problemsSolved: [
      {
        title: "Fragmented Classes, Batches & Spreadsheets",
        description:
          "Unifies batch enrollments, recurring weekly timetables, course progression, tutor-recorded attendance, and public course catalogs under one institution dashboard.",
      },
      {
        title: "Video Piracy & Account Sharing",
        description:
          "Overlays each learner's name and email dynamically onto the video player, caps simultaneous active video streams per student, and tracks signed-in devices with remote sign-out.",
      },
      {
        title: "Manual Fee Follow-Ups & Certificate Verification",
        description:
          "Tracks installment schedules, overdue dues, Cash/UPI/Bank/Card receipts, coin wallet refunds, promo discounts, and completion-gated certificates with public verification links.",
      },
    ],
    features: [
      {
        title: "Multi-Tenant Institutions, Branches & RBAC",
        description:
          "Super Admins manage multiple institutions and branches with role-scoped permissions across Owners, Directors, Tutors, and Students plus immutable audit logs.",
      },
      {
        title: "Course Builder & Protected Video Player",
        description:
          "Organize courses into ordered modules and lessons with free-preview toggles, dynamic learner watermarks on video playback, and simultaneous stream limits.",
      },
      {
        title: "Question Bank, Timed Tests & Assignments",
        description:
          "Maintain a reusable topic-grouped question bank that draws randomized sets per learner, enforces pass marks, timers, and attempt limits, and supports graded submissions.",
      },
      {
        title: "Batches, Timetable & Smart Attendance",
        description:
          "Schedule single or repeating weekly classes synced to student calendars, mark Present/Late/Absent/Excused per session, flag learners below configurable attendance % thresholds, and export CSV reports.",
      },
      {
        title: "Fees, Receipts, Coin Wallet & Referrals",
        description:
          "Configure batch fee plans with overdue tracking, log numbered receipts (Cash, UPI, Bank, Card), run promo codes, manage student coin wallets with self-service refund rules, and track friend referrals.",
      },
      {
        title: "Public-Verify Certificates, Internships & 2FA",
        description:
          "Issue completion-gated certificates with public check links, publish institute internship openings with application tracking, configure automated email alerts, and enforce staff two-step sign-in (2FA).",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Launch Multi-Tenant Institute",
        detail:
          "Create an institution and branches, customize portal branding, import or invite Owners, Directors, Tutors, and Students (including CSV bulk import), and set 2FA & concurrency policies.",
      },
      {
        step: "02",
        title: "Structure Courses, Batches & Assessments",
        detail:
          "Build modular lessons with watermarked video, question-bank tests, assignments, weekly batch timetables, and installment fee plans.",
      },
      {
        step: "03",
        title: "Track Outcomes, Payments & Verify Certificates",
        detail:
          "Monitor 7/30/90-day institute revenue, enrollments, attendance thresholds, test pass rates, coin wallet balances, and verifiable certificate issuance in real time.",
      },
    ],
    galleryItems: [
      {
        title: "ClassBase — Student Dashboard & Protected Player",
        caption:
          "Calm editorial learner interface featuring Continue Learning progress cards, Course Library, watermarked HTML5 video player, and device security.",
        variant: "lms-student",
      },
      {
        title: "ClassBase Admin — Multi-Tenant Institute Control Panel",
        caption:
          "16-module operations hub covering Students, Enrolments, Revenue & Enrolment charts, Overdue Fees, Attendance, and Recent Activity.",
        variant: "lms-admin",
      },
      {
        title: "Question Bank, Attendance & Verifiable Certificates",
        caption:
          "Randomized assessments with answer review, tutor attendance tracking against configurable thresholds, and public certificate verification.",
        variant: "lms-assessments",
      },
      {
        title: "Installment Fees, Coin Wallet & Stream Security",
        caption:
          "Numbered payment receipts, self-service coin wallet refunds, promo codes, referral rewards, 2FA policy controls, and simultaneous video caps.",
        variant: "lms-finance-security",
      },
    ],
    integrations: [
      "CSV Bulk Student Import & Attendance / Payment Exports",
      "Automated Email Alerts & Announcements",
      "Staff Two-Factor Authentication (2FA) & Session Device Control",
      "Isolated Tenant Branding & Public Course Catalog Toggles",
    ],
    useCases: [
      "Software training institutes and coding bootcamps managing multi-batch cohorts",
      "Skill academies tracking installment fees, attendance compliance, and internships",
      "Multi-branch educational organizations needing centralized Platform Admin oversight",
    ],
    benefits: [
      "Replaces scattered video hosts, spreadsheets, quiz forms, and fee ledgers in one platform",
      "Protects paid curriculum with learner watermarks, device controls, and stream limits",
      "Delivers complete auditability with immutable action logs and verifiable certificates",
    ],
    faqs: [
      {
        q: "Does ClassBase include separate portals for students and admins?",
        a: "Yes. Learners access a dedicated calm Student Portal (ClassBase) for courses, classes, tests, fees, wallets, certificates, and internships, while staff use ClassBase Admin with role-based permissions.",
      },
      {
        q: "How does ClassBase protect video courses from account sharing?",
        a: "The lesson video player stamps the signed-in learner's name and email dynamically over the stream, lets admins limit simultaneous videos watched per student (e.g., max 2), and shows active signed-in devices with remote sign-out.",
      },
      {
        q: "Can an institution manage batches, installments, and certificates inside the platform?",
        a: "Yes. Batches link students, courses, timetables, and fee plans together. Receipts track Cash, UPI, Bank, and Card payments alongside coin wallets, promo codes, attendance thresholds, and public-verify certificates.",
      },
    ],
  },
  {
    slug: "nuroone",
    logo: {
      onDark: "/brand/nuroone/nuroone-logo-horizontal-for-dark-bg.svg",
      onLight: "/brand/nuroone/nuroone-logo-horizontal-for-light-bg.svg",
      symbolOnDark: "/brand/nuroone/nuroone-symbol-for-dark-bg.svg",
      symbolOnLight: "/brand/nuroone/nuroone-symbol-for-light-bg.svg",
      alt: "NuroOne",
    },
    name: "NuroOne — CRM, GST Billing, Accounting & HR Platform",
    shortName: "NuroOne",
    category: "ERP Platform",
    statusLabel: "Live Flagship Product",
    liveLinks: [
      { label: "ERP Client App", url: "https://erp.nuroai.in/" },
    ],
    tagline:
      "Multi-tenant SaaS ERP engineered for Indian businesses—unifying CRM, GST-compliant billing, automated accounting books, HR operations, and an operator control room.",
    shortDescription:
      "Production ERP running live across NuroOne and NuroOne Admin. Streamline leads-to-cash Kanban pipelines, GST invoices & GSTR-1/2B/3B compliance, automated ledgers & TDS, HR attendance & leaves, and 156-right multi-tenant administration.",
    mockupVariant: "erp-client",
    keyCapabilities: [
      "CRM Leads Kanban, Weighted Forecasts & WhatsApp Follow-Ups",
      "GST Invoices, E-Invoice IRN, E-Way Bills & GSTR-1 / 2B / 3B",
      "Auto-Posted Accounting Books, Bank Sync, TDS & 21+ Reports",
      "156-Right Multi-Tenant ERP Control Room & Live Theme Customizer",
    ],
    introduction:
      "NuroOne is built to help growing Indian businesses run their entire operation from one calm workspace. It connects CRM pipeline tracking, quotes and sales orders, gapless GST-compliant billing, vendor purchase & ITC protection, automated double-entry accounting, employee HR workflows, and a multi-tenant staff control room with live theme customization.",
    problemsSolved: [
      {
        title: "Disconnected CRM, Quotes, Billing & Books",
        description:
          "Eliminates manual re-entry by moving deals from Kanban stages through quotes, sales orders, GST invoices, and auto-posted accounting ledgers seamlessly.",
      },
      {
        title: "GST Compliance, ITC Risk & MSME Overdue Tracking",
        description:
          "Automates GSTR-2B JSON matching, watches 180-day ITC payment and 45-day MSME vendor deadlines, tracks TDS deposits, and supports IRN e-invoicing and e-way bills.",
      },
      {
        title: "Multi-Company, Branch & Role Governance",
        description:
          "Lets operators manage businesses, multi-state GSTIN branches, Starter/Growth/Scale plans, 156 granular RBAC permissions, and immutable audit trails from one control room.",
      },
    ],
    features: [
      {
        title: "CRM Pipeline, Kanban Deals & Direct Outreach",
        description:
          "Track leads by temperature (Hot/Warm), drag deals across Qualification to Won stages with weighted forecasting, and trigger 1-click Call, WhatsApp, and Email actions.",
      },
      {
        title: "GST-Ready Billing, E-Invoicing & Purchases",
        description:
          "Issue date-ordered tax invoices per GSTIN, share invoices on WhatsApp, manage vendor POs and duplicate bill guards, and reconcile GSTR-1, GSTR-2B, and GSTR-3B returns.",
      },
      {
        title: "Automated Accounting, TDS, Fixed Assets & Lock Control",
        description:
          "Invoices and bills post automatically into your Chart of Accounts alongside bank statement imports, fixed-asset depreciation schedules, challan tracking, and owner period locks.",
      },
      {
        title: "People & HR Attendance, Shifts & Leave Management",
        description:
          "Manage employee directories, shifts, holiday calendars, attendance corrections with monthly lock, leave policies, and pending approval queues.",
      },
      {
        title: "Multi-Tenant NuroOne Admin",
        description:
          "Provision trial/active businesses, companies with GSTIN verification, branches with GST state codes, subscription quotas, open billing invoices, and staff 2FA access.",
      },
      {
        title: "156 Granular RBAC Rights & Live Theme Customizer",
        description:
          "Control access across 10 domains with per-user module overrides and publish global layout presets, color tokens, and spacing scales to the customer ERP live.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Provision Business, GSTINs & Modules",
        detail:
          "Create tenant businesses, companies, and branches in NuroOne Admin, assign Starter/Growth/Scale quotas or module presets (Full ERP, E-commerce, Services), and configure RBAC.",
      },
      {
        step: "02",
        title: "Run Leads-to-Cash & GST Operations",
        detail:
          "Convert qualified CRM deals into quotes, sales orders, GST invoices, receipts, purchase bills, and employee attendance inside NuroOne.",
      },
      {
        step: "03",
        title: "Reconcile GST, Lock Books & Audit",
        detail:
          "Match GSTR-2B portal JSONs, review P&L / Balance Sheet / 21+ operational reports, lock accounting periods, and inspect immutable audit logs.",
      },
    ],
    galleryItems: [
      {
        title: "NuroOne — Executive Business Dashboard",
        caption:
          "Receivables/payables KPIs, Indian lakh/crore Open Pipeline & Weighted Forecast, stage breakdowns, and recent lead enquiries.",
        variant: "erp-client",
      },
      {
        title: "CRM Deals Kanban & GST Billing Workspace",
        caption:
          "Drag-and-drop deal stages paired with gapless GST invoices, WhatsApp sharing, e-invoice IRN, and receivables ageing.",
        variant: "erp-crm-billing",
      },
      {
        title: "Automated Books, GSTR-2B Match & HR Operations",
        caption:
          "Auto-posted vouchers, bank reconciliation, TDS deadlines, GSTR-2B ITC matching, fixed assets, and employee attendance/leave.",
        variant: "erp-accounting-gst",
      },
      {
        title: "NuroOne Admin — Multi-Tenant & Appearance",
        caption:
          "Manage customer businesses, Starter/Growth/Scale plans, 156 RBAC rights, immutable staff audit logs, and live customer-app themes.",
        variant: "erp-admin",
      },
    ],
    integrations: [
      "GST Portal JSON Import & GSTR-1 / GSTR-3B Ready Exports",
      "Bank Statement Import, Reconciliation & CSV / PDF Financial Exports",
      "WhatsApp Payment Reminders & 1-Click Call / Email Contacts",
      "Authenticator 2FA Control Room & Append-Only Immutable Audit Log",
    ],
    useCases: [
      "Indian SMEs and multi-branch businesses unifying sales, GST billing, and accounting",
      "Services and trading teams managing CRM pipelines, quotes, purchase bills, and ITC",
      "Multi-company groups requiring centralized CA/Auditor permissions and period locks",
    ],
    benefits: [
      "Eliminates duplicate entry between sales invoices, vendor bills, and financial ledgers",
      "Built-in Indian compliance: GSTIN checks, lakh/crore formatting, MSME 45-day & ITC 180-day alerts",
      "Full operator governance with 156 permission controls and versioned UI theme publishing",
    ],
    faqs: [
      {
        q: "Does NuroOne support Indian GST billing and accounting?",
        a: "Yes. It includes multi-state GSTIN validation, HSN/SAC item masters, gapless date-ordered invoicing, IRN e-invoice/e-way bill readiness, GSTR-1/3B prep, GSTR-2B JSON matching, TDS due tracking, and P&L / Balance Sheet reporting.",
      },
      {
        q: "How is multi-tenant administration handled in NuroOne Admin?",
        a: "Platform staff manage customer businesses, multiple companies and branches, subscription plans (Starter, Growth, Scale), module templates, 156 granular RBAC rights across 10 domains, and append-only audit logs from NuroOne Admin.",
      },
      {
        q: "Are there separate interfaces for business users and platform operators?",
        a: "Yes. Customers work inside NuroOne (https://erp.nuroai.in/) for daily CRM, sales, billing, purchases, accounting, GST, HR, and reports, while NuroAI staff manage tenants and appearance via NuroOne Admin (https://erpadminleodass.nuroai.in/).",
      },
    ],
  },
  {
    slug: "custom-software-engineering",
    name: "Custom Web, Mobile App & AI Automation Solutions",
    shortName: "Custom AI & Software",
    category: "Custom Engineering",
    statusLabel: "NuroAI Services",
    tagline:
      "Bespoke web platforms, mobile apps, sales workflow automation, chatbots, and AI reporting.",
    shortDescription:
      "NuroAI's custom engineering and AI services—delivering conversion-ready websites, cross-platform mobile/web apps, sales automation workflows, custom voice/chat bots, automated AI reports, and external REST API integrations.",
    mockupVariant: "engineering",
    keyCapabilities: [
      "AI Workflow & Sales Pipeline Automation",
      "Custom Business Chatbots with Voice & API Lookups",
      "Automated AI Reports & External API Connectivity",
      "Custom Web, Mobile App & Enterprise Software Delivery",
    ],
    introduction:
      "Alongside ClassBase, NuroAI partners with businesses to design and build bespoke digital products, tailored AI chatbots with voice recognition, automated sales workflows, and scheduled AI reporting systems integrated directly with company APIs.",
    problemsSolved: [
      {
        title: "Manual Operational Handoffs",
        description:
          "Replaces repetitive spreadsheet compilation, lead routing, and manual follow-ups with automated workflows and AI reporting.",
      },
      {
        title: "Generic Off-the-Shelf Chatbots & Software",
        description:
          "Builds brand-customized web/mobile applications and API-connected chat & voice assistants aligned to exact business processes.",
      },
      {
        title: "Disconnected Web & Internal Systems",
        description:
          "Connects high-conversion customer websites and mobile apps cleanly with backend REST APIs and operational dashboards.",
      },
    ],
    features: [
      {
        title: "High-Conversion Web & App Engineering",
        description:
          "Modern React websites, client portals, and mobile apps engineered for performance and usability.",
      },
      {
        title: "Customizable AI & Voice Chatbots",
        description:
          "Tailored assistant behavior, brand styling, voice command support, and external API data lookups.",
      },
      {
        title: "Sales Automation & AI Reports",
        description:
          "Streamline lead intake, follow-up triggers, and executive KPI reporting without manual spreadsheets.",
      },
      {
        title: "API-First System Integration",
        description:
          "Connect custom portals cleanly with external business services and existing workflows.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Discovery & Architecture",
        detail: "Map your operational workflows, API touchpoints, and user journeys.",
      },
      {
        step: "02",
        title: "Iterative Engineering",
        detail: "Build responsive web/mobile interfaces, automation rules, and API connectors.",
      },
      {
        step: "03",
        title: "Launch & Ongoing Scaling",
        detail: "Deploy with role-scoped access boundaries and expand capabilities as your team grows.",
      },
    ],
    galleryItems: [
      {
        title: "Custom Web, Mobile & AI Stack Architecture",
        caption: "Modular service blueprint combining custom apps with AI automation and APIs.",
        variant: "engineering",
      },
    ],
    integrations: [
      "Modern React & Web / Mobile Stack",
      "External REST & Webhook APIs",
      "ClassBase & Custom Business Portals",
    ],
    useCases: [
      "High-conversion company websites and customer-facing SaaS portals",
      "Custom business chatbots embedded in web/mobile products",
      "Sales lead automation pipelines and scheduled operational reporting",
    ],
    benefits: [
      "Single engineering partner across web, mobile apps, and AI workflows",
      "Tailored architecture built around exact domain constraints",
      "Clean API connectivity across internal and customer-facing systems",
    ],
    faqs: [
      {
        q: "Can we combine ClassBase with custom websites or AI chatbots?",
        a: "Yes. NuroAI can deploy ClassBase alongside custom conversion websites, tailored customer-support chatbots, or bespoke software workflows.",
      },
    ],
  },
];
