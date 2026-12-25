import { services } from "./services";

export const expertise = [
  { id: "consulting", title: "Business & Technology Consulting", description: "Clarify business needs, map workflows and plan the right technology for your team." },
  ...services.map((service, index) => ({ ...service, id: ["websites-apps-platforms", "systems-integrations", "ai-automation", "data-dashboards", "website-growth-seo", "maintenance-support"][index] })),
  { id: "cloud-infrastructure", title: "Cloud & Infrastructure", description: "Plan and operate the infrastructure behind your digital systems." },
  { id: "managed-operations", title: "Operations & Managed Services", description: "Support reliable day-to-day operations and ongoing service delivery." },
];

export const industries = [
  { id: "real-estate", title: "Real Estate", description: "Connect property enquiries, sales workflows and client information." },
  { id: "education-training", title: "Education & Training", description: "Support learning platforms, training operations and participant workflows." },
  { id: "professional-services", title: "Professional Services", description: "Organize client work, internal processes and reporting across your team." },
  { id: "healthcare", title: "Healthcare & Life Sciences", description: "Connect clinical information, reporting and operational workflows." },
  { id: "financial-services", title: "Financial Services", description: "Support digital banking, risk analysis and financial operations." },
  { id: "public-sector", title: "Government & Public Services", description: "Improve citizen services, public data and internal workflows." },
  { id: "retail-ecommerce", title: "Retail & E-commerce", description: "Connect commerce channels, customer information and retail operations." },
  { id: "energy-utilities", title: "Energy & Utilities", description: "Bring operational data into monitoring and maintenance decisions." },
  { id: "logistics-transport", title: "Logistics & Transportation", description: "Track fleet activity, routes and service delivery." },
  { id: "consumer-luxury", title: "Consumer Goods & Luxury", description: "Use customer insights to support marketing and commercial decisions." },
];

export const navigation = [
  { label: "Expertise", href: "/expertise", links: expertise.map(item => ({ label: item.title, href: `/expertise#${item.id}` })) },
  { label: "Industries", href: "/industries", links: industries.map(item => ({ label: item.title, href: `/industries#${item.id}` })) },
  { label: "About Us", href: "/studio", links: [
    { label: "Our Team", href: "/studio#team" },
    { label: "How We Work", href: "/studio#how-we-work" },
    { label: "Our Network", href: "/studio#our-network" },
  ] },
  { label: "Insights", href: "/blogs", links: [
    { label: "Articles", href: "/blogs" },
    { label: "Case Studies", href: "/studio#selected-projects" },
    { label: "Project Updates", href: "/work" },
  ] },
  { label: "Contact", href: "/contact", links: [] },
];
