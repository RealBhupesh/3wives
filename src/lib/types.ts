export type WifeId = "sophia" | "olivia" | "isabella";

export type Mood = "good" | "watch" | "tense";

export interface Wife {
  id: WifeId;
  name: string;
  fullName: string;
  city: string;
  occupation: string;
  mood: Mood;
  moodNote: string;
  interests: string[];
  boundaries: string[];
  voice: string;
  budget: number;
  anniversary: string;
  birthday: string;
}

export interface Message {
  id: string;
  wifeId: WifeId;
  role: "user" | "wife";
  text: string;
  at: string;
}

export type MemoryKind = "preference" | "milestone" | "sensitive" | "logistics" | "gift";

export interface Memory {
  id: string;
  wifeId: WifeId;
  kind: MemoryKind;
  title: string;
  detail: string;
  source: "conversation" | "calendar" | "manual";
  learnedAt: string;
  pinned?: boolean;
}

export interface CalendarEvent {
  id: string;
  wifeId: WifeId;
  title: string;
  start: string;
  durationMins: number;
  location: string;
  tentative?: boolean;
  notes?: string;
}

export interface Conflict {
  id: string;
  first: CalendarEvent;
  second: CalendarEvent;
  overlapMins: number;
}

export type GiftStatus = "idea" | "approved" | "bought";

export interface Gift {
  id: string;
  wifeId: WifeId;
  name: string;
  price: number;
  occasion: string;
  reason: string;
  status: GiftStatus;
}

export type Intent =
  | "suspicion"
  | "apology"
  | "date"
  | "gift"
  | "affection"
  | "support"
  | "greeting"
  | "logistics"
  | "generic";

export interface Draft {
  id: string;
  wifeId: WifeId;
  intent: Intent;
  /** Alternatives to cycle through; the one at `index` is on screen. */
  options: string[];
  index: number;
  memoryIds: string[];
  at: string;
  /** Set once the user keeps a draft that mentions someone else's plans. */
  allowed?: boolean;
}

export interface ReviewOption {
  id: string;
  label: string;
  text: string;
  recommended?: boolean;
}

export interface Review {
  id: string;
  wifeId: WifeId;
  title: string;
  status: "open" | "resolved";
  openedAt: string;
  summary: string;
  found: string[];
  advice: string;
  /** What accepting an option does: hand over a reply, or just settle the matter. */
  outcome: "reply" | "settle";
  options: ReviewOption[];
  resolution?: string;
}

export interface Settings {
  autoDraft: boolean;
  leakCheck: boolean;
  conflictAlerts: boolean;
  dateReminders: boolean;
  moodAlerts: boolean;
}

export type PlanId = "monogamy" | "dual" | "triple" | "enterprise";

export interface Account {
  name: string;
  email: string;
  plan: PlanId;
}

export interface DemoState {
  version: number;
  account: Account;
  wives: Wife[];
  messages: Message[];
  memories: Memory[];
  events: CalendarEvent[];
  /** Ids of conflicts the user looked at and decided to live with. */
  keptConflicts: string[];
  gifts: Gift[];
  reviews: Review[];
  drafts: Record<WifeId, Draft | null>;
  settings: Settings;
}
