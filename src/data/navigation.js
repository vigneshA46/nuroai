export const navItems = [
  { label: "Home", path: "/" },
  {
    label: "Products",
    path: "/products",
    hasDropdown: true,
    dropdownTitle: "NuroAI Software Products & Engineering",
    dropdownItems: [
      {
        title: "ClassBase — Flagship Platform",
        description:
          "Live multi-tenant LMS unifying the Student Portal & 16-module Institute Admin Panel.",
        path: "/products/classbase",
        badge: "Live LMS",
      },
      {
        title: "NuroOne — Business & GST ERP",
        description:
          "Live CRM, GST billing, automated books, HR & multi-tenant NuroOne Admin.",
        path: "/products/nuroone",
        badge: "Live ERP",
      },
      {
        title: "Custom Web, Mobile & AI Software",
        description:
          "AI automation, tailored chatbots, automated AI reports & custom engineering.",
        path: "/products/custom-software-engineering",
        badge: "AI & Software",
      },
      {
        title: "Browse Full Product Portfolio",
        description:
          "Explore live ClassBase, NuroOne, and custom engineering capabilities side by side.",
        path: "/products",
        badge: "All Products",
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
    title: "Products",
    links: [
      { label: "All Products", path: "/products" },
      { label: "ClassBase Platform", path: "/products/classbase" },
      { label: "NuroOne", path: "/products/nuroone" },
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
    title: "Legal & Support",
    links: [
      { label: "ClassBase Terms", path: "/products/classbase/terms" },
      { label: "Refund Policy", path: "/products/classbase/refund-policy" },
      { label: "Privacy Policy", path: "/privacy" },
      { label: "ClassBase Support", path: "/products/classbase/support" },
      { label: "ClassBase Demo", path: "/products/classbase/demo" },
    ],
  },
];

export const verifiedContacts = {
  primaryEmail: "nuroaiautomation@gmail.com",
  phoneNumbers: [
    { number: "+91 9994370646", href: "tel:+919994370646" },
    { number: "+91 6383492563", href: "tel:+916383492563" },
  ],
  linkedinUrl: "https://linkedin.com/company/nuro-ai",
  instagramUrl: "https://instagram.com/nuro__ai",
};
