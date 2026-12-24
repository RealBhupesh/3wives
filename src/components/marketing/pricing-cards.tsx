"use client";

import { useState } from "react";
import Link from "next/link";
import { useDemo } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/controls";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PLANS, type Plan } from "./plans";

export function PricingCards() {
  const { updateAccount } = useDemo();
  const [annual, setAnnual] = useState(false);
  const [selected, setSelected] = useState<Plan | null>(null);

  const choose = (plan: Plan) => {
    setSelected(plan);
    updateAccount({ plan: plan.id });
  };

  return (
    <div>
      <div className="rounded-xl bg-stone p-3 md:p-9">
        <div className="flex flex-wrap items-center justify-between gap-4 max-md:p-2">
          <h2 className="heading">Plans</h2>
          <label className="flex items-center gap-2.5 text-[14px]">
            <Switch checked={annual} onCheckedChange={setAnnual} aria-label="Bill annually" />
            Annual billing, save 20%
          </label>
        </div>

        <div className="mt-7 grid gap-4 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const price = annual ? plan.annual : plan.price;
            return (
              <div key={plan.id} id={plan.id} className="flex scroll-mt-24 flex-col rounded-md border border-line-strong bg-ground p-6">
                <h3 className="text-[24px] tracking-[-0.03em] text-muted">{plan.name}</h3>
                <p className="mt-7 text-[48px] leading-none tracking-[-0.05em]">
                  ${price}
                  <span className="text-[15px] tracking-normal text-muted">/mo</span>
                </p>
                <p className="mt-3 text-[14px] text-muted">{plan.price === 0 ? "No card required" : annual ? `$${price * 12} billed annually` : "Billed monthly"}</p>
                <div className="mt-6 flex-1 border-t border-line-strong pt-6">
                  <p className="text-[16px]">{plan.tagline}</p>
                  <ul className="mt-3.5 space-y-2 text-[14px] leading-[1.35] text-muted">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-3">
                        <span className="mt-[7px] size-[3px] shrink-0 rounded-full bg-ink" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <Button onClick={() => choose(plan)} variant={plan.recommended ? "default" : "outline"} className="mt-8 w-full">
                  {plan.cta}
                </Button>
              </div>
            );
          })}
        </div>

        <div id="enterprise" className="mt-4 flex scroll-mt-24 flex-col items-start justify-between gap-5 rounded-md border border-line-strong bg-ground p-6 md:flex-row md:items-center">
          <div>
            <h3 className="text-[24px] tracking-[-0.03em]">Enterprise</h3>
            <p className="lede mt-1.5 max-w-[560px]">For four or more relationships. Your own private deployment and a team that knows your calendar.</p>
          </div>
          <Button asChild variant="outline">
            <a href="mailto:enterprise@3wives.ai?subject=3Wives%20Enterprise">Contact sales</a>
          </Button>
        </div>
      </div>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-[400px]">
          <DialogHeader>
            <DialogTitle>The demo is now on {selected?.name}</DialogTitle>
            <DialogDescription>
              Nothing was charged. The demo comes with three fictional relationships already set up, so you can look around.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-1 flex flex-wrap gap-2">
            <Button asChild>
              <Link href="/dashboard">Open the demo</Link>
            </Button>
            <Button variant="outline" onClick={() => setSelected(null)}>
              Stay here
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function PricingFinePrint() {
  return (
    <p className="mt-5 text-[14px] leading-relaxed text-faint">
      Every plan keeps relationships fully apart. This is a product demo, so nothing is charged and no messages are sent.
    </p>
  );
}
