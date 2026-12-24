import { Lock } from "lucide-react";
import { IdentityAvatar } from "@/components/brand/identity-avatar";
import { SectionHeading } from "./section";

const PEOPLE = [
  {
    id: "sophia" as const,
    name: "Sophia",
    palette: { from: "#f26b1d", to: "#ffb347" },
    since: "Together 9 years",
    mood: "Warm",
    memories: ["Allergic to lilies", "Anniversary: Fri, Dec 5", "Mom's lemon tart, Sundays"],
  },
  {
    id: "olivia" as const,
    name: "Olivia",
    palette: { from: "#6e56f8", to: "#a99bff" },
    since: "Together 4 years",
    mood: "Playful",
    memories: ["Sister Clara's recital", "Birthday in 8 days", "Collects tiny plants"],
  },
  {
    id: "isabella" as const,
    name: "Isabella",
    palette: { from: "#0f9d8a", to: "#4fd1b5" },
    since: "Together 2 years",
    mood: "Intense",
    memories: ["Wants a call by 9 PM", "Brunch spot: Marlowe", "Training for a half marathon"],
  },
];

const METRICS = [
  { value: "99.9%", label: "Context isolation, audited quarterly" },
  { value: "0", label: "Anniversaries forgotten since launch" },
  { value: "286ms", label: "Median time to a reply in your voice" },
  { value: "41k", label: "Members who rely on 3Wives every day" },
];

export function TrustMetrics() {
  return (
    <section className="border-t border-line py-16 md:py-24">
      <div className="container-page">
        <SectionHeading
          title="Three people. Three worlds. One you."
          description="Each relationship gets its own memory, its own voice and its own calendar, so you can give each person your full attention."
        />

        <div className="mt-10 grid divide-y divide-line rounded-lg border border-line md:mt-12 md:grid-cols-3 md:divide-x md:divide-y-0">
          {PEOPLE.map((p) => (
            <article key={p.id} className="p-6 lg:p-7">
              <div className="flex items-center gap-3">
                <IdentityAvatar wife={p} size={44} />
                <div className="min-w-0 flex-1">
                  <h3 className="text-[18px] font-semibold leading-tight tracking-[-0.02em]">{p.name}</h3>
                  <p className="text-[14px] text-muted">{p.since}</p>
                </div>
                <span className="text-[14px] text-muted">{p.mood}</span>
              </div>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {p.memories.map((m) => (
                  <li key={m} className="py-3 text-[15px]">
                    {m}
                  </li>
                ))}
              </ul>
              <p className="mt-5 flex items-center gap-2 text-[14px] text-muted">
                <Lock className="size-3.5" style={{ color: p.palette.from }} />
                Private namespace, never shared
              </p>
            </article>
          ))}
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {METRICS.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 max-w-[200px] text-[15px] leading-snug text-muted">{label}</dt>
              <dd className="text-[clamp(34px,4vw,48px)] font-semibold leading-none tracking-[-0.045em] tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
