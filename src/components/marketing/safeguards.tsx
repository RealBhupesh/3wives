import type { ReactNode } from "react";
import { CalendarDemo } from "./calendar-demo";
import { LeakDemo } from "./leak-demo";
import { Ground } from "./section";

const FACTS = [
  { label: "Birthdays and anniversaries", figure: "14", unit: "days' notice", body: "When there's still no gift, it says so." },
  { label: "Memory", figure: "1", unit: "open at a time", body: "The other two stay closed while a reply is written." },
  { label: "Sending", figure: "0", unit: "messages without you", body: "It drafts. You approve, rewrite or bin it." },
];

function Demo({ title, body, children }: { title: string; body: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col rounded-lg border border-white/10 bg-coal-2/90">
      <div className="p-5 pb-7 md:p-7">
        <h3 className="title text-white">{title}</h3>
        <p className="lede mt-2 max-w-[440px] text-ash">{body}</p>
      </div>
      <div className="mt-auto px-2 pb-2 md:px-7 md:pb-7">{children}</div>
    </div>
  );
}

export function Safeguards() {
  return (
    <section className="relative my-12 overflow-hidden bg-coal">
      <Ground name="dusk" />
      <div className="frame relative py-16 md:py-[72px]">
        <h2 className="heading max-w-[640px] text-white">It catches what you&apos;d miss</h2>
        <p className="lede mt-4 max-w-[500px] text-ash">Both of these are working parts of the app. Go on, press the buttons.</p>
        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          <Demo title="A detail in the wrong chat" body="Each draft is checked against the other two relationships. If something doesn't belong, it's held.">
            <LeakDemo />
          </Demo>
          <Demo title="Two plans, one evening" body="It finds the overlap and suggests which plan to move, and to when.">
            <CalendarDemo />
          </Demo>
        </div>
        <dl className="mt-4 grid gap-4 md:grid-cols-3">
          {FACTS.map((fact) => (
            <div key={fact.label} className="rounded-lg border border-white/10 bg-coal-2/90 p-5 md:p-7">
              <dt className="text-[14px] text-ash">{fact.label}</dt>
              <dd>
                <p className="mt-4 flex flex-wrap items-baseline gap-x-2.5 text-white">
                  <span className="text-[44px] leading-none tracking-[-0.05em]">{fact.figure}</span>
                  <span className="text-[20px] font-medium tracking-[-0.03em]">{fact.unit}</span>
                </p>
                <p className="lede mt-3 text-ash">{fact.body}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
