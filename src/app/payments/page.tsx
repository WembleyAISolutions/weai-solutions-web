import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { SlotCards } from "@/components/SlotCards";
import { paymentsCta, paymentsDirection, paymentsHero, paymentsInternal, paymentsSlots } from "@/content/payments";

export const metadata: Metadata = {
  title: "Payments — WEAI.solutions",
  description: "The direction of WEAI's internal payment layer. Not a service that is open to customers.",
};

export default function PaymentsPage() {
  return (
    <>
      <SiteHeader current="payments" />
      <main>
        <PageHero hero={paymentsHero} status="pending" />
        <Section id="internal-first" band {...paymentsInternal} />
        <Section id="covers" eyebrow={paymentsSlots.eyebrow} title={paymentsSlots.title}>
          <SlotCards slots={paymentsSlots.slots} />
        </Section>
        <Section id="direction" band {...paymentsDirection} />
        <CtaBand title={paymentsCta.title} label={paymentsCta.label} href={paymentsCta.href} />
      </main>
      <SiteFooter current="payments" />
    </>
  );
}
