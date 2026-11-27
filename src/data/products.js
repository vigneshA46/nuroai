export const productCategories = [
  "All",
  "AI Automation",
  "Conversational AI",
  "Analytics & Reporting",
  "Custom Engineering",
];

export const products = [
  {
    slug: "ai-workflow-automation",
    name: "[Product Placeholder 01] AI Workflow & Sales Automation",
    shortName: "AI Workflow Automation",
    category: "AI Automation",
    statusLabel: "Concept Placeholder — Grounded in Verified Offering",
    tagline: "Automate repetitive business workflows and sales pipelines.",
    shortDescription:
      "Built around NuroAI's verified AI Automation and Sales Automation offerings. Replace manual handoffs with configurable, API-connected workflows.",
    mockupVariant: "automation",
    keyCapabilities: [
      "Sales Automation & Pipeline Triggers",
      "Smart Workflow Routing",
      "External API Orchestration",
      "Real-Time Run Monitoring (Concept)",
    ],
    introduction:
      "Placeholder product module designed to represent NuroAI's upcoming workflow and sales automation software product. Final product name, pricing model, and live screenshots will replace these concept labels upon confirmation.",
    problemsSolved: [
      {
        title: "Manual Lead & Sales Follow-Ups",
        description:
          "Eliminates slow manual lead triage by automating routine sales sequences and routing.",
      },
      {
        title: "Disconnected Business Tools",
        description:
          "Bridges external APIs and internal tools so teams spend less time copying data across systems.",
      },
      {
        title: "Operational Bottlenecks",
        description:
          "Standardizes recurring multi-step processes with transparent execution visibility.",
      },
    ],
    features: [
      {
        title: "Visual Workflow Orchestration (Concept)",
        description: "Trigger automated actions when leads, forms, or API events arrive.",
      },
      {
        title: "Sales Automation Sequences",
        description: "Verified core NuroAI offering structured into reusable automation playbooks.",
      },
      {
        title: "API & Data Source Connectors",
        description: "Connect external APIs to enrich workflows with live contextual records.",
      },
      {
        title: "Security-Conscious Controls",
        description: "Role-scoped configuration and clean data boundaries (specs to be confirmed).",
      },
    ],
    workflowSteps: [
      { step: "01", title: "Connect Triggers", detail: "Link inbound leads, web forms, or external API webhooks." },
      { step: "02", title: "Define AI Logic", detail: "Configure smart automation rules and routing behavior." },
      { step: "03", title: "Execute & Monitor", detail: "Run workflows automatically and track outputs in AI reports." },
    ],
    galleryItems: [
      { title: "Automation Canvas (Concept UI)", caption: "Placeholder workflow view — awaiting live product screenshots", variant: "automation" },
      { title: "Execution & KPI Dashboard (Concept UI)", caption: "Placeholder execution log — awaiting live metrics", variant: "overview" },
    ],
    integrations: [
      "REST / Webhook APIs (Verified Capability)",
      "[Integration Slot: CRM Platform]",
      "[Integration Slot: Messaging / Email]",
      "[Integration Slot: Internal Database]",
    ],
    useCases: [
      "Inbound lead qualification and follow-up automation",
      "Automated internal task creation from customer inquiries",
      "Scheduled cross-system data synchronization via APIs",
    ],
    benefits: [
      "Reduces repetitive manual coordination across teams",
      "Improves response consistency for sales inquiries",
      "Scales automation without linear headcount growth",
    ],
    faqs: [
      {
        q: "Is this product name final?",
        a: "No. This is a clearly labelled placeholder slot mapped to NuroAI's verified 'AI Automation' and 'Sales Automation' offerings, ready to be populated with your official product name and details.",
      },
      {
        q: "Can NuroAI customize workflows for our existing systems?",
        a: "Yes — NuroAI's verified roadmap and service offerings include API integration and custom software development tailored to business requirements.",
      },
    ],
  },
  {
    slug: "conversational-ai-chatbots",
    name: "[Product Placeholder 02] Conversational AI & Voice Agents",
    shortName: "Conversational AI Agents",
    category: "Conversational AI",
    statusLabel: "Concept Placeholder — Grounded in Verified Offering",
    tagline: "Tailored business chatbots with customization, voice support, and API adaptability.",
    shortDescription:
      "Grounded in NuroAI's Chatbot Development offering and roadmap capabilities: voice recognition, chatbot customization, cross-industry adaptability, and external API integration.",
    mockupVariant: "chatbot",
    keyCapabilities: [
      "Custom Business Chatbots",
      "Voice Recognition Support",
      "Appearance & Behavior Customization",
      "External API Data Integration",
    ],
    introduction:
      "Placeholder product module representing NuroAI's intelligent chatbot platform. Built directly from verified capabilities documented in NuroAI's existing codebase without inventing unsupported specs.",
    problemsSolved: [
      {
        title: "Delayed Customer Responses",
        description: "Automates common customer and prospect queries across web and messaging touchpoints.",
      },
      {
        title: "Generic Off-the-Shelf Bots",
        description: "Supports customization of assistant tone, behavior, and appearance per brand.",
      },
      {
        title: "Isolated Knowledge Sources",
        description: "Connects to external APIs and business data to provide context-relevant answers.",
      },
    ],
    features: [
      {
        title: "Industry-Adaptable Intelligence",
        description: "Adapts conversational flows to your business terminology and service catalog.",
      },
      {
        title: "Voice Command Interaction",
        description: "Supports hands-free voice recognition workflows highlighted in NuroAI's roadmap.",
      },
      {
        title: "Brand Appearance Customization",
        description: "Configurable widget styling and behavioral guardrails.",
      },
      {
        title: "Live API Lookup",
        description: "Fetches relevant external data via APIs during user conversations.",
      },
    ],
    workflowSteps: [
      { step: "01", title: "Configure Knowledge", detail: "Supply verified business FAQs, services, and API sources." },
      { step: "02", title: "Customize Agent", detail: "Adjust tone, voice options, and UI appearance." },
      { step: "03", title: "Deploy & Learn", detail: "Embed on web/apps and review automated conversation logs." },
    ],
    galleryItems: [
      { title: "Chatbot Builder Studio (Concept UI)", caption: "Placeholder agent configuration interface" },
      { title: "Voice & Chat Console (Concept UI)", caption: "Placeholder multi-channel preview" },
    ],
    integrations: [
      "External REST APIs (Verified Capability)",
      "[Integration Slot: Website Widget]",
      "[Integration Slot: WhatsApp / Messaging]",
      "[Integration Slot: Helpdesk / CRM]",
    ],
    useCases: [
      "24/7 website inquiry qualification and FAQ resolution",
      "Hands-free voice command support for mobile/web workflows",
      "API-backed status checks and tailored recommendations",
    ],
    benefits: [
      "Faster query resolution without searching multiple sources",
      "Consistent brand voice across automated interactions",
      "Adaptable architecture across diverse business domains",
    ],
    faqs: [
      {
        q: "Does this support voice interaction?",
        a: "Voice recognition and chatbot customization are listed as core product features in NuroAI's existing roadmap data; exact supported languages and channels will be confirmed prior to launch.",
      },
      {
        q: "How does the chatbot connect to external data?",
        a: "Through configurable API integrations allowing the assistant to query authorized external endpoints.",
      },
    ],
  },
  {
    slug: "ai-reports-analytics",
    name: "[Product Placeholder 03] AI Reports & Business Intelligence",
    shortName: "AI Reports & Analytics",
    category: "Analytics & Reporting",
    statusLabel: "Concept Placeholder — Grounded in Verified Offering",
    tagline: "Turn operational data and automation activity into clear AI reports.",
    shortDescription:
      "Built around NuroAI's verified 'AI reports' capability—consolidating automated metrics, executive summaries, and API data feeds into decision-ready dashboards.",
    mockupVariant: "analytics",
    keyCapabilities: [
      "Automated AI Reports",
      "Operational Trend Summaries",
      "API Data Aggregation",
      "Executive-Ready KPI Views (Concept)",
    ],
    introduction:
      "Placeholder module representing NuroAI's reporting and analytics product vision. Designed with an AbacuX-inspired high-clarity browser dashboard showcase clearly tagged as a concept preview.",
    problemsSolved: [
      {
        title: "Time-Consuming Manual Reporting",
        description: "Automates recurring summary generation across sales and automation workflows.",
      },
      {
        title: "Fragmented Operational Visibility",
        description: "Brings key indicators into a unified browser dashboard interface.",
      },
      {
        title: "Slow Executive Decision Cycles",
        description: "Highlights actionable anomalies and performance trends quickly.",
      },
    ],
    features: [
      {
        title: "Automated AI Report Generation",
        description: "Produces structured summaries from connected business workflows.",
      },
      {
        title: "Unified KPI Overview (Concept)",
        description: "Clean summary cards and time-series views for business leaders.",
      },
      {
        title: "API Data Connectors",
        description: "Pulls structured metrics from external services via API integration.",
      },
      {
        title: "Export & Stakeholder Sharing (Concept)",
        description: "Designed for scheduled distribution to management teams.",
      },
    ],
    workflowSteps: [
      { step: "01", title: "Connect Data Feeds", detail: "Link workflow logs and external business APIs." },
      { step: "02", title: "Generate AI Summaries", detail: "Synthesize KPIs and recurring operational reports." },
      { step: "03", title: "Review & Act", detail: "Inspect interactive dashboards and share with stakeholders." },
    ],
    galleryItems: [
      { title: "Executive Analytics Dashboard (Concept UI)", caption: "Placeholder browser dashboard inspired by enterprise BI layouts" },
      { title: "Automated Report Digest (Concept UI)", caption: "Placeholder scheduled summary preview" },
    ],
    integrations: [
      "External Business APIs (Verified Capability)",
      "[Integration Slot: Accounting / ERP]",
      "[Integration Slot: Sales / CRM]",
      "[Integration Slot: BI / Spreadsheets]",
    ],
    useCases: [
      "Weekly automated sales & inquiry performance reporting",
      "Monitoring AI chatbot resolution trends",
      "Consolidating cross-tool operational metrics",
    ],
    benefits: [
      "Eliminates manual spreadsheet compilation",
      "Delivers consistent visibility for business owners",
      "Pairs directly with NuroAI automation workflows",
    ],
    faqs: [
      {
        q: "Are the charts shown in this prototype live client data?",
        a: "No — all dashboard figures and charts in this Phase 2 prototype are clearly labelled sample concept mockups awaiting your real product screenshots.",
      },
    ],
  },
  {
    slug: "custom-software-engineering",
    name: "Custom Web, Mobile App & Software Solutions",
    shortName: "Custom Web & Software",
    category: "Custom Engineering",
    statusLabel: "Verified Existing NuroAI Offering",
    tagline: "High-performance websites, mobile apps, and custom business software.",
    shortDescription:
      "Directly reflects NuroAI's verified Web Development, App Development, and Software Development offerings—built to scale seamlessly alongside AI automation.",
    mockupVariant: "engineering",
    keyCapabilities: [
      "Web Development (High-Conversion)",
      "Mobile & Web App Development",
      "Custom Business Software",
      "AI & API System Integration",
    ],
    introduction:
      "Unlike placeholder software slots, Web, App, and Software Development are explicitly verified offerings from NuroAI's existing website. This page demonstrates how service-backed solutions live cleanly beside NuroAI's product catalog.",
    problemsSolved: [
      {
        title: "Outdated Web Presence",
        description: "Replaces slow templates with modern, conversion-focused corporate web architectures.",
      },
      {
        title: "Off-the-Shelf Software Gaps",
        description: "Builds custom web and mobile applications around exact operational workflows.",
      },
      {
        title: "AI Integration Complexity",
        description: "Embeds chatbots, automation pipelines, and custom APIs directly into your apps.",
      },
    ],
    features: [
      {
        title: "Web Development",
        description: "Modern, responsive, SEO-ready websites engineered for conversion and speed.",
      },
      {
        title: "App Development",
        description: "Cross-platform mobile and web applications tailored to customer and internal workflows.",
      },
      {
        title: "Custom Software Development",
        description: "Scalable full-stack systems designed around unique business logic.",
      },
      {
        title: "Built-In AI Readiness",
        description: "Architected to connect naturally with NuroAI chatbots, automation, and reporting.",
      },
    ],
    workflowSteps: [
      { step: "01", title: "Discovery & Architecture", detail: "Audit workflows, requirements, and target user journeys." },
      { step: "02", title: "Iterative Engineering", detail: "Design, build, and integrate web, mobile, and AI layers." },
      { step: "03", title: "Launch & Scale", detail: "Deploy securely with ongoing enhancement and support." },
    ],
    galleryItems: [
      { title: "Architecture & Delivery Sprint View (Concept UI)", caption: "Placeholder engineering showcase layout" },
    ],
    integrations: [
      "Modern Web & React Stack (Verified)",
      "REST / GraphQL APIs",
      "NuroAI Chatbots & Automation Modules",
    ],
    useCases: [
      "Corporate website and multi-product digital transformation",
      "Customer-facing web portals and mobile apps",
      "Internal workflow dashboards connected to company APIs",
    ],
    benefits: [
      "Single partner for both custom software and AI automation",
      "Clean, scalable architecture rather than rigid templates",
      "Direct alignment with business conversion goals",
    ],
    faqs: [
      {
        q: "Can we combine custom software development with NuroAI AI products?",
        a: "Yes. NuroAI offers both tailored software engineering and AI automation/chatbot integration.",
      },
    ],
  },
];
