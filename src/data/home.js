/** The words on the home page. Edit here; the layout is in src/components/home. */

export const heroContent = {
  badge: "AI & Software Company",
  title: "We build AI and software",
  highlight: "that run your business.",
  description:
    "NuroAI is an AI automation company. We build custom AI and software for clients, and we make products of our own that businesses use every day.",
  services: {
    label: "Services",
    caption: "We build for you",
    items: [
      "AI model development and AI services",
      "Automation, chatbots and AI reports",
      "Web, mobile and custom software",
    ],
  },
  products: {
    label: "Products",
    caption: "We build and run ourselves",
    items: [
      { name: "Classbase", note: "LMS for institutes", status: "Live" },
      { name: "NuroAI ERP", note: "CRM, GST billing, accounting", status: "Live" },
      { name: "More products", note: "In development", status: "Soon" },
    ],
  },
};

export const services = [
  {
    icon: "brain",
    title: "AI Model Development",
    description:
      "Custom AI models and AI-powered features built around your data and your use case, from first idea to deployment.",
  },
  {
    icon: "bot",
    title: "AI Automation & Chatbots",
    description:
      "Automate sales follow-ups, support answers and routine work. Chatbots that speak in your brand's voice, on the web and by voice.",
  },
  {
    icon: "chart",
    title: "AI Reports & Integrations",
    description:
      "Pull data from your tools and APIs into automated reports and dashboards that your team can act on.",
  },
  {
    icon: "code",
    title: "Software Development",
    description:
      "Websites, web apps, mobile apps and custom business software, built to be fast, secure and easy to maintain.",
  },
];

export const homeProducts = [
  {
    slug: "classbase",
    icon: "school",
    name: "Classbase",
    status: "Live",
    summary:
      "Run an institute online: courses, batches, timetable, attendance, tests, fees and certificates, with a student app and an admin panel.",
    audience: "Coaching centres, academies, schools and training institutes",
    to: "/products/classbase",
    demoTo: "/products/classbase/demo",
  },
  {
    slug: "nuroai-erp",
    icon: "building",
    name: "NuroAI ERP",
    status: "Live",
    summary:
      "CRM, GST billing, accounting and HR in one workspace, made for growing Indian businesses.",
    audience: "Small and growing businesses",
    to: "/products/nuroai-erp",
    demoTo: "/contact?intent=demo&product=NuroAI%20ERP%20Suite",
  },
];

export const processSteps = [
  { step: "01", title: "Understand", detail: "We talk through your goal and how the work is done today." },
  { step: "02", title: "Plan", detail: "You get the scope, timeline and cost in writing before we start." },
  { step: "03", title: "Build", detail: "We build in short cycles, and you see real progress along the way." },
  { step: "04", title: "Launch & support", detail: "We take it live, train your team and keep improving it." },
];
