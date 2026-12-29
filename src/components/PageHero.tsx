import { StatusTag, type SlotStatus } from "./StatusTag";

/** Opening section shared by the pages of a line. */
export function PageHero({
  hero,
  status = "available",
}: {
  hero: {
    readonly eyebrow: string;
    readonly headline: string;
    readonly lead: string;
    readonly ctaPrimary: { readonly label: string; readonly href: string };
    readonly ctaSecondary: { readonly label: string; readonly href: string };
  };
  status?: SlotStatus;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div aria-hidden className="grid-backdrop pointer-events-none absolute inset-0 opacity-60" />
      <div className="shell relative pb-20 pt-20 sm:pb-28 sm:pt-28">
        <p className="eyebrow mb-7 flex items-center gap-3">
          <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-accent" />
          {hero.eyebrow}
          <StatusTag status={status} />
        </p>
        <h1 className="t-display max-w-4xl text-balance text-ink">{hero.headline}</h1>
        <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-ink-soft sm:text-xl">{hero.lead}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={hero.ctaPrimary.href}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-base font-medium text-paper-raised transition-opacity hover:opacity-90"
          >
            {hero.ctaPrimary.label}
            <span aria-hidden>↓</span>
          </a>
          <a
            href={hero.ctaSecondary.href}
            className="inline-flex items-center justify-center rounded-full border border-line-strong px-6 py-3 text-base font-medium text-ink transition-colors hover:bg-paper-raised"
          >
            {hero.ctaSecondary.label}
          </a>
        </div>
      </div>
    </section>
  );
}
