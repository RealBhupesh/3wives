"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { createInitialState, DEMO_NOW, STATE_VERSION } from "./data";
import { createDraft, replyFrom } from "./inference";
import type { Account, CalendarEvent, DemoState, Draft, GiftStatus, Memory, Settings, Wife, WifeId } from "./types";

const STORAGE_KEY = "3wives.demo.v2";

/** What is happening in a thread right now. Never saved. */
export type Activity = "typing" | "drafting";

interface DemoContextValue {
  state: DemoState;
  hydrated: boolean;
  activity: Partial<Record<WifeId, Activity>>;
  updateWife: (id: WifeId, patch: Partial<Wife>) => void;
  updateAccount: (patch: Partial<Account>) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  startDraft: (wifeId: WifeId, instruction?: string) => void;
  updateDraft: (wifeId: WifeId, patch: Partial<Draft> | null) => void;
  approveDraft: (wifeId: WifeId) => void;
  addMemory: (memory: Omit<Memory, "id" | "learnedAt">) => void;
  updateMemory: (id: string, patch: Partial<Memory>) => void;
  removeMemory: (id: string) => void;
  addEvent: (event: Omit<CalendarEvent, "id">) => string;
  updateEvent: (id: string, patch: Partial<CalendarEvent>) => void;
  removeEvent: (id: string) => void;
  keepConflict: (id: string) => void;
  setGiftStatus: (id: string, status: GiftStatus) => void;
  resolveReview: (id: string, optionId: string) => void;
  resetDemo: () => void;
  exportDemo: () => string;
}

const DemoContext = createContext<DemoContextValue | null>(null);

const uid = (prefix: string) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

function readStoredState(): DemoState {
  if (typeof window === "undefined") return createInitialState(DEMO_NOW);
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Partial<DemoState>) : null;
    if (parsed?.version === STATE_VERSION) return { ...createInitialState(), ...parsed };
  } catch {
    // Corrupt storage falls back to the seeded demo.
  }
  return createInitialState();
}

const subscribeToClient = () => () => {};

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(readStoredState);
  const [activity, setActivity] = useState<DemoContextValue["activity"]>({});
  // False during SSR and the hydration pass, true once mounted on the client.
  const hydrated = useSyncExternalStore(
    subscribeToClient,
    () => true,
    () => false,
  );

  const latest = useRef(state);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    latest.current = state;
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Private-mode storage failures should not break the demo.
    }
  }, [state, hydrated]);

  const later = useCallback((run: () => void, ms: number) => {
    timers.current.push(window.setTimeout(run, ms));
  }, []);

  const mark = useCallback((wifeId: WifeId, value: Activity | undefined) => {
    setActivity((prev) => ({ ...prev, [wifeId]: value }));
  }, []);

  const updateDraft = useCallback((wifeId: WifeId, patch: Partial<Draft> | null) => {
    setState((prev) => {
      const current = prev.drafts[wifeId];
      const next = patch === null ? null : current ? { ...current, ...patch } : current;
      return { ...prev, drafts: { ...prev.drafts, [wifeId]: next } };
    });
  }, []);

  const startDraft = useCallback(
    (wifeId: WifeId, instruction?: string) => {
      mark(wifeId, "drafting");
      updateDraft(wifeId, null);
      later(() => {
        const draft = createDraft(latest.current, wifeId, { instruction });
        setState((prev) => ({ ...prev, drafts: { ...prev.drafts, [wifeId]: draft } }));
        mark(wifeId, undefined);
      }, 2400);
    },
    [later, mark, updateDraft],
  );

  const approveDraft = useCallback(
    (wifeId: WifeId) => {
      const draft = latest.current.drafts[wifeId];
      if (!draft) return;
      const say = (role: "user" | "wife", text: string) =>
        setState((prev) => ({
          ...prev,
          messages: [...prev.messages, { id: uid("msg"), wifeId, role, text, at: new Date().toISOString() }],
        }));

      say("user", draft.options[draft.index]);
      updateDraft(wifeId, null);
      later(() => mark(wifeId, "typing"), 900);
      later(() => {
        say("wife", replyFrom(wifeId, draft.intent, latest.current.messages.length));
        mark(wifeId, undefined);
        if (latest.current.settings.autoDraft) later(() => startDraft(wifeId), 500);
      }, 3000);
    },
    [later, mark, startDraft, updateDraft],
  );

  const resetDemo = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    setActivity({});
    setState(createInitialState());
  }, []);

  const value = useMemo<DemoContextValue>(() => {
    const patchList = <T extends { id: string }>(list: T[], id: string, patch: Partial<T>) =>
      list.map((item) => (item.id === id ? { ...item, ...patch } : item));

    return {
      state,
      hydrated,
      activity,
      startDraft,
      updateDraft,
      approveDraft,
      resetDemo,
      updateWife: (id, patch) => setState((prev) => ({ ...prev, wives: patchList(prev.wives, id, patch) })),
      updateAccount: (patch) => setState((prev) => ({ ...prev, account: { ...prev.account, ...patch } })),
      updateSettings: (patch) => setState((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } })),
      addMemory: (memory) =>
        setState((prev) => ({
          ...prev,
          memories: [{ ...memory, id: uid("mem"), learnedAt: new Date().toISOString() }, ...prev.memories],
        })),
      updateMemory: (id, patch) => setState((prev) => ({ ...prev, memories: patchList(prev.memories, id, patch) })),
      removeMemory: (id) => setState((prev) => ({ ...prev, memories: prev.memories.filter((item) => item.id !== id) })),
      addEvent: (event) => {
        const id = uid("event");
        setState((prev) => ({ ...prev, events: [...prev.events, { ...event, id }] }));
        return id;
      },
      updateEvent: (id, patch) => setState((prev) => ({ ...prev, events: patchList(prev.events, id, patch) })),
      removeEvent: (id) => setState((prev) => ({ ...prev, events: prev.events.filter((item) => item.id !== id) })),
      keepConflict: (id) => setState((prev) => ({ ...prev, keptConflicts: [...prev.keptConflicts, id] })),
      setGiftStatus: (id, status) => setState((prev) => ({ ...prev, gifts: patchList(prev.gifts, id, { status }) })),
      resolveReview: (id, optionId) =>
        setState((prev) => {
          const review = prev.reviews.find((item) => item.id === id);
          const option = review?.options.find((item) => item.id === optionId);
          if (!review || !option) return prev;
          const next = {
            ...prev,
            reviews: patchList(prev.reviews, id, {
              status: "resolved" as const,
              resolution: review.outcome === "reply" ? `You chose “${option.label}”.` : option.text,
            }),
          };
          if (id === "ring" && optionId === "drop") {
            next.gifts = prev.gifts.filter((gift) => !gift.name.includes("signet ring"));
          }
          if (review.outcome === "reply") {
            const draft: Draft = {
              id: uid("draft"),
              wifeId: review.wifeId,
              intent: "suspicion",
              options: [option.text, ...review.options.filter((item) => item.id !== optionId).map((item) => item.text)],
              index: 0,
              memoryIds: [],
              at: new Date().toISOString(),
            };
            next.drafts = { ...prev.drafts, [review.wifeId]: draft };
          }
          return next;
        }),
      exportDemo: () => JSON.stringify(state, null, 2),
    };
  }, [state, hydrated, activity, startDraft, updateDraft, approveDraft, resetDemo]);

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) throw new Error("useDemo must be used inside DemoProvider");
  return context;
}
