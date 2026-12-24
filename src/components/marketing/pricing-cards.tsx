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
import { cn } from "@/lib/utils";

export type PlanId = "monogamy" | "dual" | "triple";

export interface Plan {
  id: PlanId;
  name: string;
  price: number;
  annual: number;
  tagline: string;
  description: string;
  features: string[];
  cta: string;
  recommended?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: "monogamy",
    name: "Solo",
    price: 0,
    annual: 0,
    tagline: "For one relationship, kept with care.",
    description: "A private space for one relationship, with memory, reminders and drafting.",
    features: [
      "1 isolated relationship namespace",
      "250 memory vectors",
      "Anniversary + birthday tracking",
      "Standard response latency",
      "Community support",
    ],
    cta: "Start free",
  },
  {
    id: "dual",
    name: "Duo",
    price: 19,
    annual: 15,
    tagline: "For two relationships, fully separate.",
    description: "Two isolated spaces, shared scheduling intelligence, and conflict prevention.",
    features: [
      "2 isolated namespaces",
      "5,000 memory vectors",
      "Collision prevention engine",
      "Gift intelligence",
      "Emotional state model",
      "Priority draft generation",
    ],
    cta: "Choose Duo",
  },
  {
    id: "triple",
    name: "Trio",
    price: 49,
    annual: 39,
    tagline: "For three relationships, with every safeguard.",
    description: "The complete platform. Three isolated spaces, priority support, and the incident center.",
    features: [
      "3 isolated namespaces",
      "Unlimited memory vectors (fair use)",
      "Collision prevention + resolution",
      "Incident center with damage control",
      "Gift optimizer across 3 budgets",
      "p50 inference under 300ms",
      "Dedicated isolation cluster",
    ],
    cta: "Start Trio",
    recommended: true,
  },
];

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
          <span className="text-[14px] font-medium text-green">
            Save 20%
          </span>
        </div>
        <p className="text-[14px] text-faint">Prices in USD. Demo environment, nothing is charged.</p>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {PLANS.map((plan) => {
          const price = annual ? plan.annual : plan.price;
          return (
            <div
              key={plan.id}
              id={plan.id}
              className={cn(
                "flex scroll-mt-24 flex-col rounded-lg border bg-surface p-6",
                plan.recommended ? "border-ink shadow-[inset_0_0_0_1px_var(--color-ink)]" : "border-line-strong",
              )}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-[18px] font-semibold tracking-[-0.02em]">{plan.name}</h3>
                {plan.recommended && (
                  <span className="rounded-full bg-ink px-2.5 py-0.5 text-[13px] font-medium text-white">Most chosen</span>
                )}
              </div>
              <p className="mt-1 text-[15px] leading-snug text-muted">{plan.tagline}</p>
              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="text-[44px] font-semibold leading-none tracking-[-0.045em] tabular-nums">${price}</span>
                <span className="text-[15px] text-muted">/month</span>
              </div>
              <p className="mt-2 text-[14px] text-faint">
                {annual
                  ? plan.price === 0
                    ? "Free forever"
                    : `$${price * 12} billed annually`
                  : plan.price === 0
                    ? "No card required"
                    : "Billed monthly"}
              </p>

              <Button
                onClick={() => choose(plan)}
                variant={plan.recommended ? "default" : "outline"}
                size="lg"
                className="mt-6 w-full"
              >
                {plan.cta}
              </Button>

              <ul className="mt-6 space-y-3 border-t border-line pt-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-[15px] leading-snug">
                    <Check className="mt-0.5 size-4 shrink-0 text-green" />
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
        className="mt-4 flex scroll-mt-24 flex-col items-start justify-between gap-4 rounded-lg border border-line-strong p-6 sm:flex-row sm:items-center"
      >
        <div>
          <h3 className="text-[18px] font-semibold tracking-[-0.02em]">Enterprise</h3>
          <p className="mt-1 max-w-[620px] text-[15px] leading-relaxed text-muted">
            For four or more relationships. Custom identity routing, private isolation clusters, and a dedicated
            relationship operations team.
          </p>
        </div>
        <Button asChild variant="outline" size="lg">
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
      All plans include 99.9% context isolation. Cancel anytime. This is a demonstration environment: there are no
      external messaging integrations, and no messages are sent.
    </p>
  );
}

export function provisionToast() {
  toast.info("Demo environment — no billing occurs.");
}
