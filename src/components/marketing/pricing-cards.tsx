"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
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
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Switch checked={annual} onCheckedChange={setAnnual} aria-label="Bill annually" />
          <span className="text-[15px]">Annual billing</span>
          <span className="text-[14px] text-green">
            Save 20%
          </span>
        </div>
        <p className="text-[14px] text-faint">Prices in USD</p>
      </div>

      <div className="mt-6 grid border-t border-line max-lg:divide-y max-lg:divide-line lg:grid-cols-3 lg:divide-x lg:divide-line">
        {PLANS.map((plan) => {
          const price = annual ? plan.annual : plan.price;
          return (
            <div key={plan.id} id={plan.id} className="flex scroll-mt-24 flex-col py-8 lg:px-7 lg:first:pl-0 lg:last:pr-0">
              <h3 className="text-[24px] tracking-[-0.025em]">{plan.name}</h3>
              <p className="lede mt-1">{plan.tagline}</p>
              <p className="mt-10 text-[42px] leading-none tracking-[-0.04em] tabular-nums">
                ${price} <span className="text-[16px] tracking-[-0.01em] text-faint">a month</span>
              </p>
              <p className="mt-2 text-[14px] text-faint">
                {plan.price === 0 ? "No card required" : annual ? `$${price * 12} billed annually` : "Billed monthly"}
              </p>
              <Button
                onClick={() => choose(plan)}
                variant={plan.recommended ? "default" : "outline"}
                size="lg"
                className="mt-6 w-full rounded-full font-normal"
              >
                {plan.cta}
              </Button>
              <ul className="mt-7 space-y-2.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-[15px] leading-snug">
                    <Check className="mt-0.5 size-4 shrink-0 text-faint" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div
        id="enterprise"
        className="flex scroll-mt-24 flex-col items-start justify-between gap-4 border-y border-line py-8 sm:flex-row sm:items-center"
      >
        <div>
          <h3 className="text-[24px] tracking-[-0.025em]">Enterprise</h3>
          <p className="lede mt-1 max-w-[560px]">
            For four or more relationships. Your own private deployment and a team that knows your calendar.
          </p>
        </div>
        <Button asChild variant="outline" size="lg" className="rounded-full font-normal">
          <a href="mailto:enterprise@3wives.ai?subject=3Wives%20Enterprise">Contact sales</a>
        </Button>
      </div>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-[400px]">
          <DialogHeader>
            <DialogTitle>The demo is now on {selected?.name}</DialogTitle>
            <DialogDescription>
              Nothing was charged. The demo comes with three fictional relationships already set up, so you can look around.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-1 flex gap-2">
            <Button asChild className="rounded-full font-normal">
              <Link href="/dashboard">Open the demo</Link>
            </Button>
            <Button variant="outline" className="rounded-full font-normal" onClick={() => setSelected(null)}>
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
