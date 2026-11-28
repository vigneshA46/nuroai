export const productCategories = [
  "All",
  "LMS Platform",
  "Custom Engineering",
];

export const products = [
  {
    slug: "nuroai-lms",
    name: "NuroAI LMS (nuro.) — Learning & Institute Operations Platform",
    shortName: "NuroAI LMS",
    category: "LMS Platform",
    statusLabel: "Live Flagship Product",
    liveLinks: [
      { label: "Student Portal", url: "https://nurorilms.nuroai.in/" },
      { label: "Admin Portal", url: "https://nuroailmsadmin.nuroai.in/" },
    ],
    tagline:
      "Multi-tenant SaaS LMS unifying a calm white-labeled learner portal and a 16-module institute operations console.",
    shortDescription:
      "Built and running live across NuroAI Learning and NuroAI Admin. Deliver protected video courses, randomized question-bank tests, batch timetables, fee installments, coin wallet refunds, verifiable certificates, internships, and 2FA security from one unified platform.",
    mockupVariant: "lms-student",
    keyCapabilities: [
      "White-Labeled Student Portal & 16-Module Admin Console",
      "Dynamic Video Watermarking & Concurrent Stream Limits",
      "Randomized Question Bank, Tests & Graded Assignments",
      "Batches, Fee Installments, Coin Wallet & Verify-Link Certificates",
    ],
    introduction:
      "NuroAI LMS (branded nuro.) is NuroAI's production Learning Management & Institute Operations platform serving multi-tenant educational organizations and corporate training teams. Platform Admins manage multiple institutions and branches with immutable cross-tenant audit trails, while each institute operates its own white-labeled student portal and 16-module admin suite covering courses, cohorts, assessments, attendance, fees, certificates, and internships.",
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
        title: "NuroAI Learning — Student Dashboard & Protected Player",
        caption:
          "Calm editorial learner interface featuring Continue Learning progress cards, Course Library, watermarked HTML5 video player, and device security.",
        variant: "lms-student",
      },
      {
        title: "NuroAI Admin — Multi-Tenant Institute Control Panel",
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
      "Transactional Email Alerts (Resend Integration Ready)",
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
        q: "Does NuroAI LMS include separate portals for students and admins?",
        a: "Yes. Learners access a dedicated calm Student Portal (NuroAI Learning) for courses, classes, tests, fees, wallets, certificates, and internships, while staff use NuroAI Admin with role-based permissions.",
      },
      {
        q: "How does NuroAI LMS protect video courses from account sharing?",
        a: "The lesson video player stamps the signed-in learner's name and email dynamically over the stream, lets admins limit simultaneous videos watched per student (e.g., max 2), and shows active signed-in devices with remote sign-out.",
      },
      {
        q: "Can an institution manage batches, installments, and certificates inside the platform?",
        a: "Yes. Batches link students, courses, timetables, and fee plans together. Receipts track Cash, UPI, Bank, and Card payments alongside coin wallets, promo codes, attendance thresholds, and public-verify certificates.",
      },
    ],
  },
  {
    slug: "custom-software-engineering",
    name: "Custom Web, Mobile App & AI Automation Solutions",
    shortName: "Custom AI & Software",
    category: "Custom Engineering",
    statusLabel: "Verified NuroAI Service Suite",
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
      "Alongside NuroAI LMS, NuroAI partners with businesses to design and build bespoke digital products, tailored AI chatbots with voice recognition, automated sales workflows, and scheduled AI reporting systems integrated directly with company APIs.",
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
      "NuroAI LMS & Custom Business Portals",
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
        q: "Can we combine NuroAI LMS with custom websites or AI chatbots?",
        a: "Yes. NuroAI can deploy NuroAI LMS alongside custom conversion websites, tailored customer-support chatbots, or bespoke software workflows.",
      },
    ],
  },
];
