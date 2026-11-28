export const navItems = [
  { label: "Home", path: "/" },
  {
    label: "Products",
    path: "/products",
    hasDropdown: true,
    dropdownTitle: "NuroAI Software Products & Engineering",
    dropdownItems: [
      {
        title: "NuroAI LMS (nuro.) — Flagship Platform",
        description:
          "Live multi-tenant LMS unifying the Student Portal & 16-module Institute Admin Panel.",
        path: "/products/nuroai-lms",
        badge: "Live Product",
      },
      {
        title: "LMS Portals & Feature Gallery",
        description:
          "Explore protected watermarked video, question-bank tests, fees, coin wallet & certificates.",
        path: "/products/nuroai-lms#gallery",
        badge: "Client + Admin",
      },
      {
        title: "Custom Web, Mobile & AI Software",
        description:
          "Verified AI automation, tailored chatbots, automated AI reports & custom engineering.",
        path: "/products/custom-software-engineering",
        badge: "Verified Suite",
      },
      {
        title: "Browse Full Product Portfolio",
        description:
          "Compare NuroAI LMS capabilities and custom engineering solutions side by side.",
        path: "/products",
        badge: "Overview",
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
    title: "Products",
    links: [
      { label: "All Products", path: "/products" },
      { label: "NuroAI LMS Platform", path: "/products/nuroai-lms" },
      { label: "Student & Admin Portals", path: "/products/nuroai-lms#gallery" },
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
