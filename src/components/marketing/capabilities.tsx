import type { ReactNode } from "react";
import { AgentTurn } from "@/components/app/thread-parts";
import { Avatar } from "@/components/app/ui";
import { Button } from "@/components/ui/button";
import type { WifeId } from "@/lib/types";
import { CalendarDemo } from "./calendar-demo";
import { Canvas, Heading, Pane, PillLink, Section, Still } from "./section";
import { LeakDemo } from "./stills";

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
  { id: "isabella", what: "Dinner, tasting menu", when: "Il Fiorista, 9 PM", left: "in 2 days" },
  { id: "olivia", what: "Dinner, window table", when: "Rosewater, 8 PM", left: "in 3 days" },
  { id: "olivia", what: "Olivia's birthday", when: "No gift chosen yet", left: "in 8 days" },
  { id: "sophia", what: "Anniversary dinner", when: "Place to be decided", left: "in 14 days" },
];

const GIFTS = [
  { name: "Hand-thrown matcha bowl", price: "$180", reason: "Same kiln as the cup she broke in March. She's mentioned the glaze twice." },
  { name: "Remainder, first edition", price: "$420", reason: "Her annotated copy is falling apart. This is the edition she borrowed in 2014." },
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
          <Canvas painting="storm" className="h-[480px]">
            <CalendarDemo />
          </Canvas>
        </Item>

        <Item
          title="Stops a detail landing in the wrong chat"
          body="Each draft is checked against the other two relationships. If something doesn't belong, it's held."
        >
          <Canvas painting="pond" className="h-[480px]">
            <LeakDemo />
          </Canvas>
        </Item>
      </div>

      <div className="mt-12 grid gap-x-2 gap-y-12 md:grid-cols-3">
        <Item title="Knows what she'd actually want" body="Gift ideas come from things she said, not from a list.">
          <Canvas painting="lilies" sizes={smallSizes} className={small}>
            <Still label="Two gift ideas for Sophia, each with the reason it was suggested." className="absolute left-5 right-5 top-8 sm:left-7 sm:right-7">
              <Pane title="Ideas" aside="For Sophia">
                <div className="space-y-2 p-2.5">
                  {GIFTS.map((gift) => (
                    <div key={gift.name} className="shadow-card rounded-[10px] border border-line bg-white p-3">
                      <p className="flex justify-between font-medium">
                        {gift.name} <span className="font-normal">{gift.price}</span>
                      </p>
                      <p className="mt-1 text-muted">{gift.reason}</p>
                      <Button size="xs" variant="outline" className="mt-2.5">
                        Choose
                      </Button>
                    </div>
                  ))}
                </div>
              </Pane>
            </Still>
          </Canvas>
        </Item>

        <Item title="Warns you while there's time" body="Reminders arrive with days to spare and a note on what matters.">
          <Canvas painting="cliff" sizes={smallSizes} className={small}>
            <Still label="A list of the next four dates, the nearest in two days and the furthest in fourteen." className="absolute -right-6 left-6 top-10">
              <Pane title="Coming up">
                <div className="divide-y divide-line">
                  {DATES.map((date) => (
                    <div key={date.what} className="flex items-center gap-3 py-2.5 pl-3.5 pr-10">
                      <Avatar person={date.id} size={26} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium">{date.what}</p>
                        <p className="truncate text-faint">{date.when}</p>
                      </div>
                      <span className="shrink-0 text-faint">{date.left}</span>
                    </div>
                  ))}
                </div>
              </Pane>
            </Still>
          </Canvas>
        </Item>

        <Item title="Tells you when not to text" body="Sometimes the best reply is turning up. It will say so.">
          <Canvas painting="snow" sizes={smallSizes} className={small}>
            <Still label="3Wives suggests being early on Thursday instead of texting Isabella." className="absolute left-5 right-5 top-1/2 -translate-y-1/2 sm:left-7 sm:right-7">
              <Pane title={<><Avatar person="isabella" size={18} /> Isabella Duarte</>}>
                <div className="p-3.5">
                  <AgentTurn time="4:17 PM">
                    <p>I wouldn&apos;t send anything. She asked about the two of you, and you answered about work.</p>
                    <p>Don&apos;t explain your calendar. Be at the table before her on Thursday.</p>
                  </AgentTurn>
                </div>
              </Pane>
            </Still>
          </Canvas>
        </Item>
      </div>
    </Section>
  );
}
