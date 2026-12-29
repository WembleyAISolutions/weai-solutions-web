import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CtaBand } from "@/components/CtaBand";
import { MiniCards } from "@/components/MiniCards";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { SlotCards } from "@/components/SlotCards";
import { platformAgency, platformCta, platformHero, platformPartner, platformServices, platformTrade } from "@/content/platforms";

export const metadata: Metadata = {
  title: "Platforms — WEAI.solutions",
  description: "Service platforms, AI products and the ways to work with them.",
};

export default function PlatformPage() {
  return (
    <>
      <SiteHeader current="platforms" />
      <main>
        <PageHero hero={platformHero} status="pending" />
        <Section id="services" band eyebrow={platformServices.eyebrow} title={platformServices.title}>
          <SlotCards slots={platformServices.slots} columns="sm:grid-cols-2" />
        </Section>
        <Section id="products" eyebrow={platformTrade.eyebrow} title={platformTrade.title}>
          <SlotCards slots={platformTrade.slots} />
        </Section>
        <Section id="agencyone" band {...platformAgency} />
        <Section id="partner" eyebrow={platformPartner.eyebrow} title={platformPartner.title}>
          <MiniCards cards={platformPartner.cards} />
        </Section>
        <CtaBand title={platformCta.title} label={platformCta.label} href={platformCta.href} />
      </main>
      <SiteFooter current="platforms" />
    </>
  );
}
