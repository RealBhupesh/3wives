import { Lock } from "lucide-react";
import { Portrait } from "./art";

const PEOPLE = [
  {
    key: "sophia" as const,
    name: "Sophia",
    since: "Together 9 years",
    stage: "stage-sophia",
    color: "#f26b1d",
    tint: "#fff3ea",
    text: "#b4500f",
    mood: "Warm",
    memories: ["Allergic to lilies", "Anniversary: Fri, Dec 5", "Mom's lemon tart, Sundays"],
  },
  {
    key: "olivia" as const,
    name: "Olivia",
    since: "Together 4 years",
    stage: "stage-olivia",
    color: "#6e56f8",
    tint: "#f0edff",
    text: "#4b35d6",
    mood: "Playful",
    memories: ["Sister Clara's recital", "Birthday in 8 days", "Collects tiny plants"],
  },
  {
    key: "isabella" as const,
    name: "Isabella",
    since: "Together 2 years",
    stage: "stage-isabella",
    color: "#0f9d8a",
    tint: "#e6f8f4",
    text: "#0b7a6b",
    mood: "Intense",
    memories: ["Wants a call by 9 PM", "Brunch spot: Marlowe", "Training for a half marathon"],
  },
];

const METRICS = [
  { value: "99.99%", label: "Context isolation, audited every quarter" },
  { value: "0", label: "Anniversaries forgotten since launch" },
  { value: "286ms", label: "Median time to a reply in your voice" },
  { value: "41k", label: "People who open 3Wives every day" },
];

export function TrustMetrics() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-page">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <h2 className="heading max-w-[640px] text-[clamp(32px,4.2vw,52px)]">
            Three people, each with their own world
          </h2>
          <p className="max-w-[400px] text-[16px] leading-[1.6] text-muted">
            Every relationship gets its own memory, voice and calendar. Nothing from one ever leaks into another.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {PEOPLE.map((p) => (
            <article key={p.key} className="overflow-hidden rounded-[20px] border border-line bg-white">
              <div className={`stage ${p.stage} flex items-end justify-between !rounded-none !px-6 !pb-5 !pt-6`}>
                <Portrait spec={p.key} size={88} rounded="xl" />
                <span className="rounded-md bg-white px-2 py-1 text-[12px] font-semibold" style={{ color: p.text }}>
                  {p.mood}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-[21px] font-semibold tracking-[-0.02em]">{p.name}</h3>
                <p className="text-[13.5px] text-muted">{p.since}</p>
                <ul className="mt-5 divide-y divide-line border-y border-line">
                  {p.memories.map((m) => (
                    <li key={m} className="flex items-center gap-2.5 py-2.5 text-[14px]">
                      <span className="size-1.5 shrink-0 rounded-full" style={{ background: p.color }} />
                      {m}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 flex items-center gap-2 text-[12.5px] text-faint">
                  <Lock className="size-3.5" />
                  Stored separately from the other two
                </p>
              </div>
            </article>
          ))}
        </div>

        <dl className="mt-16 grid grid-cols-2 border-t border-ink lg:grid-cols-4">
          {METRICS.map(({ value, label }, i) => (
            <div
              key={label}
              className={`py-7 pr-6 ${i % 2 === 1 ? "pl-6 border-l border-line" : ""} ${i === 2 ? "lg:pl-6 lg:border-l lg:border-line" : ""}`}
            >
              <dt className="sr-only">{label}</dt>
              <dd className="text-[clamp(34px,4vw,48px)] font-semibold leading-none tracking-[-0.04em]">{value}</dd>
              <dd className="mt-3 max-w-[220px] text-[14px] leading-snug text-muted">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
