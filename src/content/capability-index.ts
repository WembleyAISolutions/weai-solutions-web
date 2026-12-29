/**
 * The Capability Index: twelve lines, their branches and the letters of each. The master
 * copy is the classification of the production line; this page repeats it. Set by the Owner on
 * 29 December 2026: no code is ever changed, removed or used again. New ones are added.
 */
export interface IndexBranch { letters: string; label: string; below?: readonly { letters: string; label: string }[] }
export interface IndexLine { letters: string; label: string; branches: readonly IndexBranch[] }

export const indexHero = {
  eyebrow: "WEAI · CAPABILITY INDEX",
  headline: "Every piece of work has its place.",
  lead:
    "Twelve lines, their branches, and one code that stays with a piece of work from the day it " +
    "comes in. Look up where yours belongs before you hand it in.",
  ctaPrimary: { label: "Find your line", href: "#lines" },
  ctaSecondary: { label: "Capabilities", href: "/capabilities" },
} as const;

export const indexCode = {
  eyebrow: "01 / The code",
  title: "Read it from left to right.",
  body: "The number is given when the work comes in and never changes. The last part is added only when everything has been checked.",
  parts: [
    { id: "line", code: "FNT", label: "Line", text: "Three capitals. FNT is FinTech." },
    { id: "branch", code: "TAx", label: "Branch", text: "Two capitals." },
    { id: "below", code: "Lnd", label: "Below it", text: "One capital. Left out where there is none." },
    { id: "kind", code: "SOP", label: "Kind", text: "SOP when it comes in, SKL when it is a skill." },
    { id: "number", code: "0001", label: "Number", text: "Counted for each line." },
    { id: "verified", code: "VED", label: "Verified", text: "Added at the very end." },
  ],
} as const;

export const indexSubmit = {
  eyebrow: "02 / Handing work in",
  title: "Look it up, have it checked, then hand it in.",
  body: "Work from outside comes in under an agreement, through the gateway, and passes the same checks as our own. This way is in development.",
  steps: [
    { id: "look", label: "Look up the code", text: "Find the line and the branch below, and put the code in front of the file name. A whole set can go in at once." },
    { id: "check", label: "First check by Ops", text: "Ops is to say at once whether the code fits and what the SOP still lacks." },
    { id: "mend", label: "Mend it, or let Ops do it", text: "Change it yourself, or have Ops put it in order for you as a paid service." },
    { id: "confirm", label: "Confirm and hand in", text: "Nothing goes in without your yes. Then you wait for the result." },
  ],
  link: { label: "Ask about handing work in", href: "/contact?from=capabilities" },
} as const;

export const indexStandard = {
  eyebrow: "03 / What an SOP has to hold",
  title: "One job, from its start to its end.",
  body: "Somebody else with the same things in hand has to reach the same result.",
  parts: [
    { label: "Job", text: "What gets done, in one sentence." },
    { label: "Use when", text: "What sets it off." },
    { label: "Not for", text: "What it leaves to others." },
    { label: "Needs", text: "What has to be there first." },
    { label: "Steps", text: "Numbered, each with who does it." },
    { label: "Result", text: "What is there at the end." },
    { label: "Pass check", text: "How to tell that it is right." },
    { label: "Stop and ask when", text: "Where a person has to decide." },
    { label: "Never", text: "What must not happen." },
    { label: "Sources", text: "Where the rules come from, with a date." },
    { label: "Not proved yet", text: "What nobody has tried so far." },
  ],
} as const;

export const indexLines = {
  eyebrow: "04 / The index",
  title: "Twelve lines and their branches.",
  body: "Version 1, set on 29 December 2026. A code that is set never changes. New branches are added as the work needs them.",
} as const;

