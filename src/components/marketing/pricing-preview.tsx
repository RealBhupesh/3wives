import { PLANS } from "./plans";
import { ActionLink, Section, SectionHead } from "./section";

export function PricingPreview() {
  return (
    <Section id="pricing">
      <div className="grid gap-x-12 gap-y-10 rounded-xl bg-stone p-5 md:p-9 lg:grid-cols-[5fr_7fr]">
        <SectionHead title="Priced per relationship" body="The first one is free. Add another when life gets complicated.">
          <ActionLink href="/pricing" arrow>
            Compare plans
          </ActionLink>
        </SectionHead>
        <ul className="grid gap-3 sm:grid-cols-3">
          {PLANS.map((plan) => (
            <li key={plan.id} className="flex flex-col rounded-md border border-line-strong bg-ground p-5">
              <p className="text-[20px] tracking-[-0.03em] text-muted">{plan.name}</p>
              <p className="mt-6 text-[40px] leading-none tracking-[-0.05em]">
                ${plan.price}
                <span className="text-[14px] tracking-normal text-muted">/mo</span>
              </p>
              <p className="mt-4 text-[14px] leading-[1.35] text-muted">{plan.tagline}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
