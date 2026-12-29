import type { PageId } from "./nav";

/**
 * The Ops guide on every page. For now it is a signpost: fixed words and links,
 * no model behind it, and it says so. The Ops guide of OPS.works takes its place
 * when it is ready.
 */
export const guide = {
  button: "Ops guide",
  title: "What are you looking for?",
  note: "Fixed answers for now. The talking guide is in development.",
  ways: [
    { page: "foundation", ask: "Can I rely on it?" },
    { page: "capabilities", ask: "How are your skills made?" },
    { page: "ops", ask: "Who can do the work for me?" },
    { page: "workforce", ask: "I have a project and need a team" },
    { page: "payments", ask: "How do you deal with payments?" },
    { page: "platforms", ask: "Which platforms are there?" },
  ] satisfies readonly { page: PageId; ask: string }[],
  contact: { label: "Write to us", href: "/contact" },
} as const;
