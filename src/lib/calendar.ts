import { addDays, addMinutes } from "date-fns";
import type { CalendarEvent, Conflict } from "./types";

export const endOf = (event: CalendarEvent) => addMinutes(new Date(event.start), event.durationMins);

function overlap(a: CalendarEvent, b: CalendarEvent) {
  const start = Math.max(new Date(a.start).getTime(), new Date(b.start).getTime());
  const end = Math.min(endOf(a).getTime(), endOf(b).getTime());
  return Math.max(0, Math.round((end - start) / 60000));
}

/** Upcoming plans with two different people that can't both be kept. */
export function findConflicts(events: CalendarEvent[], now = new Date()): Conflict[] {
  const upcoming = events.filter((event) => endOf(event) > now).sort((a, b) => a.start.localeCompare(b.start));
  const conflicts: Conflict[] = [];
  upcoming.forEach((first, index) => {
    for (const second of upcoming.slice(index + 1)) {
      const overlapMins = first.wifeId === second.wifeId ? 0 : overlap(first, second);
      // The start times are part of the id, so moving a plan reopens the question.
      if (overlapMins > 0) conflicts.push({ id: `${first.id}@${first.start}+${second.id}@${second.start}`, first, second, overlapMins });
    }
  });
  return conflicts;
}

/** The next day the plan fits at the same time without clashing with anyone. */
export function suggestMove(event: CalendarEvent, events: CalendarEvent[]): Date {
  const others = events.filter((item) => item.id !== event.id);
  for (let days = 1; days <= 14; days += 1) {
    const start = addDays(new Date(event.start), days);
    const moved = { ...event, start: start.toISOString() };
    if (others.every((item) => overlap(moved, item) === 0)) return start;
  }
  return addDays(new Date(event.start), 14);
}

export function duration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [hours && `${hours} hr`, rest && `${rest} min`].filter(Boolean).join(" ");
}
