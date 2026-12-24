import { Section, SectionHead } from "./section";

const RULES = [
  { title: "Three memories, not one", body: "Each relationship has its own store and its own key. There is no shared pool to search by accident." },
  { title: "One open at a time", body: "A reply can read one person's memory. A request for a second is refused before anything is fetched." },
  { title: "Checked before you see it", body: "Drafts are scanned for names, places and dates that belong to someone else." },
  { title: "A record of every read", body: "What was opened, when and for which draft. You can look through it at any time." },
  { title: "Never used for training", body: "What people tell you is used to write to them. That's all it's for." },
];

export function SecuritySection() {
  return (
    <Section id="security" className="grid gap-x-12 gap-y-10 lg:grid-cols-[5fr_7fr]">
      <SectionHead title="Kept apart by design" body="Separate stores and separate keys. This is how the product is designed. The demo runs on sample data in your browser." />
      <dl>
        {RULES.map((rule) => (
          <div key={rule.title} className="grid gap-x-8 gap-y-1 border-t border-line-strong py-5 last:border-b sm:grid-cols-[230px_1fr]">
            <dt className="text-[16px] leading-[1.3]">{rule.title}</dt>
            <dd className="lede">{rule.body}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
