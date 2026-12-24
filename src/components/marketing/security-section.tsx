import { Heading, Section } from "./section";

const RULES = [
  { title: "Three memories, not one", body: "Each relationship has its own store and its own key. There is no shared pool to search by accident." },
  { title: "One open at a time", body: "A reply can read one person's memory. A request for a second is refused before anything is fetched." },
  { title: "Checked before you see it", body: "Drafts are scanned for names, places and dates that belong to someone else." },
  { title: "A record of every read", body: "What was opened, when and for which draft. You can look through it at any time." },
  { title: "Never used for training", body: "What people tell you is used to write to them. That's all it's for." },
];

export function SecuritySection() {
  return (
    <Section id="security" className="grid gap-x-2 gap-y-10 lg:grid-cols-2">
      <div>
        <Heading lead="Kept apart by design." rest="Not by asking the model nicely." />
        <p className="lede mt-5 max-w-[400px]">
          This describes how the product is designed. The demo runs on sample data stored in your browser.
        </p>
      </div>
      <dl>
        {RULES.map((rule) => (
          <div key={rule.title} className="grid gap-x-6 gap-y-1 border-t border-line py-5 last:border-b sm:grid-cols-[210px_1fr]">
            <dt className="text-[16px] tracking-[-0.01em]">{rule.title}</dt>
            <dd className="lede">{rule.body}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
