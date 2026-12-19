import { CalendarCheck, LockKeyhole } from "lucide-react";
import { PillLink } from "./cta";

const POINTS = [
  {
    icon: LockKeyhole,
    title: "Private by design",
    body: "Each relationship lives in its own encrypted store. Nothing crosses over, and nothing is sent without you.",
    href: "/#security",
    link: "How isolation works",
  },
  {
    icon: CalendarCheck,
    title: "Free for one relationship",
    body: "Connect a calendar and a chat app in a few minutes. Upgrade only when you add a second person.",
    href: "/pricing",
    link: "See pricing",
  },
];

export function FinalCta() {
  return (
    <section className="border-t border-line py-24 md:py-32">
      <div className="container-page grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <h2 className="heading max-w-[520px] text-[clamp(32px,4.2vw,52px)]">Ready to give every relationship your best?</h2>
          <p className="mt-5 max-w-[460px] text-[18px] leading-[1.6] text-muted">
            Set up takes minutes. Start with one relationship for free, or explore the live demo first.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <PillLink href="/pricing">Start free</PillLink>
            <PillLink href="/dashboard" variant="ghost">
              Try the live demo
            </PillLink>
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:gap-8">
          {POINTS.map(({ icon: Icon, title, body, href, link }) => (
            <div key={title} className="border-l border-line pl-6">
              <Icon className="size-6 text-accent" strokeWidth={1.75} />
              <h3 className="mt-5 text-[16px] font-semibold">{title}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-muted">{body}</p>
              <PillLink href={href} variant="ghost" className="mt-3 h-8 text-[14.5px] text-accent hover:text-ink">
                {link}
              </PillLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
