/**
 * Workforce page copy (WEB-NAV-003). The Workforce page is the product page of
 * Culmina. Parts: Purpose · Three resource lines · Roles and work scenarios · Progress
 * and outcomes · Platform entry. How capability is made stands on /capabilities. Copy follows the public-copy rules: pain points and direction, nothing
 * claimed as running unless confirmed in the product record.
 */

export const workforceHero = {
  eyebrow: "WEAI · WORKFORCE",
  productId: "culmina",
  headline: "People and AI, matched to the work that actually needs doing.",
  lead:
    "Culmina is where a project comes in and a team is put together for it: people, AI, " +
    "or both. Digital work meets the physical world as it is, and real problems get " +
    "solved together.",
  ctaPrimary: { label: "How it works", href: "#purpose" },
  ctaSecondary: { label: "Contact", href: "/contact?from=workforce&product=culmina" },
} as const;

export const workforcePurpose = {
  eyebrow: "01 / Purpose",
  title: "Capacity without headcount; roles without losing accountability.",
  body:
    "Most organisations now have more work than people and more AI than they know " +
    "how to assign. Culmina treats the unit of value as the capability to complete " +
    "work — a person, a team, a human-AI combination — and keeps a named human " +
    "responsible for every outcome. It is not an HR suite and not an agent runtime.",
  entries: [
    {
      id: "find-people",
      label: "Find people",
      text: "Clarify an existing role or leadership need, then match verified supply to it.",
    },
    {
      id: "solve-problem",
      label: "Solve a problem",
      text: "Clarify a transition, product, operational or delivery issue; buy a bounded diagnosis or organise delivery directly.",
    },
  ],
  roles: [
    { id: "enterprise-lead", label: "Enterprise lead", text: "Strategy, transition goals, priorities, budget and business ownership." },
    { id: "hr-lead", label: "HR lead", text: "Role definition, capability verification, recruitment and development." },
    { id: "department-lead", label: "Department lead", text: "Requests people or problem resolution; defines requirements and acceptance." },
  ],
  rolesNote: "Three entry points, not three identity systems. One person may hold several across projects.",
} as const;

export const workforceSupply = {
  eyebrow: "02 / Three resource lines",
  title: "From HR to AIR, with capability added.",
  body:
    "Staffing used to mean finding people. A project now needs three things at once, and " +
    "each has to be trusted for different reasons. Claims, uploaded material and confirmed " +
    "evidence are kept apart, and a person confirms anything before it is shown outside.",
  cards: [
    { id: "hr", label: "HR — people and teams", text: "Roles, verification, hiring and development. What is shown is confirmed by the person." },
    { id: "air", label: "AIR — AI resources", text: "What an AI may do, who assigns it, and which named person answers for it." },
    { id: "sources", label: "Capability sources", text: "Checked capabilities, usable workflows and role packs, drawn from one supply." },
  ],
  link: { label: "How capability is made", href: "/capabilities" },
} as const;

export const workforceScenarios = {
  eyebrow: "03 / Roles and work scenarios",
  title: "A project comes in. The right team takes it on.",
  paths: [
    {
      id: "hiring",
      label: "Hiring and role placement",
      text: "Goals and role requirements → capability and availability checks → proactive invitation → interview or work sample → the buyer decides.",
    },
    {
      id: "diagnosis",
      label: "Diagnosis and decision plan",
      text: "Free triage → a bounded, paid diagnosis by a consultant working with AI → an English deliverable the buyer can take anywhere. 'Do not hire yet' is a valid answer.",
    },
    {
      id: "delivery",
      label: "Staged project delivery",
      text: "Brief → proposal from a person, a team or a human-AI combination → agreed arrangement → stages, evidence, acceptance, payment → the next stage or handover.",
    },
  ],
  rolePacksIntro:
    "Inside WEAI, the same model runs as operating role lines — each a job function " +
    "taken on under written instruction and human adjudication. They illustrate what " +
    "a role pack looks like in practice; they are not separate products.",
  rolePacks: [
    { group: "Business operations", items: ["RevenueOps", "CustomerOps", "SupplyOps", "FinanceOps"] },
    { group: "Leadership and product", items: ["ExecutiveOps", "ProductOps"] },
  ],
} as const;

export const workforceProgress = {
  eyebrow: "04 / Progress and outcomes",
  title: "Where Culmina stands.",
  direction: [
    { version: "1.0", text: "Enterprises bring problems, roles and budgets; the platform organises diagnosis, hiring or human-AI projects and records delivery and charging." },
    { version: "1.5", text: "Participants build capability through work: personally controlled methods, knowledge, AI configuration and portable evidence." },
    { version: "2.0", text: "Individuals, teams, human-AI combinations and AI-native capability take part in one work market — matching, delivery, income and reuse." },
  ],
  directionNote: "Direction, not dates. Versions appear on this page only once the Owner confirms them.",
  nonGoals: [
    "No payroll, attendance or leave; no global employment system",
    "No scraping of third-party CVs; no automatic hiring or rejecting",
    "No opaque personality or emotion scores",
    "No promise of guaranteed employment or income",
  ],
  nonGoalsLabel: "What it will not do",
} as const;

export const workforceEntry = {
  eyebrow: "05 / Platform entry",
  title: "Accounts, matching and delivery live inside Culmina — not on this site.",
  body:
    "This page explains the platform. When the platform destination is open, the " +
    "button below leads straight to it. Until then, the route in is a conversation.",
  enterLabel: "Open Culmina",
  contactLabel: "Talk to us about Culmina",
  contactHref: "/contact?from=workforce&product=culmina",
} as const;

export const workforceInPractice = {
  eyebrow: "06 / In practice",
  title: "How capability was assigned and used.",
} as const;

export const workforceCta = {
  title: "Have a role to fill, or a problem to solve?",
  label: "Contact",
  href: "/contact?from=workforce",
} as const;
