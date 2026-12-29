/**
 * Product records — the single source of product facts for every page.
 *
 * Rules (WEB-NAV-001 A3): unknown scalars are omitted; unknown lists are `[]`;
 * links are optional; never the string `TODO`. An unconfirmed `version` is omitted
 * and therefore not rendered. Ownership after the baseline: Ops owns the `ops`
 * records, Workforce owns `culmina`, Platforms owns the `platforms` records.
 * The record *types* have one implementation owner; page agents edit records only.
 *
 * `purpose` is filled only where existing public copy supports it; otherwise it is
 * the empty string until confirmed (components omit an empty purpose).
 */
export type Line = "foundation" | "ops" | "workforce" | "payments" | "platforms";

export interface Product {
  id: string;
  name: string; // public name, e.g. 'Culmina'
  line: Line;
  group?: string; // Platforms: industry / application domain
  purpose: string;
  intendedUser?: string;
  problem?: string; // Platforms: the customer problem, shown in the card
  version?: string; // public product version; omit when unconfirmed
  worksNow: string[]; // empty when unknown
  nextMilestone?: string; // no invented dates
  links?: { product?: string; demo?: string; github?: string };
  /** Real product screenshot under /public. Omitted until one exists — never a mock-up. */
  screenshot?: { src: string; alt: string };
}

export const PRODUCTS: readonly Product[] = [
  // Foundation-level record — exists for the version badge only.
  { id: "security-shield", name: "Security Shield", line: "foundation", purpose: "", worksNow: [] },

  // Ops — three parts (site map V1.2). CoStudio, OpsBot, MailOps, DomainOps and
  // WebOps belong to OpsRay and are listed there. No versions are confirmed;
  // `worksNow` stays empty until the Owner confirms each item.
  {
    id: "ops-works",
    name: "OPS.works",
    line: "ops",
    purpose:
      "One place to say what you need. It is designed to find the right line, ask before " +
      "it starts, and bring back finished work.",
    intendedUser: "Anyone who runs a household, a shop or a company largely alone.",
    problem:
      "Every tool wants to be learned. Every small job begins with finding out where to do " +
      "it, and at the end nobody remembers what was done.",
    worksNow: [],
  },
  {
    id: "opsray",
    name: "OpsRay",
    line: "ops",
    purpose:
      "The digital routing: connections between systems, mailboxes, domains and agents, so " +
      "that work reaches the place where it is done.",
    intendedUser: "Teams that use several AI tools and systems side by side.",
    problem:
      "Tools do not talk to each other. People carry work from one window to the next, and " +
      "the thread is lost on the way.",
    worksNow: [],
  },
  {
    id: "cipherray",
    name: "CipherRay",
    line: "ops",
    purpose:
      "Read-only checks on the certificates and keys a business relies on: what was observed, " +
      "what needs to change, and who can act.",
    intendedUser: "Companies whose websites and systems depend on certificates and keys.",
    problem:
      "Certificates end without warning. Rules for keys change, and nobody knows which of " +
      "their own are affected.",
    worksNow: [],
  },

  // Workforce
  {
    id: "culmina",
    name: "Culmina",
    line: "workforce",
    purpose:
      "The platform where people and AI take on projects together: enterprises bring problems, roles and budgets; " +
      "people, teams and AI capability bring verifiable supply. The platform connects " +
      "demand clarification, proactive matching, advisory work, hiring, project " +
      "delivery and continuing capability development.",
    intendedUser: "Enterprise, HR and department leads on the demand side; people, teams and AI operators on the supply side.",
    worksNow: [],
  },

  // Platforms
  {
    id: "drycleanone",
    name: "DryCleanOne",
    line: "platforms",
    purpose:
      "A physical service workflow spanning customer order tracking, store operations, " +
      "pricing, pickup, production, delivery, settlement, and audit.",
    worksNow: [],
  },
  {
    id: "taxend",
    name: "TaxEnd",
    line: "platforms",
    purpose:
      "A regulated professional workflow where calculations, explanations, human " +
      "responsibility, and compliance boundaries must remain inspectable.",
    worksNow: [],
  },
  { id: "millionproperty", name: "MillionProperty", line: "platforms", purpose: "", worksNow: [] },
  { id: "acapro", name: "ACAPRO", line: "platforms", purpose: "", worksNow: [] },
  { id: "storyone", name: "StoryOne", line: "platforms", purpose: "", worksNow: [] },
  { id: "agencyone", name: "AgencyOne", line: "platforms", purpose: "", worksNow: [] },
  { id: "skilltok", name: "SkillTok", line: "platforms", purpose: "", worksNow: [] },
  { id: "gocellar", name: "GoCellar", line: "platforms", purpose: "", worksNow: [] },
  { id: "godeliveryone", name: "GoDeliveryOne", line: "platforms", purpose: "", worksNow: [] },
  { id: "askposs", name: "AskPOSS", line: "platforms", purpose: "", worksNow: [] },
  { id: "cleansupply", name: "CleanSupply", line: "platforms", purpose: "", worksNow: [] },
];

export function getProduct(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((p) => p.id === id);
}

export function productsByLine(line: Line): Product[] {
  return PRODUCTS.filter((p) => p.line === line);
}
