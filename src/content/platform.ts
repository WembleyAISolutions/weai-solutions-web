/** Platform page copy (site map V1.2). No addresses until the Owner has confirmed them. */
export const platformHero = {
  eyebrow: "WEAI · PLATFORM",
  headline: "Where the work reaches real communities.",
  lead:
    "One community, served again and again. Service platforms on one side, products on the " +
    "other. Each platform has its own name, its own people and its own site.",
  ctaPrimary: { label: "See the platforms", href: "#services" },
  ctaSecondary: { label: "Contact", href: "/contact?from=platforms" },
} as const;

const ask = (id: string, name: string) => ({ label: `Ask about ${name}`, href: `/contact?from=platforms&product=${id}` });

export const platformServices = {
  eyebrow: "01 / Service platforms",
  title: "FocusOS: one platform for each community.",
  slots: [
    { id: "drycleanone", label: "DryCleanOne", text: "For the dry-cleaning community: orders, shop work, pickup and delivery.", status: "in development", link: ask("drycleanone", "DryCleanOne") },
    { id: "taxend", label: "TaxEnd", text: "Tax for Australia and New Zealand, with figures and sources that can be checked.", status: "in development", link: ask("taxend", "TaxEnd") },
    { id: "gocellar", label: "GoCellar", text: "Wineries selling directly to the people who drink their wine.", status: "in development", link: ask("gocellar", "GoCellar") },
    { id: "millionproperty", label: "MillionProperty", text: "Property, with Million Rent and Million Hire.", status: "in development", link: ask("millionproperty", "MillionProperty") },
  ],
} as const;

export const platformTrade = {
  eyebrow: "02 / AI product trade",
  title: "The goods side.",
  slots: [
    { id: "skilltok", label: "SkillTok", text: "The market for skills and Ops.", status: "in development", link: ask("skilltok", "SkillTok") },
    { id: "devices", label: "Robots and AI devices", text: "Robots, drones, smart glasses and what runs on them.", status: "pending" },
    { id: "trade", label: "International trade", text: "Trade and direct sales channels between Australia, Hong Kong and Shanghai.", status: "pending" },
  ],
} as const;

export const platformAgency = {
  eyebrow: "03 / AgencyOne",
  title: "One sign-in for professionals.",
  body: "Professionals who work with several platforms are to sign in once, at AgencyOne. The sign-in at the top of this page opens when it is ready.",
} as const;

export const platformPartner = {
  eyebrow: "04 / Partner with a platform",
  title: "Three ways to work together.",
  cards: [
    { id: "franchise", label: "Franchise", text: "Run a place of your own under a platform that others already know." },
    { id: "integration", label: "Integration", text: "Put Ops into your own app and let it help your customers there." },
    { id: "operator", label: "Operator", text: "Look after a region or a community on one of the platforms." },
  ],
} as const;

export const platformCta = {
  title: "Which community do you serve?",
  label: "Contact",
  href: "/contact?from=platforms",
} as const;
