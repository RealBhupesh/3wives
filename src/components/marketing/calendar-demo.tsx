"use client";

import { useState } from "react";
import { CalendarX2, CircleCheck } from "lucide-react";
import { personColor } from "@/components/app/ui";
import { Button } from "@/components/ui/button";

const HOURS = ["6 PM", "7 PM", "8 PM", "9 PM", "10 PM", "11 PM"];
const HOUR = 62;

/** Saturday is double-booked. Accepting the suggestion slides one plan to Sunday. */
export function CalendarDemo() {
  const [moved, setMoved] = useState(false);
  const sophia = personColor("sophia");
  const olivia = personColor("olivia");
  const block = "absolute overflow-hidden rounded-[5px] px-1.5 py-1 text-[11.5px] leading-[1.3] transition-[left,width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";

  return (
    <div className="absolute -right-6 left-4 top-10 sm:left-10 sm:top-14">
      <div className="shadow-float h-[460px] overflow-hidden rounded-[10px] bg-ground">
        <div className="grid grid-cols-[48px_1fr_1fr] border-b border-line text-[12.5px] text-faint">
          <span />
          <span className="border-l border-line py-2 text-center">
            Sat <span className="font-medium text-ink">21</span>
          </span>
          <span className="border-l border-line py-2 text-center">
            Sun <span className="font-medium text-ink">22</span>
          </span>
        </div>
        <div className="relative grid grid-cols-[48px_1fr_1fr]" style={{ height: HOURS.length * HOUR + 60 }}>
          <div>
            {HOURS.map((hour, index) => (
              <p key={hour} className="relative -top-2 pr-2 text-right text-[11px] text-faint" style={{ height: HOUR }}>
                {index > 0 && hour}
              </p>
            ))}
          </div>
          <div className="border-l border-line" />
          <div className="border-l border-line" />
          {HOURS.map((hour, index) => index > 0 && <span key={hour} className="absolute left-[48px] right-0 h-px bg-line" style={{ top: index * HOUR }} />)}
          <div className="absolute inset-y-0 left-[48px] right-0">
            <div className={block} style={{ background: sophia.tint, color: sophia.text, top: HOUR * 2 + 1, height: HOUR * 3 - 3, left: 3, width: moved ? "calc(50% - 6px)" : "calc(25% - 5px)" }}>
              <p className="flex gap-1 font-medium">
                {!moved && <CalendarX2 className="mt-px size-3 shrink-0" />} Dinner at Le Fantôme
              </p>
              <p className="opacity-80">8:00 PM</p>
            </div>
            <div
              className={block}
              style={{ background: olivia.tint, color: olivia.text, top: HOUR * 2.5 + 1, height: HOUR * 2 - 3, left: moved ? "calc(50% + 3px)" : "calc(25% + 1px)", width: moved ? "calc(50% - 30px)" : "calc(25% - 4px)" }}
            >
              <p className="flex gap-1 font-medium">
                {!moved && <CalendarX2 className="mt-px size-3 shrink-0" />} Drinks with Priya
              </p>
              <p className="opacity-80">8:30 PM</p>
            </div>
          </div>
        </div>
      </div>

      <div className="shadow-float absolute bottom-12 left-3 w-[270px] rounded-[10px] bg-white p-3.5 sm:-left-5" aria-live="polite">
        <p className="flex items-center gap-2 font-medium">
          {moved ? <CircleCheck className="size-4 text-green" /> : <CalendarX2 className="size-4 text-amber" />}
          {moved ? "Saturday is clear" : "Double booked"}
        </p>
        <p className="mt-1 text-faint">
          {moved ? "Drinks are on Sunday at 8:30. Nobody else has plans that night." : "Olivia's “Drinks with Priya” overlaps with Sophia's dinner by 2 hr."}
        </p>
        <Button size="xs" variant={moved ? "outline" : "default"} className="mt-2.5" onClick={() => setMoved((value) => !value)}>
          {moved ? "Undo" : "Move to Sun, 22"}
        </Button>
      </div>
    </div>
  );
}
