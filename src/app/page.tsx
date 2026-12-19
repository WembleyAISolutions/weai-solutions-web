import { PRODUCTS } from "@/content/products";
import { NAV_ITEMS } from "@/content/nav";
import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { ExecutionLayer } from "@/components/ExecutionLayer";
import { WhyWEAI } from "@/components/WhyWEAI";
import { WhatWEAIDelivers } from "@/components/WhatWEAIDelivers";
import { DeliveryMap } from "@/components/DeliveryMap";
import { ReferenceSurfaces } from "@/components/ReferenceSurfaces";
import { Engagement } from "@/components/Engagement";
import { CapabilityIntake } from "@/components/CapabilityIntake";
import { DemoRequest } from "@/components/DemoRequest";
import { SiteFooter } from "@/components/SiteFooter";
import { IntakeProvider } from "@/components/IntakeContext";

export default function HomePage() {
  return (
    <IntakeProvider>
      <SiteHeader />
      <main>
        <Hero />
        <section className="border-b border-line bg-band">
          <div className="shell section">
            <p className="eyebrow">Explore WEAI</p>
            <h2 className="t-h2 mt-5 text-ink">Products and services</h2>
            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {NAV_ITEMS.filter(item => item.id !== "foundation").map(item => (
                <article key={item.id} id={item.id} className="card scroll-mt-28 p-6">
                  <h3 className="display text-2xl font-semibold text-ink">{item.label}</h3>
                  <ul className="mt-4 divide-y divide-line">
                    {PRODUCTS.filter(product => product.line === item.id).map(product => (
                      <li className="py-3" key={product.id}>
                        <details>
                          <summary className="cursor-pointer font-medium text-ink">{product.name}</summary>
                          {product.purpose && <p className="mt-2 text-sm text-ink-soft">{product.purpose}</p>}
                          <a className="mt-3 inline-block text-sm underline underline-offset-4" href="/contact">Ask about {product.name} →</a>
                        </details>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
        <ExecutionLayer />
        <WhyWEAI />
        <WhatWEAIDelivers />
        <DeliveryMap />
        <ReferenceSurfaces />
        <Engagement />
        <CapabilityIntake />
        <DemoRequest />
      </main>
      <SiteFooter />
    </IntakeProvider>
  );
}
