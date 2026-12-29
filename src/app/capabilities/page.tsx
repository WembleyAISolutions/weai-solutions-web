import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { SlotCards } from "@/components/SlotCards";
import { StepList } from "@/components/StepList";
import {
  capabilitiesAxes,
  capabilitiesCta,
  capabilitiesFlywheel,
  capabilitiesGate,
  capabilitiesHero,
  capabilitiesLine,
  capabilitiesOut,
} from "@/content/capabilities";

export const metadata: Metadata = {
  title: "Capabilities — WEAI.solutions",
  description: "The production line of WEAI: from written work to verified skills, on twelve lines.",
};

export default function CapabilitiesPage() {
  return (
    <>
      <SiteHeader current="capabilities" />
      <main>
        <PageHero hero={capabilitiesHero} status="in development" />

        <Section id="line" band {...pick(capabilitiesLine)}>
          <a href={capabilitiesLine.link.href} className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-accent hover:opacity-80">
            {capabilitiesLine.link.label} <span aria-hidden className="ml-1">→</span>
          </a>
          <StepList steps={capabilitiesLine.steps} columns="sm:grid-cols-2 lg:grid-cols-5" />
        </Section>

        <Section id="gate" {...pick(capabilitiesGate)} />

        <Section id="axes" band {...pick(capabilitiesAxes)}>
          <div className="mt-12 rounded-2xl bg-ink p-6 sm:flex sm:items-baseline sm:gap-6">
            <h3 className="t-h3 text-paper">{capabilitiesAxes.main}</h3>
            <p className="mt-1 text-sm leading-relaxed text-paper/80 sm:mt-0">{capabilitiesAxes.mainText}</p>
          </div>
          <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {capabilitiesAxes.lines.map((l) => (
              <li key={l} className="card px-5 py-4 font-medium text-ink">{l}</li>
            ))}
          </ul>
          <a href={capabilitiesAxes.link.href} className="mt-6 inline-flex min-h-11 items-center text-sm font-medium text-accent hover:opacity-80">
            {capabilitiesAxes.link.label} <span aria-hidden className="ml-1">→</span>
          </a>
        </Section>

        <Section id="out" eyebrow={capabilitiesOut.eyebrow} title={capabilitiesOut.title}>
          <SlotCards slots={capabilitiesOut.slots} columns="lg:grid-cols-2" />
        </Section>

        <Section id="flywheel" band eyebrow={capabilitiesFlywheel.eyebrow} title={capabilitiesFlywheel.title}>
          <StepList steps={capabilitiesFlywheel.steps} columns="sm:grid-cols-2 lg:grid-cols-4" />
        </Section>

        <CtaBand title={capabilitiesCta.title} label={capabilitiesCta.label} href={capabilitiesCta.href} />
      </main>
      <SiteFooter current="capabilities" />
    </>
  );
}

const pick = (c: { eyebrow: string; title: string; body: string }) => ({ eyebrow: c.eyebrow, title: c.title, body: c.body });
