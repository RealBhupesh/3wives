import { PLANS } from "./plans";
import { ArrowLink, Heading, Section } from "./section";

export function PricingPreview() {
  return (
    <Section id="pricing">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Heading lead="Priced per relationship." rest="The first one is free." />
        <ArrowLink href="/pricing">Compare plans</ArrowLink>
      </div>
      <ul className="mt-10 grid border-y border-line max-md:divide-y max-md:divide-line md:mt-14 md:grid-cols-3 md:divide-x md:divide-line">
        {PLANS.map((plan) => (
          <li key={plan.id} className="py-7 md:px-7 md:first:pl-0">
            <p className="text-[20px] tracking-[-0.02em]">{plan.name}</p>
            <p className="lede mt-1">{plan.tagline}</p>
            <p className="mt-8 text-[32px] leading-none tracking-[-0.035em]">
              ${plan.price} <span className="text-[16px] tracking-[-0.01em] text-faint">a month</span>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
