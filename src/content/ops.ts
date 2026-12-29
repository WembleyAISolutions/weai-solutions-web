/**
 * Ops page copy (site map V1.2). Three parts of equal weight: OPS.works, OpsRay,
 * CipherRay. What OpsRay and CipherRay are is defined in their own repositories.
 * CoStudio, OpsBot, MailOps, DomainOps and WebOps belong to OpsRay. Copy states
 * pain points and direction, never mechanism.
 */
export const opsHero = {
  eyebrow: "WEAI · OPS",
  headline: "The Ops layer for human and AI teams.",
  lead:
    "Three parts, side by side. OPS.works does the work you ask for. OpsRay connects the " +
    "systems behind it. CipherRay checks the keys and certificates it all depends on.",
  ctaPrimary: { label: "See the three parts", href: "#ops-works" },
  ctaSecondary: { label: "Contact", href: "/contact?from=ops" },
} as const;

/** Product ids in display order. */
export const OPS_ORDER = ["ops-works", "opsray", "cipherray"] as const;

export interface OpsBlockCopy {
  readonly id: (typeof OPS_ORDER)[number];
  readonly number: string;
  /** Short role word shown with the eyebrow. */
  readonly role: string;
  /** Direction: what WEAI is building here. Planned until the record says otherwise. */
  readonly direction: readonly string[];
  /** Products that belong to this part: name and one sentence each. */
  readonly parts?: readonly { readonly name: string; readonly text: string }[];
  readonly enquireLabel: string;
}

export const opsBlocks: readonly OpsBlockCopy[] = [
  {
    id: "ops-works",
    number: "01",
    role: "Does the work",
    direction: [
      "Say it in your own words; Ops finds the right line among twelve",
      "See the time and the cost before anything starts, then say yes or no",
      "Work that matters stops and waits for you",
      "What was done stays where you can find it again",
    ],
    enquireLabel: "Enquire about OPS.works",
  },
  {
    id: "opsray",
    number: "02",
    role: "Digital routing",
    direction: [
      "Connect systems, models and agents that cannot reach each other today",
      "Pass a piece of work on without losing its thread",
      "Keep the record of where it came from and where it went",
    ],
    parts: [
      { name: "CoStudio", text: "Engineering work by several agents, with independent review and evidence." },
      { name: "OpsBot", text: "One panel for signals, approvals waiting for a person, and status." },
      { name: "MailOps", text: "One view across many mailboxes. Nothing is sent without approval." },
      { name: "DomainOps", text: "Domain, DNS and certificate checks with explanations. In design." },
      { name: "WebOps", text: "In design." },
    ],
    enquireLabel: "Enquire about OpsRay",
  },
  {
    id: "cipherray",
    number: "03",
    role: "Keys and certificates",
    direction: [
      "See which certificates and keys are in use and what a coming rule means for them",
      "Get the finding explained, with the person who can act on it",
      "Your secrets stay with you. CipherRay holds none",
    ],
    enquireLabel: "Enquire about CipherRay",
  },
];

export const opsHow = {
  eyebrow: "04 / How it works",
  title: "From a request to a result that a person has checked.",
  steps: [
    { id: "ask", label: "Ask", text: "A person says what is needed, or a signal comes in." },
    { id: "plan", label: "Plan", text: "The work is laid out in steps, with what it will take." },
    { id: "agree", label: "Agree", text: "A person says yes before it starts." },
    { id: "work", label: "Work", text: "The steps are carried out within that agreement." },
    { id: "check", label: "Check", text: "The result is compared with what was asked." },
    { id: "learn", label: "Learn", text: "What went wrong improves the next run." },
  ],
} as const;

export const opsWho = {
  eyebrow: "05 / Who it is for",
  title: "People who run things themselves.",
  cards: [
    { id: "founders", label: "Founders", text: "One person, many roles, and no time for another tool." },
    { id: "owners", label: "Owner-led companies", text: "The owner decides. The routine around the decision is what takes the day." },
    { id: "engineers", label: "Small engineering teams", text: "Several AI tools in use, and nobody who sees all of them at once." },
  ],
} as const;

export const opsInPractice = { eyebrow: "06 / In practice", title: "How work was done." } as const;

export const opsCta = {
  title: "What takes your time every week?",
  label: "Contact",
  href: "/contact?from=ops",
} as const;

export const opsLabels = {
  pain: "The pain",
  direction: "Direction",
  planned: "planned",
  worksNow: "Works now",
  next: "Next",
  parts: "Belongs here",
  openProduct: "Open",
  watchDemo: "Watch demo",
} as const;
