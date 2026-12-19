import { Portrait } from "./art";

const QUOTES = [
  {
    quote:
      "I used to keep three calendars in my head and still double-booked a Friday. Since March it has caught every overlap before I did.",
    name: "Daniel K.",
    who: "Runs a 40-person fintech team, Austin",
    portrait: "m1" as const,
  },
  {
    quote:
      "It stopped me telling the Lisbon story to the wrong person. Paused the draft and showed me why. I still think about that.",
    name: "Rafael M.",
    who: "Litigation partner, Chicago",
    portrait: "m2" as const,
  },
  {
    quote: "I haven't missed a birthday in fourteen months.",
    name: "Arjun S.",
    who: "Sales lead, London",
    portrait: "m3" as const,
    feature: "stage-sophia",
  },
  {
    quote:
      "I read the audit log before I trusted it. Three stores, three keys, every read written down. That's what sold me.",
    name: "Jonah T.",
    who: "CTO at a health-tech startup",
    portrait: "m4" as const,
  },
  {
    quote: "Sunday is just Sunday again.",
    name: "Marcus H.",
    who: "Investor, New York",
    portrait: "m5" as const,
    feature: "stage-isabella",
  },
  {
    quote: "Connected my calendar on the train home. By dinner it had already moved one thing for me.",
    name: "Leo P.",
    who: "Growth at a consumer app",
    portrait: "m6" as const,
  },
];

export function Testimonials() {
  return (
    <section id="customers" className="scroll-mt-24 border-t border-line bg-surface-2 py-24 md:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="heading max-w-[640px] text-[clamp(32px,4.2vw,52px)]">What members tell us</h2>
          <p className="max-w-[360px] text-[15px] leading-relaxed text-muted">
            Surnames shortened at their request. We think that&apos;s the right default.
          </p>
        </div>

        <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {QUOTES.map((q) => (
            <figure key={q.name} className={q.feature ? `stage ${q.feature} mb-4 break-inside-avoid !p-7` : "mb-4 break-inside-avoid rounded-[20px] border border-line bg-white p-7"}>
              <blockquote
                className={
                  q.feature
                    ? "text-[30px] font-semibold leading-[1.12] tracking-[-0.03em]"
                    : "text-[16px] leading-[1.65] text-ink"
                }
              >
                &ldquo;{q.quote}&rdquo;
              </blockquote>
              <figcaption className={`mt-7 flex items-center gap-3 border-t pt-5 ${q.feature ? "border-ink/10" : "border-line"}`}>
                <Portrait spec={q.portrait} size={40} />
                <span className="text-[13.5px] leading-tight">
                  <span className="block font-semibold text-ink">{q.name}</span>
                  <span className="text-muted">{q.who}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
