import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PricingCards, PricingFinePrint } from "@/components/marketing/pricing-cards";
import { Heading, Section } from "@/components/marketing/section";
import { FinalCta } from "@/components/marketing/final-cta";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Solo is free. Duo is $19/month. Trio is $49/month. Every plan keeps relationships fully apart.",
};

const COMPARISON: Array<{ label: string; values: [string, string, string, string] }> = [
  { label: "Relationships", values: ["1", "2", "3", "4 or more"] },
  { label: "Memories", values: ["250", "5,000", "Unlimited*", "Custom"] },
  { label: "Drafts in your voice", values: ["Included", "Included", "Included", "Included"] },
  { label: "Private memory for each person", values: ["Included", "Included", "Included", "Private deployment"] },
  { label: "Double-booking alerts", values: ["—", "Alerts", "Alerts and fixes", "Custom rules"] },
  { label: "Gift suggestions", values: ["—", "Included", "With budgets", "Custom"] },
  { label: "Mood notes", values: ["—", "Included", "Included", "Included"] },
  { label: "Incident center", values: ["—", "—", "Included", "With an on-call team"] },
  { label: "Support", values: ["Community", "Email", "Priority", "Dedicated"] },
];

const FAQS = [
  {
    question: "Is this a real product?",
    answer:
      "It's a demo. The people, conversations, calendars and incidents are fictional. There is no connection to any messaging app, and nothing is ever sent. Demo data is stored in your browser.",
  },
  {
    question: "How are the relationships kept apart?",
    answer:
      "Each one has its own memory with its own key. A reply can open exactly one of them, and a request for a second is refused before anything is read.",
  },
  {
    question: "What happens when two plans overlap?",
    answer:
      "3Wives looks at all three calendars, works out which plan is easier to move, and drafts a note for that person only. You decide whether to use it.",
  },
  {
    question: "Are my memories used to train models?",
    answer: "No. In this demo, nothing leaves your browser at all.",
  },
  {
    question: "Can I manage four or more relationships?",
    answer: "Yes, on Enterprise. Contact sales and tell us how many.",
  },
  {
    question: "What if someone asks about someone else?",
    answer:
      "Drafting stops and the incident center opens with what was asked, what it might mean, and a few ways to answer. Nothing goes out without you.",
  },
  {
    question: "Do I need to pay to try it?",
    answer: "No. The demo is open to everyone and doesn't ask for a card. Choosing a plan simulates setup and opens the demo.",
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="frame pb-16 pt-32 md:pb-24 md:pt-40">
          <h1 className="display max-w-[560px]">Pay for the relationships you have</h1>
          <p className="lede mt-4 max-w-[420px]">Start with one for free. Add another when life gets complicated.</p>
          <div className="mt-14 md:mt-20" id="plans">
            <PricingCards />
            <PricingFinePrint />
          </div>
        </div>
      </section>

      <Section>
        <Heading lead="Compare plans" />
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-[15px]">
            <caption className="sr-only">Plan comparison</caption>
            <thead>
              <tr className="border-b border-line-strong">
                <td className="py-4 pr-5" />
                {["Solo", "Duo", "Trio", "Enterprise"].map((plan) => (
                  <th key={plan} scope="col" className="px-5 py-4 text-[16px] font-normal">
                    {plan}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr key={row.label} className="border-b border-line">
                  <th scope="row" className="py-4 pr-5 font-normal">
                    {row.label}
                  </th>
                  {row.values.map((value, index) => (
                    <td key={index} className="px-5 py-4 text-faint">
                      {value === "—" ? (
                        <Minus className="size-4 opacity-50" aria-label="Not included" />
                      ) : value === "Included" ? (
                        <Check className="size-4 text-ink" aria-label="Included" />
                      ) : (
                        value
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[14px] text-faint">*Within fair use.</p>
      </Section>

      <Section className="grid gap-x-2 gap-y-10 lg:grid-cols-2">
        <Heading lead="Questions" />
        <Accordion type="single" collapsible className="w-full border-t border-line">
          {FAQS.map((faq, index) => (
            <AccordionItem key={faq.question} value={`item-${index}`}>
              <AccordionTrigger className="text-[16px] font-normal">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-[16px]">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>

      <FinalCta />
    </>
  );
}
