import { SectionHeading } from "./section";

const QUOTES = [
  {
    quote:
      "I used to carry three calendars in my head. 3Wives carries them now, and for the first time in years I'm actually present at dinner.",
    who: "Founder, fintech company",
    initials: "D.K.",
  },
  {
    quote:
      "It noticed I was about to share a story in the wrong conversation and paused the draft. That one moment was worth the subscription.",
    who: "Partner, law firm",
    initials: "R.M.",
  },
  { quote: "Nothing important slips anymore.", who: "VP Sales, EMEA", initials: "A.S." },
  {
    quote:
      "The privacy architecture is what convinced me. Each relationship genuinely is its own world, and I can see the audit trail that proves it.",
    who: "CTO, health-tech company",
    initials: "J.T.",
  },
  {
    quote: "I spend less time managing my life and more time living it.",
    who: "Managing director, private equity",
    initials: "M.H.",
  },
  {
    quote: "Setup took a minute. The difference showed up the same evening.",
    who: "Head of Growth, consumer app",
    initials: "L.P.",
  },
];

export function Testimonials() {
  return (
    <section id="customers" className="scroll-mt-16 bg-surface-2 py-16 md:py-24">
      <div className="container-page">
        <SectionHeading
          title="Trusted with what matters most."
          description="Our members share their stories on the condition of anonymity. We think that's the right default."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-12 lg:grid-cols-3">
          {QUOTES.map((q) => (
            <figure key={q.initials} className="flex flex-col justify-between rounded-lg border border-line bg-surface p-6">
              <blockquote className="text-[17px] leading-[1.55]">&ldquo;{q.quote}&rdquo;</blockquote>
              <figcaption className="mt-8 text-[14px]">
                <span className="font-medium">{q.initials}</span>
                <span className="text-muted">, {q.who}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
