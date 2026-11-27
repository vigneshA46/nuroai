export const navItems = [
  { label: "Home", path: "/" },
  {
    label: "Products",
    path: "/products",
    hasDropdown: true,
    dropdownTitle: "NuroAI Product Architecture (Concept Slots)",
    dropdownItems: [
      {
        title: "[Product 01] AI Workflow & Sales Automation",
        description: "Automated workflows & sales pipelines (Concept Slot)",
        path: "/products/ai-workflow-automation",
        badge: "Concept 01",
      },
      {
        title: "[Product 02] Conversational AI & Voice Agents",
        description: "Tailored business & voice chatbots (Concept Slot)",
        path: "/products/conversational-ai-chatbots",
        badge: "Concept 02",
      },
      {
        title: "[Product 03] AI Reports & Analytics",
        description: "Automated business insights & reporting (Concept Slot)",
        path: "/products/ai-reports-analytics",
        badge: "Concept 03",
      },
      {
        title: "Custom Web, App & Software Suite",
        description: "Verified NuroAI engineering & delivery services",
        path: "/products/custom-software-engineering",
        badge: "Verified Offering",
      },
    ],
  },
  {
    label: "Solutions",
    path: "/solutions",
    hasDropdown: true,
    dropdownTitle: "Solutions by Business Function",
    dropdownItems: [
      {
        title: "Sales & Lead Automation",
        description: "Streamline customer outreach and pipeline execution",
        path: "/solutions#sales-automation",
      },
      {
        title: "Automated Customer Support",
        description: "24/7 customizable AI & voice assistant workflows",
        path: "/solutions#customer-support",
      },
      {
        title: "Reporting & API Integration",
        description: "Connect external APIs into automated AI reports",
        path: "/solutions#reporting-apis",
      },
      {
        title: "Web, Mobile & Custom Software",
        description: "End-to-end digital product engineering",
        path: "/solutions#custom-engineering",
      },
    ],
  },
  { label: "Industries", path: "/industries" },
  { label: "Resources", path: "/resources" },
  { label: "About Us", path: "/about" },
  { label: "Contact Us", path: "/contact" },
];

export const footerColumns = [
  {
    title: "Company",
    links: [
      { label: "About NuroAI", path: "/about" },
      { label: "Solutions", path: "/solutions" },
      { label: "Industries", path: "/industries" },
      { label: "Contact Us", path: "/contact" },
    ],
  },
  {
    title: "Products (Concepts)",
    links: [
      { label: "All Products", path: "/products" },
      { label: "[01] AI Workflow Automation", path: "/products/ai-workflow-automation" },
      { label: "[02] Conversational AI Chatbots", path: "/products/conversational-ai-chatbots" },
      { label: "[03] AI Reports & Analytics", path: "/products/ai-reports-analytics" },
      { label: "Custom Software Engineering", path: "/products/custom-software-engineering" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Sales Automation", path: "/solutions#sales-automation" },
      { label: "Chatbot Development", path: "/solutions#customer-support" },
      { label: "AI Reports & APIs", path: "/solutions#reporting-apis" },
      { label: "Web & App Development", path: "/solutions#custom-engineering" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation Hub (Planned)", path: "/resources#docs" },
      { label: "Product Updates / Roadmap", path: "/resources#updates" },
      { label: "Case Studies (Placeholder)", path: "/resources#case-studies" },
      { label: "Request a Demo", path: "/contact?intent=demo" },
    ],
  },
];

export const verifiedContacts = {
  primaryEmail: "nuroaiautomation@gmail.com",
  secondaryEmailNote: "Corporate domain email (@yourdomain) recommended before launch",
  linkedinUrl: "https://linkedin.com/company/nuro-ai",
  instagramUrl: "https://instagram.com/nuro__ai",
};
