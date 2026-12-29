import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHero } from "@/components/PageHero";
import { ProductBlock } from "@/components/ProductBlock";
import { StepList } from "@/components/StepList";
import { MiniCards } from "@/components/MiniCards";
import { CaseCard } from "@/components/CaseCard";
import { CtaBand } from "@/components/CtaBand";
import { opsBlocks, opsCta, opsHero, opsHow, opsInPractice, OPS_ORDER, opsWho } from "@/content/ops";
import { getProduct } from "@/content/products";
import { caseForPerspective } from "@/content/cases";

export const metadata: Metadata = {
  title: "Ops — WEAI.solutions",
  description: "The Ops layer for human and AI teams: OPS.works, OpsRay and CipherRay.",
};

export default function OpsPage() {
  const practiceCase = caseForPerspective("ops");
  return (
    <>
      <SiteHeader current="ops" />
      <main>
        <PageHero hero={opsHero} status="in development" />

        {OPS_ORDER.map((id, i) => {
          const product = getProduct(id);
          const copy = opsBlocks.find((b) => b.id === id);
          if (!product || !copy) return null;
          return <ProductBlock key={id} product={product} copy={copy} flip={i % 2 === 1} band={i % 2 === 0} />;
        })}

        <section id="how" className="scroll-mt-16 border-b border-line">
          <div className="shell section">
            <p className="eyebrow">{opsHow.eyebrow}</p>
            <h2 className="t-h2 mt-5 max-w-3xl text-balance text-ink">{opsHow.title}</h2>
            <StepList steps={opsHow.steps} columns="sm:grid-cols-2 lg:grid-cols-3" />
          </div>
        </section>

        <section id="who" className="scroll-mt-16 border-b border-line bg-band">
          <div className="shell section">
            <p className="eyebrow">{opsWho.eyebrow}</p>
            <h2 className="t-h2 mt-5 max-w-3xl text-balance text-ink">{opsWho.title}</h2>
            <MiniCards cards={opsWho.cards} />
          </div>
        </section>

        {practiceCase ? (
          <section id="in-practice" className="border-b border-line">
            <div className="shell section">
              <p className="eyebrow">{opsInPractice.eyebrow}</p>
              <h2 className="t-h2 mt-5 text-ink">{opsInPractice.title}</h2>
              <div className="mt-8">
                <CaseCard item={practiceCase} perspective="ops" />
              </div>
            </div>
          </section>
        ) : null}

        <CtaBand title={opsCta.title} label={opsCta.label} href={opsCta.href} />
      </main>
      <SiteFooter current="ops" />
    </>
  );
}
