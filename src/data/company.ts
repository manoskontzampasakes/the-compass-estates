export const company = {
  name: "The Compass Estates",
  legalName: "The Compass Estates",
  tagline: "Luxury homes & real estate experiences",
  logoSrc: "/images/logo.png",
  logoLightSrc: "/images/logo-light.png",

  phone: process.env.NEXT_PUBLIC_COMPANY_PHONE ?? "+30 210 000 0000",
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL ?? "hello@thecompassestates.com",
  address:
    process.env.NEXT_PUBLIC_COMPANY_ADDRESS ?? "Athens, Greece",
  hours: [
    { days: "Monday-Friday", time: "09:00-18:00" },
    { days: "Saturday", time: "By appointment" },
    { days: "Sunday", time: "Closed" },
  ],
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=23.70%2C37.96%2C23.76%2C38.00&layer=mapnik",
  mapLink: "https://www.openstreetmap.org/#map=14/37.9838/23.7275",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://the-compass-estates.vercel.app",
  social: {},
  aboutShort:
    "The Compass Estates is a real estate brand focused on distinctive homes, thoughtful presentation, and a clear path from discovery to closing.",
  philosophy:
    "We guide every search with clarity, care, and a strong sense of place, so the right property feels inevitable.",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/ypiresies", label: "Services", hasDropdown: true },
  { href: "/erga", label: "Properties" },
  { href: "/etaireia", label: "About" },
  { href: "/epikoinonia", label: "Contact" },
] as const;

export const trustHighlights = [
  {
    title: "Curated listings",
    description: "Homes selected for quality, location, and lasting value.",
    icon: "shield" as const,
  },
  {
    title: "Local expertise",
    description: "Market knowledge that turns options into clear decisions.",
    icon: "hardhat" as const,
  },
  {
    title: "Transparent process",
    description: "Clear communication from first viewing to handover.",
    icon: "calendar" as const,
  },
  {
    title: "End-to-end support",
    description: "Guidance across search, negotiation, and closing.",
    icon: "leaf" as const,
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We learn what you need: lifestyle, budget, timeline, and non-negotiables.",
  },
  {
    step: "02",
    title: "Shortlist",
    description:
      "You receive a focused set of properties that match the brief.",
  },
  {
    step: "03",
    title: "Viewings",
    description:
      "We arrange visits and help you compare options with clear notes.",
  },
  {
    step: "04",
    title: "Closing",
    description:
      "We support negotiation and next steps through a confident handover.",
  },
] as const;
