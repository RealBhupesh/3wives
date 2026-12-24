"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { addDays, addWeeks, eachDayOfInterval, endOfWeek, format, isSameDay, isSameMonth, isToday, startOfWeek } from "date-fns";
import { CalendarX2, ChevronLeft, ChevronRight, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input, Label, NativeSelect } from "@/components/ui/input";
import { duration, endOf, findConflicts, suggestMove } from "@/lib/calendar";
import { useDemo } from "@/lib/store";
import type { CalendarEvent, Conflict, WifeId } from "@/lib/types";
import { cn } from "@/lib/utils";
import { openConflicts } from "../attention";
import { AppPage, iconButton, PageTitle } from "../page";
import { PeopleFilter, type PersonFilter } from "../person-filter";
import { Avatar, Empty, GroupBar, personColor, rowClass, StatusMark } from "../ui";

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

  const details = event && (
    <EventDetails
      key={event.id}
      event={event}
      conflict={conflicts.find((item) => item.first.id === event.id || item.second.id === event.id)}
      onMoved={(date) => setAnchor(date)}
      onClose={() => {
        setSelected(null);
        setMobileOpen(false);
      }}
    />
  );

  const heading = isSameMonth(first, last) ? format(first, "MMMM yyyy") : `${format(first, "MMM")} – ${format(last, "MMM yyyy")}`;

  return (
    <AppPage
      title={<PageTitle>{heading}</PageTitle>}
      actions={
        <>
          <button type="button" aria-label="Previous week" onClick={() => setAnchor(addWeeks(anchor, -1))} className={iconButton}>
            <ChevronLeft className="size-4" strokeWidth={1.75} />
          </button>
          <button type="button" aria-label="Next week" onClick={() => setAnchor(addWeeks(anchor, 1))} className={iconButton}>
            <ChevronRight className="size-4" strokeWidth={1.75} />
          </button>
          <Button size="xs" variant="outline" onClick={() => setAnchor(new Date())} className="max-sm:hidden">
            Today
          </Button>
          <Button size="xs" onClick={() => setAdding(true)}>
            Add plan
          </Button>
        </>
      }
      toolbar={<PeopleFilter value={person} onChange={setPerson} count={(value) => state.events.filter((item) => new Date(item.start) > new Date() && (value === "all" || item.wifeId === value)).length} />}
      panel={details || <Upcoming conflicts={conflicts} events={visible} onSelect={select} />}
      panelTitle="Plans"
      panelInline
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

function Upcoming({ conflicts, events, onSelect }: { conflicts: Conflict[]; events: CalendarEvent[]; onSelect: (event: CalendarEvent) => void }) {
  const ahead = events.filter((event) => new Date(event.start) > new Date()).sort((a, b) => a.start.localeCompare(b.start));
  const groups = [
    { label: "Double booked", status: "waiting" as const, rows: conflicts.map((conflict) => conflict.second) },
    { label: "Confirmed", status: "done" as const, rows: ahead.filter((event) => !event.tentative) },
    { label: "Not confirmed", status: "soon" as const, rows: ahead.filter((event) => event.tentative) },
  ].filter((group) => group.rows.length > 0);
  return (
    <>
      <p className="flex h-11 items-center border-b border-line px-4 font-medium">Coming up</p>
      <div className="space-y-4 p-2.5">
        {groups.map((group) => (
          <section key={group.label}>
            <GroupBar mark={<StatusMark status={group.status} />} count={group.rows.length}>
              {group.label}
            </GroupBar>
            <ul className="pt-1">
              {group.rows.map((event) => (
                <li key={event.id}>
                  <button type="button" onClick={() => onSelect(event)} className={rowClass()}>
                    <Avatar person={event.wifeId} size={18} />
                    <span className="min-w-0 flex-1 truncate">{event.title}</span>
                    <span className="meta shrink-0 text-faint">{format(new Date(event.start), "MMM d")}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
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
      <div className="sticky top-0 z-20 flex border-b border-line bg-surface">
        <span className="w-13 shrink-0" />
        {days.map((day) => (
          <div key={day.toISOString()} className="flex flex-1 items-center justify-center gap-1.5 border-l border-line py-1.5 text-faint">
            {format(day, "EEE")}
            <span className={cn("flex h-[22px] min-w-[22px] items-center justify-center rounded-xs px-1 font-medium text-ink", isToday(day) && "bg-accent-tint text-accent-ink")}>{format(day, "d")}</span>
          </div>
        ))}
      </div>
      <div className="flex">
        <div className="w-13 shrink-0">
          {Array.from({ length: HOURS }, (_, index) => (
            <div key={index} className="relative" style={{ height: HOUR_PX }}>
              {index > 0 && <span className="meta absolute -top-[9px] right-2 text-[10.5px] text-faint">{format(new Date(2020, 0, 1, FIRST_HOUR + index), "h a")}</span>}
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
                  className={cn("absolute flex flex-col items-stretch justify-start overflow-hidden rounded-xs px-1.5 py-1 text-left text-[12px] leading-[1.3] transition-shadow", columns > 1 && "px-[2px] text-[10.5px] tracking-[-0.03em]", past && "opacity-55", selected === event.id && "shadow-[0_0_0_1.5px_var(--color-ink)]")}
                  style={{
                    borderLeft: conflicted.has(event.id) ? `2px solid var(--color-accent)` : `2px solid ${color.solid}`,
                    top: top + 1,
                    height: Math.max(height - 3, 22),
                    left: `calc(${(column / columns) * 100}% + 2px)`,
                    width: `calc(${100 / columns}% - 4px)`,
                    background: event.tentative ? "var(--color-surface)" : color.tint,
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
            <h2 className="px-2 pb-1 font-medium">{isToday(day) ? "Today" : format(day, "EEEE, MMMM d")}</h2>
            {today.map((event) => (
              <button key={event.id} type="button" onClick={() => onSelect(event)} className={rowClass(false)}>
                <Avatar person={event.wifeId} size={26} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{event.title}</span>
                  <span className="block truncate text-faint">
                    {format(new Date(event.start), "h:mm a")}, {event.location}
                  </span>
                </span>
                {conflicted.has(event.id) && <CalendarX2 className="size-4 text-accent-ink" aria-label="Double booked" />}
              </button>
            ))}
          </section>
        );
      })}
    </div>
  );
}

function EventDetails({ event, conflict, onMoved, onClose }: { event: CalendarEvent; conflict?: Conflict; onMoved: (date: Date) => void; onClose: () => void }) {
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
    <div>
      <div className="flex h-11 items-center gap-2.5 border-b border-line pl-4 pr-2.5">
        <StatusMark status={event.tentative ? "soon" : "done"} />
        <span className="text-muted">{event.tentative ? "Not confirmed" : "Confirmed"}</span>
        <button type="button" aria-label="Close" onClick={onClose} className={cn(iconButton, "ml-auto max-xl:hidden")}>
          <X className="size-4" strokeWidth={1.75} />
        </button>
      </div>
      <div className="p-4">
      <h2 className="text-[20px] leading-tight tracking-[-0.03em]">{event.title}</h2>
      {conflict && other && (
        <div className="mt-4 rounded-md bg-accent-tint p-3.5">
          <p>
            <span className="font-medium text-accent-ink">Double booked.</span> This overlaps with {otherName}&apos;s “{other.title}” by {duration(conflict.overlapMins)}.
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            <Button size="xs" onClick={move}>
              Move to {format(next, "EEE, MMM d")}
            </Button>
            <Button size="xs" variant="outline" onClick={() => keepConflict(conflict.id)}>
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
      <div className="mt-5 flex gap-1.5">
        <Button size="xs" variant="outline" onClick={() => updateEvent(event.id, { tentative: !event.tentative })}>
          {event.tentative ? "Confirm" : "Mark as not confirmed"}
        </Button>
        <Button
          size="xs"
          variant="ghost"
          onClick={() => {
            const { id, ...copy } = event;
            removeEvent(id);
            onClose();
            toast("Plan removed", { action: { label: "Undo", onClick: () => addEvent(copy) } });
          }}
        >
          Remove
        </Button>
      </div>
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
        <DialogTitle className="text-[18px]">Add a plan</DialogTitle>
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
        <p role="status" className="rounded-sm bg-accent-tint px-3 py-2 text-accent-ink">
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
