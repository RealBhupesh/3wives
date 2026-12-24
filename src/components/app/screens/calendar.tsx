"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { addDays, addMonths, addWeeks, eachDayOfInterval, endOfMonth, endOfWeek, format, isSameDay, isSameMonth, isToday, startOfMonth, startOfWeek } from "date-fns";
import { CalendarX2, ChevronLeft, ChevronRight, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input, Label, NativeSelect } from "@/components/ui/input";
import { duration, endOf, findConflicts, suggestMove } from "@/lib/calendar";
import { useDemo } from "@/lib/store";
import type { CalendarEvent, Conflict, WifeId } from "@/lib/types";
import { cn } from "@/lib/utils";
import { openConflicts } from "../attention";
import { AppPage, iconButton } from "../page";
import { PeopleFilter, type PersonFilter } from "../people-filter";
import { Avatar, Empty, ListLabel, personColor, rowClass } from "../ui";

const FIRST_HOUR = 8;
const HOURS = 16;
const HOUR_PX = 50;
const week = { weekStartsOn: 1 } as const;

/** Splits a day's events into side-by-side columns wherever they overlap. */
function arrange(events: CalendarEvent[]) {
  const sorted = [...events].sort((a, b) => a.start.localeCompare(b.start));
  const clusters: CalendarEvent[][] = [];
  let clusterEnd = 0;
  for (const event of sorted) {
    const start = new Date(event.start).getTime();
    if (start < clusterEnd) clusters.at(-1)!.push(event);
    else clusters.push([event]);
    clusterEnd = Math.max(start < clusterEnd ? clusterEnd : 0, endOf(event).getTime());
  }
  return clusters.flatMap((cluster) => {
    const ends: number[] = [];
    const placed = cluster.map((event) => {
      const start = new Date(event.start).getTime();
      const free = ends.findIndex((end) => end <= start);
      const column = free === -1 ? ends.length : free;
      ends[column] = endOf(event).getTime();
      return { event, column };
    });
    return placed.map((item) => ({ ...item, columns: ends.length }));
  });
}

export function CalendarScreen() {
  const params = useSearchParams();
  const requested = params.get("event");
  return <Calendar key={requested} requested={requested} />;
}

