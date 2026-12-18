/**
 * Single source of truth for brand identity and site-wide config.
 * Swap these values when the agency name, logo and contact details are finalised.
 */

export const site = {
  name: "Kickoff Studio",
  shortName: "Kickoff",
  tagline: "We turn ambitious ideas into intelligent digital products",
  description:
    "We partner with startups and growing businesses to design, build and scale digital products through engineering, AI and modern cloud technologies.",
  url: "https://example.com",

  contact: {
    email: "hello@example.com",
    phone: "",
    address: "",
  },

  social: {
    linkedin: "",
    github: "",
    x: "",
  },

  cta: {
    primary: { label: "Discuss Your Ideas", href: "/contact" },
    secondary: { label: "Explore Our Services", href: "/services" },
    header: { label: "Let's Talk", href: "/contact" },
  },
} as const;

export const primaryNav = [
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Our Work", href: "/work" },
  { label: "About", href: "/about" },
] as const;

export const footerNav = {
  Services: [
    { label: "Product Engineering", href: "/services/product-engineering" },
    // { label: "AI Solutions", href: "/services/ai-solutions" },
    { label: "UI/UX Design", href: "/services/ui-ux-design" },
    { label: "Backend & APIs", href: "/services/backend-api-development" },
    { label: "Cloud & DevOps", href: "/services/cloud-devops" },
    { label: "Data & Analytics", href: "/services/data-analytics" },
  ],
  Solutions: [
    { label: "Startup MVP", href: "/solutions/startup-mvp" },
    { label: "SaaS Development", href: "/solutions/saas-development" },
    { label: "AI Business Automation", href: "/solutions/ai-business-automation" },
    { label: "Legacy Modernisation", href: "/solutions/legacy-modernisation" },
    { label: "Business Digitisation", href: "/solutions/business-digitisation" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Our Work", href: "/work" },
    { label: "Insights", href: "/insights" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ],
} as const;
