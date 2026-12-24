import { Fingerprint, KeyRound, LockKeyhole, ScanEye } from "lucide-react";
import { SectionHeading } from "./section";

const LAYERS = [
  {
    label: "Identity resolver",
    detail: "Every inbound event maps to one relationship identity before retrieval.",
    status: "Verified",
  },
  {
    label: "Context router",
    detail: "Routes to a single namespace. Cross-namespace reads are rejected by policy.",
    status: "Enforced",
  },
  {
    label: "Isolated vector shards",
    detail: "Three separate memory stores with independent retrieval keys.",
    status: "3 of 3 online",
  },
  {
    label: "Append-only audit ledger",
    detail: "Every read, write, draft and block is written to an immutable trail.",
    status: "Recording",
  },
];

const PRINCIPLES = [
  { icon: LockKeyhole, title: "Zero shared buffers", detail: "No global memory object. No common retrieval pool. Nothing to bleed." },
  { icon: KeyRound, title: "Per-context encryption keys", detail: "Each namespace is encrypted independently with rotated keys." },
  { icon: ScanEye, title: "Pre-send safety check", detail: "Every draft is scanned for cross-context entities, dates, and story conflicts." },
  { icon: Fingerprint, title: "No training on your memories", detail: "Relationship data is used for inference only. Never for model training." },
];

const STATS = [
  { label: "Cross-context reads", value: "0" },
  { label: "Audit retention", value: "7 years" },
  { label: "Encryption", value: "AES-256" },
];

export function SecuritySection() {
  return (
    <section id="security" className="scroll-mt-16 bg-ink py-16 text-white md:py-24">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              title="Isolation is the foundation, not a feature."
              description={
                <span className="text-white/70">
                  Most assistants share one memory across every conversation. That is fine until the conversation is your
                  life. 3Wives AI treats each relationship as a separate security domain, not a separate prompt.
                </span>
              }
            />
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
              {STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-[14px] leading-snug text-white/65">{stat.label}</dt>
                  <dd className="text-[clamp(20px,2.2vw,26px)] font-semibold tracking-[-0.03em] tabular-nums">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <ol className="divide-y divide-white/15 self-start rounded-lg border border-white/15">
            {LAYERS.map((layer) => (
              <li key={layer.label} className="p-5">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-[16px] font-medium">{layer.label}</p>
                  <span className="shrink-0 text-[13px] text-[#6fd49a]">{layer.status}</span>
                </div>
                <p className="mt-1 text-[15px] leading-relaxed text-white/65">{layer.detail}</p>
              </li>
            ))}
          </ol>
        </div>

        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((item) => (
            <li key={item.title}>
              <item.icon className="size-5 text-white/80" strokeWidth={1.75} />
              <p className="mt-4 text-[16px] font-medium">{item.title}</p>
              <p className="mt-1.5 text-[15px] leading-relaxed text-white/65">{item.detail}</p>
            </li>
          ))}
        </ul>
        <p className="mt-12 text-[13px] text-white/55">
          Architecture description for the demo environment. No external integrations, and no messages are sent.
        </p>
      </div>
    </section>
  );
}
