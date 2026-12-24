import { differenceInCalendarDays, format } from "date-fns";
import { findConflicts } from "@/lib/calendar";
import type { DemoState, WifeId } from "@/lib/types";

export interface AttentionItem {
  id: string;
  kind: "review" | "conflict" | "draft" | "date" | "mood";
  wifeId: WifeId;
  title: string;
  note: string;
  href: string;
}

export const inDays = (date: Date, now = new Date()) => {
  const days = differenceInCalendarDays(date, now);
  return days === 0 ? "today" : days === 1 ? "tomorrow" : days > 0 ? `in ${days} days` : days === -1 ? "yesterday" : `${-days} days ago`;
};

export function openConflicts(state: DemoState) {
  return findConflicts(state.events).filter((conflict) => !state.keptConflicts.includes(conflict.id));
}

/** Everything waiting on a decision, most pressing first. */
export function attentionItems(state: DemoState): AttentionItem[] {
  const name = (id: WifeId) => state.wives.find((wife) => wife.id === id)?.name ?? id;
  const items: AttentionItem[] = [];

  for (const review of state.reviews.filter((item) => item.status === "open")) {
    items.push({ id: review.id, kind: "review", wifeId: review.wifeId, title: review.title, note: "Waiting for you to choose", href: `/dashboard/incidents?id=${review.id}` });
  }
  if (state.settings.conflictAlerts) {
    for (const { id, first, second } of openConflicts(state)) {
      items.push({
        id,
        kind: "conflict",
        wifeId: second.wifeId,
        title: `Two plans on ${format(new Date(second.start), "EEEE")}`,
        note: `${name(first.wifeId)} and ${name(second.wifeId)}, ${format(new Date(second.start), "MMM d")}`,
        href: `/dashboard/calendar?event=${second.id}`,
      });
    }
  }
  for (const wife of state.wives) {
    const draft = state.drafts[wife.id];
    if (draft) {
      items.push({ id: draft.id, kind: "draft", wifeId: wife.id, title: `Reply to ${wife.name}`, note: draft.options[draft.index], href: `/dashboard/conversations?wife=${wife.id}` });
    }
  }
  if (state.settings.dateReminders) {
    for (const wife of state.wives) {
      for (const [label, date] of [["Birthday", wife.birthday], ["Anniversary", wife.anniversary]] as const) {
        const days = differenceInCalendarDays(new Date(date), new Date());
        const chosen = state.gifts.some((gift) => gift.wifeId === wife.id && gift.occasion === label && gift.status !== "idea");
        if (days >= 0 && days <= 14 && !chosen) {
          items.push({ id: `${wife.id}-${label}`, kind: "date", wifeId: wife.id, title: `${wife.name}'s ${label.toLowerCase()} is ${inDays(new Date(date))}`, note: "No gift chosen yet", href: `/dashboard/gifts?wife=${wife.id}` });
        }
      }
    }
  }
  if (state.settings.moodAlerts) {
    for (const wife of state.wives.filter((item) => item.mood === "tense")) {
      items.push({ id: `${wife.id}-mood`, kind: "mood", wifeId: wife.id, title: `${wife.name} is quieter than usual`, note: "Turning up may help more than a text", href: `/dashboard/relationships?wife=${wife.id}` });
    }
  }
  return items;
}
