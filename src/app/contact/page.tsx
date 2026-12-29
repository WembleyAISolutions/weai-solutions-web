import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MiniCards } from "@/components/MiniCards";
import { Section } from "@/components/Section";
import { StatusTag } from "@/components/StatusTag";
import { StepList } from "@/components/StepList";
import { contactCompany, contactEngagement, contactOps } from "@/content/contact";
import { resolveAbout } from "@/lib/contact-validate";

export const metadata: Metadata = {
  title: "Contact — WEAI.solutions",
  description: "Contact at WEAI.solutions is to be a conversation with Ops. In development.",
};

type Search = Record<string, string | string[] | undefined>;

const first = (v: string | string[] | undefined): string | undefined => (Array.isArray(v) ? v[0] : v);

export default async function ContactPage({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams;
  const { about } = resolveAbout(first(sp.from), first(sp.product));

  return (
    <>
      <SiteHeader current="contact" />
      <main>
        <section className="border-b border-line">
          <div className="shell section">
            <p className="eyebrow mb-7 flex items-center gap-3">
              <span aria-hidden className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
              {contactOps.eyebrow}
              <StatusTag status="in development" />
            </p>
            <h1 className="t-h2 max-w-3xl text-balance text-ink">{contactOps.title}</h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-soft">{contactOps.lead}</p>
            {about ? (
              <p className="mt-6 text-sm text-ink-soft">
                {contactOps.about}: <span className="font-medium text-ink">{about}</span>
              </p>
            ) : null}
            <StepList steps={contactOps.steps} columns="lg:grid-cols-3" />
          </div>
        </section>

        <Section id="engagement" band eyebrow={contactEngagement.eyebrow} title={contactEngagement.title}>
          <MiniCards cards={contactEngagement.cards} />
        </Section>
        <Section id="company" {...contactCompany} />
      </main>
      <SiteFooter current="contact" />
    </>
  );
}
