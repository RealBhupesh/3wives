import { Calendar, Gift, ShieldAlert } from "lucide-react";
import type { ReactNode } from "react";
import type { WifeId } from "@/lib/types";
import { CalendarDemo } from "./calendar-demo";
import { Canvas, Heading, PillLink, Section, Swatch } from "./section";

function Item({ title, body, children }: { title: string; body: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      {children}
      <h3 className="mt-5 text-[20px] tracking-[-0.02em]">{title}</h3>
      <p className="lede mt-1 max-w-[440px]">{body}</p>
    </div>
  );
}

const DATES: { id: WifeId; what: string; when: string; left: string }[] = [
  { id: "isabella", what: "Dinner, Il Fiorista", when: "Reserved, 9 PM", left: "2 days" },
  { id: "sophia", what: "Dinner with her parents", when: "Sausalito, 7 PM", left: "7 days" },
  { id: "olivia", what: "Olivia's birthday", when: "November 26", left: "8 days" },
  { id: "sophia", what: "Anniversary", when: "December 2", left: "14 days" },
];

const small = "h-[300px] md:h-[340px]";
const smallSizes = "(min-width: 768px) 420px, 100vw";

export function Capabilities() {
  return (
    <Section>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Heading lead="It watches the parts that go wrong." />
        <PillLink href="/dashboard" variant="outline">
          See it in the demo
        </PillLink>
      </div>

      <div className="mt-10 grid gap-x-2 gap-y-12 md:mt-14 lg:grid-cols-2">
        <Item
          title="Finds the double booking first"
          body="It reads all three calendars together and suggests which plan to move, and to when."
        >
          <Canvas painting="dusk" className="h-[480px]">
            <CalendarDemo />
          </Canvas>
        </Item>

        <Item
          title="Stops a detail landing in the wrong chat"
          body="Each draft is checked against the other two relationships. If something doesn't belong, it's held."
        >
          <Canvas painting="olivia" className="h-[480px]">
            <div className="shadow-float absolute -right-6 left-6 top-12 rounded-xl bg-white p-5 sm:left-14 sm:top-20">
              <div className="flex items-center gap-2.5 pr-6">
                <Swatch person="olivia" className="size-7" />
                <span className="font-medium">Olivia</span>
                <span className="ml-auto text-[13px] text-faint">Draft</span>
              </div>
              <p className="mt-4 max-w-[400px] pr-6 text-[17px] leading-[1.5]">
                Saturday&apos;s no good, but Sunday is all yours. I&apos;ll book somewhere with candles, like{" "}
                <span className="rounded bg-[#fbe3e1] px-1 text-[#9f2226] line-through">Le Fantôme</span>.
              </p>
            </div>
            <div className="shadow-float absolute bottom-10 left-4 max-w-[330px] rounded-xl bg-white p-4 sm:left-8">
              <p className="flex items-center gap-2 font-medium">
                <ShieldAlert className="size-4 text-red" />
                Held before you saw it
              </p>
              <p className="mt-1.5 text-[13px] text-faint">
                Olivia has never heard of Le Fantôme. It&apos;s where you&apos;re taking Sophia on Saturday.
              </p>
              <p className="mt-3 border-t border-line pt-3">
                Rewritten: &ldquo;I&apos;ll book somewhere with candles. Actual candles.&rdquo;
              </p>
            </div>
          </Canvas>
        </Item>
      </div>

      <div className="mt-12 grid gap-x-2 gap-y-12 md:grid-cols-3">
        <Item title="Knows what she'd actually want" body="Gift ideas come from things she said, not from a list.">
          <Canvas painting="sophia" sizes={smallSizes} className={small}>
            <div className="shadow-float absolute -bottom-3 left-6 right-6 top-10 rounded-xl bg-white p-5">
              <p className="flex items-center gap-2 text-[13px] text-faint">
                <Gift className="size-4" />
                For Sophia, December 2
              </p>
              <p className="mt-3 text-[17px] leading-snug tracking-[-0.01em]">Hand-thrown matcha bowl</p>
              <p className="text-faint">$180</p>
              <p className="mt-4 border-t border-line pt-4">
                Same kiln as the cup she broke in March. She&apos;s mentioned the glaze twice.
              </p>
              <p className="mt-6 text-[17px] leading-snug tracking-[-0.01em]">Remainder, first edition</p>
              <p className="text-faint">$420</p>
              <p className="mt-4 border-t border-line pt-4">Her annotated copy is falling apart.</p>
            </div>
          </Canvas>
        </Item>

        <Item title="Warns you while there's time" body="Reminders arrive with days to spare and a note on what matters.">
          <Canvas painting="dawn" sizes={smallSizes} className={small}>
            <div className="shadow-float absolute -right-5 left-6 top-10 rounded-xl bg-white py-2">
              <p className="flex items-center gap-2 px-4 pb-1 pt-2 text-[13px] text-faint">
                <Calendar className="size-4" />
                Coming up
              </p>
              {DATES.map((date) => (
                <div key={date.what} className="flex items-center gap-3 py-2.5 pl-4 pr-9">
                  <Swatch person={date.id} className="size-7" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium leading-tight">{date.what}</p>
                    <p className="truncate text-[13px] text-faint">{date.when}</p>
                  </div>
                  <span className="shrink-0 text-[13px] text-faint">{date.left}</span>
                </div>
              ))}
            </div>
          </Canvas>
        </Item>

        <Item title="Tells you when not to text" body="Sometimes the best reply is turning up. It will say so.">
          <Canvas painting="isabella" sizes={smallSizes} className={small}>
            <div className="shadow-float absolute bottom-8 left-6 right-6 rounded-xl bg-white p-5">
              <div className="flex items-center gap-2.5">
                <Swatch person="isabella" className="size-7" />
                <span className="font-medium">Isabella</span>
                <span className="ml-auto text-[13px] text-amber">Quieter than usual</span>
              </div>
              <p className="mt-4 text-[17px] leading-snug tracking-[-0.01em]">Don&apos;t explain your calendar. Show up early.</p>
              <p className="mt-2 text-faint">She asked about the two of you, and you answered about work.</p>
            </div>
          </Canvas>
        </Item>
      </div>
    </Section>
  );
}
