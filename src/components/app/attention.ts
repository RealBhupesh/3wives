import { differenceInCalendarDays, format, formatDistanceToNowStrict } from "date-fns";
import { findConflicts } from "@/lib/calendar";
import type { DemoState, WifeId } from "@/lib/types";

export interface AttentionItem {
  id: string;
  kind: "review" | "conflict" | "draft" | "date" | "mood";
  wifeId: WifeId;
  title: string;
  note: string;
  /** Short date or age shown at the end of the row. */
  when: string;
  href: string;
}

export const inDays = (date: Date, now = new Date()) => {
  const days = differenceInCalendarDays(date, now);
  return days === 0 ? "today" : days === 1 ? "tomorrow" : days > 0 ? `in ${days} days` : days === -1 ? "yesterday" : `${-days} days ago`;
};

/** "12m", "4h", "3d". */
export const age = (value: string) =>
  formatDistanceToNowStrict(new Date(value))
    .replace(/ minutes?/, "m")
    .replace(/ hours?/, "h")
    .replace(/ days?/, "d")
    .replace(/ months?/, "mo")
    .replace(/^\d+ seconds?$/, "now");

/** Someone is waiting on you: a draft to approve, or a question that stopped one. */
export function isWaiting(state: DemoState, id: WifeId) {
  return Boolean(state.drafts[id]) || state.reviews.some((review) => review.wifeId === id && review.outcome === "reply" && review.status === "open");
}

export function openConflicts(state: DemoState) {
  return findConflicts(state.events).filter((conflict) => !state.keptConflicts.includes(conflict.id));
}

/** Everything waiting on a decision, most pressing first. */
export function attentionItems(state: DemoState): AttentionItem[] {
  const items: AttentionItem[] = [];

  for (const review of state.reviews.filter((item) => item.status === "open")) {
    items.push({ id: review.id, kind: "review", wifeId: review.wifeId, title: review.title, note: "Choose how to handle it", when: age(review.openedAt), href: `/dashboard/incidents?id=${review.id}` });
  }
  if (state.settings.conflictAlerts) {
    for (const { id, first, second } of openConflicts(state)) {
      items.push({
        id,
        kind: "conflict",
        wifeId: second.wifeId,
        title: `Two plans on ${format(new Date(second.start), "EEEE")}`,
        note: `${first.title}, ${second.title}`,
        when: format(new Date(second.start), "MMM d"),
        href: `/dashboard/calendar?event=${second.id}`,
      });
    }
  }
  for (const wife of state.wives) {
    const draft = state.drafts[wife.id];
    if (draft) {
      items.push({ id: draft.id, kind: "draft", wifeId: wife.id, title: `Reply to ${wife.name}`, note: draft.options[draft.index], when: age(draft.at), href: `/dashboard/conversations?wife=${wife.id}` });
    }
  }
  if (state.settings.dateReminders) {
    for (const wife of state.wives) {
      for (const [label, date] of [["Birthday", wife.birthday], ["Anniversary", wife.anniversary]] as const) {
        const days = differenceInCalendarDays(new Date(date), new Date());
        const chosen = state.gifts.some((gift) => gift.wifeId === wife.id && gift.occasion === label && gift.status !== "idea");
        if (days >= 0 && days <= 14 && !chosen) {
          items.push({ id: `${wife.id}-${label}`, kind: "date", wifeId: wife.id, title: `${wife.name}'s ${label.toLowerCase()} is ${inDays(new Date(date))}`, note: "No gift chosen yet", when: format(new Date(date), "MMM d"), href: `/dashboard/gifts?wife=${wife.id}` });
        }
      }
    }
  }
  if (state.settings.moodAlerts) {
    for (const wife of state.wives.filter((item) => item.mood === "tense")) {
      items.push({ id: `${wife.id}-mood`, kind: "mood", wifeId: wife.id, title: `${wife.name} is quieter than usual`, note: "Turning up may help more than a text", when: "", href: `/dashboard/relationships?wife=${wife.id}` });
    }
  }
  return items;
}
