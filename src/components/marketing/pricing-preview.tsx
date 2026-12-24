import { ArrowLink, SectionHeading } from "./section";
import { PricingCards, PricingFinePrint } from "./pricing-cards";

export function PricingPreview() {
  return (
    <section id="pricing" className="scroll-mt-16 py-16 md:py-24">
      <div className="container-page">
        <SectionHeading
          title="Simple pricing, per relationship."
          description="Priced per identity, not per message. Every plan includes full context isolation."
          action={<ArrowLink href="/pricing">Compare plans</ArrowLink>}
        />
        <div className="mt-10">
          <PricingCards />
          <PricingFinePrint />
        </div>
      </div>
    </section>
  );
}
