/**
 * Site navigation (site map V1.2). Top-level pages are Foundation · Capabilities · Ops ·
 * Workforce · Payments · Platforms. Contact is the button on the right. Pages that have not shipped yet are rendered
 * as forthcoming, non-link labels — never as placeholder routes.
 */
export type PageId = "foundation" | "capabilities" | "ops" | "workforce" | "payments" | "platforms";

export interface NavItem {
  id: PageId;
  label: string;
  /** Route once the page ships; omitted while the page is forthcoming. */
  href?: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: "foundation", label: "Foundation", href: "/foundation" },
  { id: "capabilities", label: "Capabilities", href: "/capabilities" },
  { id: "ops", label: "Ops", href: "/ops" },
  { id: "workforce", label: "Workforce", href: "/workforce" },
  { id: "payments", label: "Payments", href: "/payments" },
  { id: "platforms", label: "Platforms", href: "/platforms" },
] as const;

export const NAV_CONTACT = { id: "contact", label: "Contact", href: "/contact" } as const;

export const FORTHCOMING_LABEL = "forthcoming";

/** AgencyOne, the shared sign-in. No address is confirmed, so the button is shown and stays off. */
export const NAV_SIGN_IN = { label: "Sign in", note: "AgencyOne, in development" } as const;

export const GITHUB_ORG = {
  label: "GitHub",
  href: "https://github.com/WembleyAISolutions",
} as const;

/** Page labels used wherever a known page id is resolved to its public name. */
export const PAGE_NAMES: Record<PageId, string> = {
  foundation: "Foundation",
  capabilities: "Capabilities",
  ops: "Ops",
  workforce: "Workforce",
  payments: "Payments",
  platforms: "Platforms",
};

export function isPageId(value: string | undefined): value is PageId {
  return value !== undefined && Object.hasOwn(PAGE_NAMES, value);
}