function Calendar({ requested }: { requested: string | null }) {
  const { state } = useDemo();
  const requestedEvent = state.events.find((event) => event.id === requested);
  const [anchor, setAnchor] = useState(() => (requestedEvent ? new Date(requestedEvent.start) : new Date()));
  const [selected, setSelected] = useState<string | null>(requested);
  const [person, setPerson] = useState<PersonFilter>("all");
  const [adding, setAdding] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const first = startOfWeek(anchor, week);
  const last = endOfWeek(anchor, week);
  const days = eachDayOfInterval({ start: first, end: last });
  const conflicts = openConflicts(state);
  const conflicted = new Set(conflicts.flatMap((conflict) => [conflict.first.id, conflict.second.id]));
  const visible = state.events.filter((event) => person === "all" || event.wifeId === person);
  const inWeek = visible.filter((event) => new Date(event.start) >= first && new Date(event.start) <= last);
  const event = state.events.find((item) => item.id === selected) ?? null;

  const select = (item: CalendarEvent) => {
    setSelected(item.id);
    setAnchor(new Date(item.start));
    if (window.matchMedia("(max-width: 1279px)").matches) setMobileOpen(true);
  };

  const details = event ? (
    <EventDetails key={event.id} event={event} conflict={conflicts.find((item) => item.first.id === event.id || item.second.id === event.id)} onMoved={(date) => setAnchor(date)} onRemoved={() => { setSelected(null); setMobileOpen(false); }} />
  ) : undefined;

  const heading = isSameMonth(first, last) ? format(first, "MMMM yyyy") : `${format(first, "MMM")} – ${format(last, "MMM yyyy")}`;

  return (
    <AppPage
      listTitle="Calendar"
      listActions={
        <button type="button" aria-label="Add a plan" onClick={() => setAdding(true)} className={iconButton}>
          <Plus className="size-4" />
        </button>
      }
      list={
        <div className="space-y-5">
          <MiniMonth anchor={anchor} events={visible} onPick={setAnchor} />
          <PeopleFilter
            value={person}
            onChange={setPerson}
            meta={(value) => state.events.filter((item) => new Date(item.start) > new Date() && (value === "all" || item.wifeId === value)).length}
          />
          {conflicts.length > 0 && (
            <div>
              <ListLabel count={conflicts.length}>Double bookings</ListLabel>
              {conflicts.map((conflict) => (
                <button key={conflict.id} type="button" onClick={() => select(conflict.second)} className={rowClass(selected === conflict.second.id)}>
                  <CalendarX2 className="size-4 shrink-0 text-amber" />
                  <span className="flex-1 truncate">{format(new Date(conflict.second.start), "EEEE, MMM d")}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      }
      title={<h1 className="truncate font-medium">{heading}</h1>}
      actions={
        <>
          <button type="button" aria-label="Previous week" onClick={() => setAnchor(addWeeks(anchor, -1))} className={iconButton}>
            <ChevronLeft className="size-4" />
          </button>
          <button type="button" aria-label="Next week" onClick={() => setAnchor(addWeeks(anchor, 1))} className={iconButton}>
            <ChevronRight className="size-4" />
          </button>
          <Button size="xs" variant="outline" onClick={() => setAnchor(new Date())} className="max-sm:hidden">
            Today
          </Button>
          <Button size="xs" onClick={() => setAdding(true)}>
            <Plus /> Add plan
          </Button>
        </>
      }
      details={details}
      detailsTitle="Plan"
      detailsInline
    >
      <WeekGrid days={days} events={inWeek} selected={selected} conflicted={conflicted} onSelect={select} />
      <Agenda days={days} events={inWeek} conflicted={conflicted} onSelect={select} />
      <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
        <DialogContent className="max-w-[400px] p-0 text-[13px] xl:hidden" aria-describedby={undefined}>
          <DialogTitle className="sr-only">Plan</DialogTitle>
          {details}
        </DialogContent>
      </Dialog>
      <AddPlan open={adding} onOpenChange={setAdding} person={person === "all" ? "sophia" : person} day={anchor} onAdded={(id, start) => { setSelected(id); setAnchor(start); }} />
    </AppPage>
  );
}

function MiniMonth({ anchor, events, onPick }: { anchor: Date; events: CalendarEvent[]; onPick: (date: Date) => void }) {
  const days = eachDayOfInterval({ start: startOfWeek(startOfMonth(anchor), week), end: endOfWeek(endOfMonth(anchor), week) });
  return (
    <div className="px-2">
      <div className="mb-1 flex items-center justify-between">
        <span className="text-[12.5px] font-medium">{format(anchor, "MMMM yyyy")}</span>
        <span className="-mr-1.5 flex">
          <button type="button" aria-label="Previous month" className={iconButton} onClick={() => onPick(addMonths(anchor, -1))}>
            <ChevronLeft className="size-3.5" />
          </button>
          <button type="button" aria-label="Next month" className={iconButton} onClick={() => onPick(addMonths(anchor, 1))}>
            <ChevronRight className="size-3.5" />
          </button>
        </span>
      </div>
      <div className="grid grid-cols-7 text-center text-[11.5px]">
        {days.slice(0, 7).map((day) => (
          <span key={day.toISOString()} className="py-1 text-faint">
            {format(day, "EEEEE")}
          </span>
        ))}
        {days.map((day) => {
          const inView = isSameDay(startOfWeek(day, week), startOfWeek(anchor, week));
          return (
            <button
              key={day.toISOString()}
              type="button"
              aria-label={format(day, "EEEE, MMMM d")}
              onClick={() => onPick(day)}
              className={cn(
                "relative flex h-7 items-center justify-center first:rounded-l-[6px] hover:bg-ink/[0.07]",
                inView && "bg-ink/[0.045]",
                !isSameMonth(day, anchor) && "text-faint/60",
              )}
            >
              <span className={cn("flex size-[22px] items-center justify-center rounded-full", isToday(day) && "bg-[#1f1f1f] text-white")}>{format(day, "d")}</span>
              {!isToday(day) && events.some((event) => isSameDay(new Date(event.start), day)) && (
                <span className="absolute bottom-[2px] size-[3px] rounded-full bg-ink/45" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function WeekGrid({ days, events, selected, conflicted, onSelect }: { days: Date[]; events: CalendarEvent[]; selected: string | null; conflicted: Set<string>; onSelect: (event: CalendarEvent) => void }) {
  const scroller = useRef<HTMLDivElement>(null);
  // Most plans are in the evening, so start there.
  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
  }, []);

  return (
    <div ref={scroller} className="slim-scroll hidden flex-1 overflow-y-auto md:block">
      <div className="sticky top-0 z-20 flex border-b border-line bg-ground">
        <span className="w-13 shrink-0" />
        {days.map((day) => (
          <div key={day.toISOString()} className="flex flex-1 items-center justify-center gap-1.5 border-l border-line py-1.5 text-[12.5px] text-faint">
            {format(day, "EEE")}
            <span className={cn("flex h-[22px] min-w-[22px] items-center justify-center rounded-full font-medium text-ink", isToday(day) && "bg-[#1f1f1f] text-white")}>{format(day, "d")}</span>
          </div>
        ))}
      </div>
      <div className="flex">
        <div className="w-13 shrink-0">
          {Array.from({ length: HOURS }, (_, index) => (
            <div key={index} className="relative" style={{ height: HOUR_PX }}>
              {index > 0 && <span className="absolute -top-[9px] right-2 text-[11px] text-faint">{format(new Date(2020, 0, 1, FIRST_HOUR + index), "h a")}</span>}
            </div>
          ))}
        </div>
        {days.map((day) => (
          <div
            key={day.toISOString()}
            className="relative min-w-0 flex-1 border-l border-line"
            style={{ height: HOURS * HOUR_PX, backgroundImage: `repeating-linear-gradient(to bottom, transparent 0 ${HOUR_PX - 1}px, var(--color-line) ${HOUR_PX - 1}px ${HOUR_PX}px)` }}
          >
            {arrange(events.filter((event) => isSameDay(new Date(event.start), day))).map(({ event, column, columns }) => {
              const start = new Date(event.start);
              const top = Math.max(0, (start.getHours() + start.getMinutes() / 60 - FIRST_HOUR) * HOUR_PX);
              const height = Math.min((event.durationMins / 60) * HOUR_PX, HOURS * HOUR_PX - top);
              const color = personColor(event.wifeId);
              const past = endOf(event) < new Date();
              return (
                <button
                  key={event.id}
                  type="button"
                  onClick={() => onSelect(event)}
                  aria-pressed={selected === event.id}
                  className={cn("absolute flex flex-col items-stretch justify-start overflow-hidden rounded-[5px] px-1.5 py-1 text-left text-[11.5px] leading-[1.3] transition-shadow", columns > 1 && "px-[3px] text-[11px] tracking-[-0.02em]", past && "opacity-55", selected === event.id && "shadow-[0_0_0_1.5px_#1f1f1f]")}
                  style={{
                    borderLeft: conflicted.has(event.id) ? `2px solid ${color.solid}` : undefined,
                    top: top + 1,
                    height: Math.max(height - 3, 22),
                    left: `calc(${(column / columns) * 100}% + 2px)`,
                    width: `calc(${100 / columns}% - 4px)`,
                    background: event.tentative ? "#fff" : color.tint,
                    outline: event.tentative && selected !== event.id ? `1px dashed ${color.solid}` : undefined,
                    outlineOffset: -1,
                    color: color.text,
                  }}
                >
                  <span className="flex items-start gap-1 font-medium">
                    {conflicted.has(event.id) && columns === 1 && <CalendarX2 className="mt-px size-3 shrink-0" aria-label="Double booked" />}
                    <span className="line-clamp-4 min-w-0 [overflow-wrap:anywhere]">{event.title}</span>
                  </span>
                  {event.durationMins >= 60 && <span className="block truncate opacity-80">{format(start, columns > 1 ? "h:mm" : "h:mm a")}</span>}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function Agenda({ days, events, conflicted, onSelect }: { days: Date[]; events: CalendarEvent[]; conflicted: Set<string>; onSelect: (event: CalendarEvent) => void }) {
  return (
    <div className="flex-1 overflow-y-auto md:hidden">
      {events.length === 0 && <Empty title="Nothing this week" note="Use the arrows to look at another one." />}
      {days.map((day) => {
        const today = events.filter((event) => isSameDay(new Date(event.start), day)).sort((a, b) => a.start.localeCompare(b.start));
        if (today.length === 0) return null;
        return (
          <section key={day.toISOString()} className="border-b border-line px-2 py-2.5">
            <h2 className="px-2 pb-1 text-[12px] font-medium text-faint">{isToday(day) ? "Today" : format(day, "EEEE, MMMM d")}</h2>
            {today.map((event) => (
              <button key={event.id} type="button" onClick={() => onSelect(event)} className={rowClass(false)}>
                <Avatar person={event.wifeId} size={26} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{event.title}</span>
                  <span className="block truncate text-[12.5px] text-faint">
                    {format(new Date(event.start), "h:mm a")}, {event.location}
                  </span>
                </span>
                {conflicted.has(event.id) && <CalendarX2 className="size-4 text-amber" aria-label="Double booked" />}
              </button>
            ))}
          </section>
        );
      })}
    </div>
  );
}

function EventDetails({ event, conflict, onMoved, onRemoved }: { event: CalendarEvent; conflict?: Conflict; onMoved: (date: Date) => void; onRemoved: () => void }) {
  const { state, addEvent, updateEvent, removeEvent, keepConflict } = useDemo();
  const person = state.wives.find((wife) => wife.id === event.wifeId)!;
  const start = new Date(event.start);
  const other = conflict && (conflict.first.id === event.id ? conflict.second : conflict.first);
  const otherName = state.wives.find((wife) => wife.id === other?.wifeId)?.name;
  const next = suggestMove(event, state.events);

  const move = () => {
    updateEvent(event.id, { start: next.toISOString() });
    onMoved(next);
    toast(`Moved to ${format(next, "EEEE, MMM d")}`, {
      action: {
        label: "Undo",
        onClick: () => {
          updateEvent(event.id, { start: event.start });
          onMoved(start);
        },
      },
    });
  };

  return (
    <div className="p-4">
      <h2 className="pr-6 text-[15px] font-semibold">{event.title}</h2>
      <p className="mt-0.5 text-faint">{event.tentative ? "Not confirmed" : "Confirmed"}</p>
      {conflict && other && (
        <div className="mt-3 rounded-[8px] border border-amber/25 bg-[#fdf8ee] p-3">
          <p>
            <span className="font-medium">Double booked.</span> This overlaps with {otherName}&apos;s “{other.title}” by {duration(conflict.overlapMins)}.
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            <Button size="xs" onClick={move}>
              Move to {format(next, "EEE, MMM d")}
            </Button>
            <Button size="xs" variant="ghost" onClick={() => keepConflict(conflict.id)}>
              Keep both
            </Button>
          </div>
        </div>
      )}
      <dl className="mt-4 space-y-2.5">
        <Row label="With">
          <span className="flex items-center gap-1.5">
            <Avatar person={event.wifeId} size={18} /> {person.name}
          </span>
        </Row>
        <Row label="Day">{format(start, "EEEE, MMMM d")}</Row>
        <Row label="Time">
          {format(start, "h:mm")} – {format(endOf(event), "h:mm a")}
        </Row>
        <Row label="Place">{event.location}</Row>
        {event.notes && <Row label="Note">{event.notes}</Row>}
      </dl>
      <div className="mt-5 flex gap-1.5 border-t border-line pt-3.5">
        <Button size="xs" variant="outline" onClick={() => updateEvent(event.id, { tentative: !event.tentative })}>
          {event.tentative ? "Confirm" : "Mark as not confirmed"}
        </Button>
        <Button
          size="xs"
          variant="ghost"
          onClick={() => {
            const { id, ...copy } = event;
            removeEvent(id);
            onRemoved();
            toast("Plan removed", { action: { label: "Undo", onClick: () => addEvent(copy) } });
          }}
        >
          <Trash2 /> Remove
        </Button>
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex gap-3">
      <dt className="w-12 shrink-0 text-faint">{label}</dt>
      <dd className="min-w-0">{children}</dd>
    </div>
  );
}

function AddPlan({ open, onOpenChange, person, day, onAdded }: { open: boolean; onOpenChange: (open: boolean) => void; person: WifeId; day: Date; onAdded: (id: string, start: Date) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[420px] gap-3 p-5 text-[13px]" aria-describedby={undefined}>
        <DialogTitle className="text-[15px] font-semibold">Add a plan</DialogTitle>
        <AddPlanForm person={person} day={day < new Date() ? addDays(new Date(), 1) : day} onAdded={(id, start) => { onOpenChange(false); onAdded(id, start); }} />
      </DialogContent>
    </Dialog>
  );
}

function AddPlanForm({ person, day, onAdded }: { person: WifeId; day: Date; onAdded: (id: string, start: Date) => void }) {
  const { state, addEvent } = useDemo();
  const [form, setForm] = useState({ title: "", wifeId: person, date: format(day, "yyyy-MM-dd"), time: "19:00", durationMins: 120, location: "" });
  const set = (patch: Partial<typeof form>) => setForm((prev) => ({ ...prev, ...patch }));

  const start = new Date(`${form.date}T${form.time}`);
  const valid = !Number.isNaN(start.getTime());
  const plan = valid
    ? { wifeId: form.wifeId, title: form.title.trim(), start: start.toISOString(), durationMins: form.durationMins, location: form.location.trim() || "To be decided" }
    : null;
  const clash = plan && findConflicts([...state.events, { ...plan, id: "new" }]).find((item) => item.first.id === "new" || item.second.id === "new");
  const other = clash && (clash.first.id === "new" ? clash.second : clash.first);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!plan || !plan.title) return;
    onAdded(addEvent(plan), start);
    toast("Plan added");
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <Field id="plan-title" label="What">
        <Input id="plan-title" required autoFocus value={form.title} onChange={(event) => set({ title: event.target.value })} placeholder="Dinner" />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field id="plan-person" label="With">
          <NativeSelect id="plan-person" value={form.wifeId} onChange={(event) => set({ wifeId: event.target.value as WifeId })}>
            {state.wives.map((wife) => (
              <option key={wife.id} value={wife.id}>
                {wife.name}
              </option>
            ))}
          </NativeSelect>
        </Field>
        <Field id="plan-place" label="Where">
          <Input id="plan-place" value={form.location} onChange={(event) => set({ location: event.target.value })} />
        </Field>
        <Field id="plan-date" label="Day">
          <Input id="plan-date" type="date" required value={form.date} onChange={(event) => set({ date: event.target.value })} />
        </Field>
        <div className="grid grid-cols-2 gap-2">
          <Field id="plan-time" label="Time">
            <Input id="plan-time" type="time" required min="08:00" max="23:30" value={form.time} onChange={(event) => set({ time: event.target.value })} />
          </Field>
          <Field id="plan-length" label="Length">
            <NativeSelect id="plan-length" value={form.durationMins} onChange={(event) => set({ durationMins: Number(event.target.value) })}>
              {[45, 60, 90, 120, 180].map((minutes) => (
                <option key={minutes} value={minutes}>
                  {minutes < 60 ? `${minutes} min` : `${minutes / 60} hr`}
                </option>
              ))}
            </NativeSelect>
          </Field>
        </div>
      </div>
      {other && (
        <p role="status" className="rounded-[7px] bg-[#fdf8ee] px-3 py-2 text-amber">
          This overlaps with {state.wives.find((wife) => wife.id === other.wifeId)?.name}&apos;s “{other.title}”.
        </p>
      )}
      <div className="flex justify-end pt-1">
        <Button type="submit" size="xs">
          {other ? "Add anyway" : "Add plan"}
        </Button>
      </div>
    </form>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="min-w-0 space-y-1">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  );
}
