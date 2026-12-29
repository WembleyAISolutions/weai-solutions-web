import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { StepList } from "@/components/StepList";
import { INDEX_LINES, indexCode, indexHero, indexLines, indexStandard, indexSubmit } from "@/content/capability-index";

export const metadata: Metadata = {
  title: "Capability Index — WEAI.solutions",
  description: "Twelve lines of work, their branches, and the code that each piece of work carries.",
};

export default function CapabilityIndexPage() {
  return (
    <>
      <SiteHeader current="capabilities" />
      <main>
        <PageHero hero={indexHero} status="in development" />

        <Section id="code" band eyebrow={indexCode.eyebrow} title={indexCode.title} body={indexCode.body}>
          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
            {indexCode.parts.map((p) => (
              <div key={p.id} className="bg-paper-raised p-5">
                <dt>
                  <span className="block text-3xl font-semibold tracking-tight text-accent">{p.code}</span>
                  <span className="mt-3 block font-semibold text-ink">{p.label}</span>
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-soft">{p.text}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="submit" eyebrow={indexSubmit.eyebrow} title={indexSubmit.title} body={indexSubmit.body}>
          <StepList steps={indexSubmit.steps} columns="sm:grid-cols-2 lg:grid-cols-4" />
          <a href={indexSubmit.link.href} className="mt-6 inline-flex min-h-11 items-center text-sm font-medium text-accent hover:opacity-80">
            {indexSubmit.link.label} <span aria-hidden className="ml-1">→</span>
          </a>
        </Section>

        <Section id="standard" band eyebrow={indexStandard.eyebrow} title={indexStandard.title} body={indexStandard.body}>
          <dl className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {indexStandard.parts.map((p) => (
              <div key={p.label} className="border-t border-line py-4">
                <dt className="font-semibold text-ink">{p.label}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-soft">{p.text}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="lines" eyebrow={indexLines.eyebrow} title={indexLines.title} body={indexLines.body}>
          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            {INDEX_LINES.map((l) => (
              <section key={l.letters} id={l.letters.toLowerCase()} className="card scroll-mt-24 p-6">
                <h3 className="flex items-baseline gap-3">
                  <span className="text-2xl font-semibold tracking-tight text-accent">{l.letters}</span>
                  <span className="text-lg font-semibold text-ink">{l.label}</span>
                </h3>
                <ul className="mt-4 divide-y divide-line border-t border-line">
                  {l.branches.map((b) => (
                    <li key={b.letters} className="grid grid-cols-[3.25rem_minmax(0,1fr)] py-2.5">
                      <span className="font-mono text-sm leading-6 text-ink">{b.letters}</span>
                      <div>
                        <span className="text-ink">{b.label}</span>
                        {b.below ? (
                          <ul className="mt-1.5 grid gap-x-4 gap-y-1 sm:grid-cols-2">
                            {b.below.map((s) => (
                              <li key={s.letters} className="text-sm text-ink-soft">
                                <span className="mr-2 inline-block w-8 font-mono text-ink">{s.letters}</span>
                                {s.label}
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Section>
      </main>
      <SiteFooter current="capabilities" />
    </>
  );
}
