import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PricingCards, PricingFinePrint } from "@/components/marketing/pricing-cards";
import { FinalCta } from "@/components/marketing/final-cta";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Solo is free. Duo is $19/month. Trio is $49/month. Relationship infrastructure priced per identity, with full context isolation on every plan.",
};

const COMPARISON: Array<{ label: string; values: [string, string, string, string] }> = [
  { label: "Relationship namespaces", values: ["1", "2", "3", "4+"] },
  { label: "Memory vectors", values: ["250", "5,000", "Unlimited*", "Custom"] },
  { label: "Conversational twin", values: ["Basic", "Full", "Full + callbacks", "Custom voice model"] },
  { label: "Context isolation", values: ["Standard", "Strict", "Strict + audit", "Dedicated cluster"] },
  { label: "Collision prevention", values: ["—", "Detect", "Detect + resolve", "Custom policy"] },
  { label: "Gift intelligence", values: ["—", "Basic", "Optimizer", "Custom"] },
  { label: "Emotional state model", values: ["—", "Included", "Included + recovery", "Custom"] },
  { label: "Incident center", values: ["—", "—", "Included", "24/7 ops team"] },
  { label: "p50 inference latency", values: ["600ms", "400ms", "286ms", "Custom SLA"] },
  { label: "Support", values: ["Community", "Email", "Priority", "Dedicated"] },
];

const FAQS = [
  {
    question: "Is this a real product?",
    answer:
      "This is a demonstration environment for a relationship orchestration architecture. Profiles, conversations, calendars, and incidents are fictional. There are no external messaging integrations, and no messages are ever sent. All demo data is stored locally in your browser.",
  },
  {
    question: "What does context isolation actually mean?",
    answer:
      "Each relationship is assigned a separate memory namespace with its own encryption key and retrieval scope. The inference engine can read exactly one namespace per request. Cross-namespace reads are rejected by policy before retrieval — not filtered out of the prompt afterward.",
  },
  {
    question: "How does collision prevention work?",
    answer:
      "The scheduler reads all three calendars plus travel buffers and committed plans. When two commitments overlap, it ranks resolutions by social cost, moves the lower-risk commitment, and drafts a plausible explanation for that context only. You approve or discard it.",
  },
  {
    question: "Are my memories used to train models?",
    answer:
      "No. Relationship data is used for inference only. In this demo, no data leaves the browser at all. In a production deployment, isolation and retention would be enforced per namespace with an append-only audit log.",
  },
  {
    question: "Can I manage four or more relationships?",
    answer:
      "Yes — on the enterprise tier. Custom identity routing, additional namespaces, a private isolation cluster, and a dedicated relationship operations team are available. Contact sales with your current namespace count and damage surface.",
  },
  {
    question: "What happens if two contexts do overlap?",
    answer:
      "The incident center freezes outbound drafting, resolves the entity graph, and produces ranked responses with confidence and exposure scores. Every action is written to an immutable timeline. Human approval is required at every stage.",
  },
  {
    question: "Do I have to pay to try the command center?",
    answer:
      "No. The demo environment is fully functional with seeded data and requires no payment method. Selecting a plan simulates provisioning and opens the command center.",
  },
];

const INCLUDED = [
  "99.9% context isolation",
  "Per-namespace encryption",
  "Append-only audit trail",
  "Human approval required",
  "No training on memories",
];

export default function PricingPage() {
  return (
    <div className="pt-16">
      <section className="container-page pb-10 pt-20 md:pt-28">
        <h1 className="display max-w-[820px] text-[clamp(40px,5.6vw,68px)]">Relationship infrastructure, priced per identity.</h1>
        <p className="mt-5 max-w-[580px] text-[17px] leading-[1.6] text-muted">
          Every version of your life gets its own namespace, memory store, and voice model. Choose the number of
          identities. These come with every plan:
        </p>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
          {INCLUDED.map((item) => (
            <li key={item} className="flex items-center gap-2 text-[15px]">
              <Check className="size-4 text-green" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page pb-16 md:pb-24" id="plans">
        <PricingCards />
        <PricingFinePrint />
        <p className="mt-2 text-[14px] text-faint">
          *Unlimited vectors subject to fair use. An average three-relationship deployment holds 2,400–4,000 vectors.
        </p>
      </section>

      <section className="border-t border-line py-16 md:py-24">
        <div className="container-page">
          <h2 className="heading text-[clamp(28px,3.6vw,44px)]">Compare every plan</h2>

          <div className="mt-8 overflow-x-auto rounded-lg border border-line">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <caption className="sr-only">Plan comparison</caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="px-5 py-4 text-[14px] font-medium text-muted">
                    Capability
                  </th>
                  {["Solo", "Duo", "Trio", "Enterprise"].map((plan, index) => (
                    <th
                      key={plan}
                      scope="col"
                      className={`px-5 py-4 text-[15px] font-semibold ${index === 2 ? "bg-surface-2" : ""}`}
                    >
                      {plan}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr key={row.label} className="border-b border-line last:border-0 hover:bg-ink/[0.015]">
                    <th scope="row" className="px-5 py-4 text-[15px] font-normal">
                      {row.label}
                    </th>
                    {row.values.map((value, index) => (
                      <td key={`${row.label}-${index}`} className={`px-5 py-4 ${index === 2 ? "bg-surface-2" : ""}`}>
                        {value === "—" ? (
                          <Minus className="size-4 text-faint/60" aria-label="Not included" />
                        ) : value === "Included" || value === "Detect" ? (
                          <span className="flex items-center gap-1.5 text-[15px] text-muted">
                            <Check className="size-4 text-green" />
                            {value}
                          </span>
                        ) : (
                          <span className={`text-[15px] ${index === 2 ? "text-ink" : "text-muted"}`}>{value}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="container-page pb-16 md:pb-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.4fr]">
          <div>
            <h2 className="heading text-[clamp(28px,3.6vw,44px)]">Questions, answered plainly</h2>
            <p className="mt-4 max-w-[340px] text-[16px] leading-relaxed text-muted">
              If yours is not here, write to{" "}
              <a href="mailto:sales@3wives.ai" className="text-accent hover:text-accent-dim">
                sales@3wives.ai
              </a>
              .
            </p>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((faq, index) => (
              <AccordionItem key={faq.question} value={`item-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
