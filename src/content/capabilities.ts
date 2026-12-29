/**
 * Capabilities page copy (site map V1.2): the production line of WEAI. Working
 * texts are never shown. Nothing here is offered as finished.
 */
export const capabilitiesHero = {
  eyebrow: "WEAI · CAPABILITIES",
  headline: "The production line of WEAI.",
  lead:
    "A real piece of work goes in, written down step by step. A checked, labelled skill comes " +
    "out. The same way for every skill, so that each part fits the next.",
  ctaPrimary: { label: "Follow the line", href: "#line" },
  ctaSecondary: { label: "Contact", href: "/contact?from=capabilities" },
} as const;

export const capabilitiesLine = {
  eyebrow: "01 / The production line",
  title: "One direction, from the written work to the catalogue.",
  body:
    "The line only produces. It takes no orders and runs no jobs: work is taken on and managed " +
    "under contract in the runtime.",
  link: { label: "Runtime, in Foundation", href: "/foundation#runtime" },
  steps: [
    { id: "sop", label: "SOP goes in", text: "The work as it is really done, with the places where a person decides." },
    { id: "quality", label: "Quality is raised", text: "Read by somebody other than the writer. Gaps are closed, loose words made precise." },
    { id: "skill", label: "Skill is made", text: "A standard part with a clear input, a clear result and clear limits." },
    { id: "verified", label: "Verified", text: "Run again and again on made-up cases, then certified with a version and a date." },
    { id: "catalogue", label: "Into the catalogue", text: "One product catalogue for finished parts, and nothing else in it." },
  ],
} as const;

export const capabilitiesGate = {
  eyebrow: "02 / One gate for everybody",
  title: "Our own work and the work of others pass the same gate.",
  body:
    "Nothing enters the catalogue without it, whoever made it. One standard is what makes parts " +
    "safe to use and lets them mesh like gears.",
} as const;

export const capabilitiesAxes = {
  eyebrow: "03 / Main axis and side axes",
  title: "Ops calls. Twelve lines supply.",
  body: "Ops is the main axis. Around it stand twelve lines, and each of them runs the same way, from SOP to skill.",
  main: "Ops",
  mainText: "The main axis. It calls the skill that a job needs.",
  link: { label: "Open the Capability Index", href: "/capability-index" },
  lines: ["Finance", "Property", "Health", "Pets", "Education", "Business", "People", "Travel", "Shopping", "Food", "Media", "Legal"],
} as const;

export const capabilitiesOut = {
  eyebrow: "04 / What comes out",
  title: "Skills and Ops.",
  slots: [
    {
      id: "skills",
      label: "Skills",
      text: "Standard parts. One skill, one job, verified and labelled. They are to be called through SkillTok.",
      status: "in development",
      link: { label: "Ask about skills", href: "/contact?from=capabilities&product=skilltok" },
    },
    {
      id: "ops",
      label: "Ops",
      text: "Skills put together to finish a whole job. OPS.works is where people will see them at work.",
      status: "in development",
      link: { label: "See Ops", href: "/ops" },
    },
  ],
} as const;

export const capabilitiesFlywheel = {
  eyebrow: "05 / The flywheel",
  title: "Each round makes the next one better.",
  steps: [
    { id: "use", label: "More use", text: "More people bring more real work." },
    { id: "sops", label: "More SOPs", text: "Real work is written down, not imagined." },
    { id: "better", label: "Better skills", text: "Each skill is improved from what the work showed." },
    { id: "again", label: "More use", text: "Better skills are used more. The wheel turns on." },
  ],
} as const;

export const capabilitiesCta = {
  title: "Which piece of work do you do again and again?",
  label: "Contact",
  href: "/contact?from=capabilities",
} as const;
