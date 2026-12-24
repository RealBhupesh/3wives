"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useDemo } from "@/lib/store";
import type { Commander } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/controls";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PLANS, type Plan } from "./plans";

const PROVISION_STEPS = [
  "Verifying commander identity",
  "Allocating isolated namespaces",
  "Seeding vector memory stores",
  "Arming occasion protocol",
  "Calibrating conversational voice",
  "Running cross-context safety check",
];

function ProvisionDialog({
  plan,
  open,
  onOpenChange,
}: {
  plan: Plan | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        {/* Re-mounts on every opening so the sequence always starts clean. */}
        {plan ? <ProvisionRunner key={`${plan.id}-${String(open)}`} plan={plan} onClose={() => onOpenChange(false)} /> : null}
      </DialogContent>
    </Dialog>
  );
}

function ProvisionRunner({ plan, onClose }: { plan: Plan; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timers = PROVISION_STEPS.map((_, index) =>
      window.setTimeout(() => {
        setStep(index + 1);
        if (index === PROVISION_STEPS.length - 1) setDone(true);
      }, 380 + index * 420),
    );
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, []);

  return (
    <>
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <Sparkles className="size-4 text-accent" />
          {done ? "Workspace provisioned" : `Provisioning ${plan.name}`}
        </DialogTitle>
        <DialogDescription>
          {done
            ? "Three isolated contexts are online. The demo environment is ready for inspection."
            : "This takes about four seconds in production. In this demo, it is simulated."}
        </DialogDescription>
      </DialogHeader>

      <div className="rounded-md border border-line bg-ground p-3">
        <div className="flex items-center justify-between text-[12px]">
          <span className="text-faint">Provisioning sequence</span>
          <span className="tabular-nums text-muted">{Math.round((step / PROVISION_STEPS.length) * 100)}%</span>
        </div>
        <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-ink/[0.07]">
          <div
            className="h-full rounded-full bg-accent transition-all duration-500 ease-out"
            style={{ width: `${(step / PROVISION_STEPS.length) * 100}%` }}
          />
        </div>
        <div className="mt-3 space-y-1.5">
          {PROVISION_STEPS.map((label, index) => (
            <div key={label} className="flex items-center gap-2 text-[13px]">
              {index < step ? (
                <Check className="size-3.5 text-green" />
              ) : index === step ? (
                <Loader2 className="size-3.5 animate-spin text-accent" />
              ) : (
                <span className="size-3.5 rounded-full border border-line" />
              )}
              <span className={index < step ? "text-muted" : index === step ? "text-ink" : "text-faint"}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {done ? (
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button asChild className="sm:flex-1">
            <Link href="/dashboard" onClick={onClose}>
              Enter command center
              <ArrowRight />
            </Link>
          </Button>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      ) : (
        <p className="text-[12px] text-faint">
          No payment method required · demo data only
        </p>
      )}
    </>
  );
}

export function PricingCards() {
  const { updateCommander } = useDemo();
  const [annual, setAnnual] = useState(false);
  const [selected, setSelected] = useState<Plan | null>(null);
  const [open, setOpen] = useState(false);

  const choose = (plan: Plan) => {
    setSelected(plan);
    updateCommander({ plan: plan.id as Commander["plan"] });
    setOpen(true);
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
          <a href="mailto:enterprise@3wives.ai?subject=Enterprise%20relationship%20infrastructure">Contact sales</a>
        </Button>
      </div>

      <ProvisionDialog plan={selected} open={open} onOpenChange={setOpen} />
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

export function provisionToast() {
  toast.info("Demo environment — no billing occurs.");
}