export const INDEX_LINES: readonly IndexLine[] = [
  { letters: "FNT", label: "Finance (FinTech)", branches: [
    { letters: "TAx", label: "Tax", below: [{ letters: "Gst", label: "GST" }, { letters: "Bas", label: "BAS" }, { letters: "Inc", label: "Income tax" }, { letters: "Lnd", label: "Land tax" }, { letters: "Prl", label: "Payroll tax" }, { letters: "Fbt", label: "Fringe benefits" }, { letters: "Cgt", label: "Capital gains" }, { letters: "Stm", label: "Stamp duty" }] },
    { letters: "ACc", label: "Accounting", below: [{ letters: "Bkp", label: "Bookkeeping" }, { letters: "Rec", label: "Reconciliation" }, { letters: "Cls", label: "Closing" }] },
    { letters: "LOn", label: "Loans", below: [{ letters: "Hom", label: "Home loan" }, { letters: "Bzl", label: "Business loan" }, { letters: "Vhl", label: "Vehicle loan" }] },
    { letters: "PAy", label: "Payments", below: [{ letters: "Inv", label: "Invoices" }, { letters: "Rmd", label: "Reminders" }] },
    { letters: "SUp", label: "Superannuation" },
    { letters: "INs", label: "Insurance" },
    { letters: "BDg", label: "Budget" },
  ] },
  { letters: "PRP", label: "Property", branches: [
    { letters: "RNt", label: "Rent", below: [{ letters: "Tnt", label: "Tenant" }, { letters: "Ldl", label: "Landlord" }] },
    { letters: "BSl", label: "Buy and sell" },
    { letters: "RPr", label: "Repairs" },
    { letters: "RVt", label: "Renovation" },
    { letters: "CNc", label: "Council" },
    { letters: "OCp", label: "Owners corporation" },
    { letters: "MVe", label: "Moving" },
  ] },
  { letters: "HLT", label: "Health", branches: [
    { letters: "APp", label: "Appointments" },
    { letters: "MDc", label: "Medicines" },
    { letters: "RCd", label: "Records" },
    { letters: "AGd", label: "Aged care" },
    { letters: "DSb", label: "Disability" },
    { letters: "FTn", label: "Fitness" },
    { letters: "WLb", label: "Wellbeing" },
  ] },
  { letters: "PET", label: "Pets", branches: [
    { letters: "CRe", label: "Care" },
    { letters: "VEt", label: "Vet" },
    { letters: "BRd", label: "Boarding" },
    { letters: "WLk", label: "Walking" },
    { letters: "TRn", label: "Training" },
    { letters: "SUp", label: "Supplies" },
  ] },
  { letters: "EDU", label: "Education", branches: [
    { letters: "SCh", label: "School" },
    { letters: "TUt", label: "Tutoring", below: [{ letters: "Mth", label: "Mathematics" }, { letters: "Eng", label: "English" }, { letters: "Sci", label: "Science" }] },
    { letters: "EXm", label: "Exams" },
    { letters: "APl", label: "Applications" },
    { letters: "PRo", label: "Professional" },
    { letters: "LNg", label: "Languages" },
  ] },
  { letters: "BUS", label: "Business", branches: [
    { letters: "EMl", label: "Mail" },
    { letters: "CUs", label: "Customers" },
    { letters: "SLs", label: "Sales" },
    { letters: "ORd", label: "Orders" },
    { letters: "QTe", label: "Quotes" },
    { letters: "STk", label: "Stock" },
    { letters: "DLv", label: "Delivery" },
    { letters: "MKt", label: "Marketing" },
    { letters: "MTg", label: "Meetings" },
  ] },
  { letters: "PEO", label: "People", branches: [
    { letters: "FAm", label: "Family" },
    { letters: "FRd", label: "Friends" },
    { letters: "CMm", label: "Community" },
    { letters: "EVt", label: "Events" },
    { letters: "HRe", label: "Hiring" },
    { letters: "TEm", label: "Team" },
  ] },
  { letters: "TRV", label: "Travel", branches: [
    { letters: "ITn", label: "Itinerary" },
    { letters: "FLt", label: "Flights" },
    { letters: "STy", label: "Stays" },
    { letters: "CAr", label: "Car" },
    { letters: "VSa", label: "Visa" },
    { letters: "TKt", label: "Tickets" },
  ] },
  { letters: "SHP", label: "Shopping", branches: [
    { letters: "CMp", label: "Compare prices" },
    { letters: "GRc", label: "Groceries" },
    { letters: "HHd", label: "Household" },
    { letters: "ELc", label: "Electronics" },
    { letters: "CLo", label: "Clothing" },
    { letters: "RTn", label: "Returns" },
  ] },
  { letters: "FOD", label: "Food", branches: [
    { letters: "BKg", label: "Booking" },
    { letters: "RCp", label: "Recipes" },
    { letters: "TKw", label: "Takeaway" },
    { letters: "CTr", label: "Catering" },
    { letters: "WNe", label: "Wine" },
    { letters: "DTt", label: "Diet" },
  ] },
  { letters: "MDA", label: "Media", branches: [
    { letters: "STo", label: "Stories" },
    { letters: "VDo", label: "Video" },
    { letters: "MSc", label: "Music" },
    { letters: "PHt", label: "Photos" },
    { letters: "WRt", label: "Writing" },
    { letters: "CHn", label: "Channels" },
  ] },
  { letters: "LEG", label: "Legal", branches: [
    { letters: "CTr", label: "Contracts" },
    { letters: "LTr", label: "Letters" },
    { letters: "DSp", label: "Disputes" },
    { letters: "CPy", label: "Company" },
    { letters: "IPr", label: "Intellectual property" },
    { letters: "PRv", label: "Privacy" },
    { letters: "MGr", label: "Migration" },
    { letters: "WLl", label: "Wills" },
  ] },
];
