/** Payments page copy (site map V1.2). A direction, not a service. */
export const paymentsHero = {
  eyebrow: "WEAI · PAYMENTS",
  headline: "Many small payments, one clear record.",
  lead:
    "The same small transactions come back every day, across platforms and currencies, and " +
    "somebody has to match them by hand. This page shows where WEAI is going with that. " +
    "Nothing here is open to customers.",
  ctaPrimary: { label: "See the direction", href: "#internal-first" },
  ctaSecondary: { label: "Contact", href: "/contact?from=payments" },
} as const;

export const paymentsInternal = {
  eyebrow: "01 / Internal first",
  title: "It starts with our own platforms.",
  body: "The first users are to be the platforms of our own group, connected to our own bank. There are no outside customers.",
} as const;

export const paymentsSlots = {
  eyebrow: "02 / What it covers",
  title: "Three parts.",
  slots: [
    { id: "transactions", label: "Transactions", text: "Across platforms, in several currencies, and from one party to another.", status: "in development" },
    { id: "payroll", label: "Payroll", text: "Pay runs with superannuation and the shares that go with them.", status: "in development" },
    { id: "region", label: "Region", text: "Rules and licences differ from place to place. The region decides which ones apply.", status: "pending" },
  ],
} as const;

export const paymentsDirection = {
  eyebrow: "03 / Direction",
  title: "Our own ecosystem first. Outward only once it has proved itself.",
} as const;

export const paymentsCta = {
  title: "Do you match payments by hand every week?",
  label: "Contact",
  href: "/contact?from=payments",
} as const;
