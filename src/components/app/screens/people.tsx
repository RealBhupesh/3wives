"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type ReactNode } from "react";
import { format } from "date-fns";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, NativeSelect } from "@/components/ui/input";
import { useDemo } from "@/lib/store";
import type { Mood, Wife, WifeId } from "@/lib/types";
import { cn } from "@/lib/utils";
import { inDays } from "../attention";
import { AppPage } from "../page";
import { isWifeId } from "../people-filter";
import { Avatar, Block, Card, rowClass } from "../ui";

const MOODS: Record<Mood, string> = { good: "Good", watch: "Keep an eye on it", tense: "Tense" };

export function PeopleScreen() {
  const params = useSearchParams();
  const { state } = useDemo();
  const requested = params.get("wife");
  const id: WifeId = isWifeId(requested) ? requested : "sophia";
  const person = state.wives.find((wife) => wife.id === id)!;

  return (
    <AppPage
      listTitle="People"
      list={
        <ul className="space-y-px">
          {state.wives.map((wife) => (
            <li key={wife.id}>
              <Link href={`/dashboard/relationships?wife=${wife.id}`} aria-current={wife.id === id ? "page" : undefined} className={rowClass(wife.id === id)}>
                <Avatar person={wife.id} size={28} />
                <span className="min-w-0">
                  <span className="block truncate font-medium">{wife.fullName}</span>
                  <span className="block truncate text-[12.5px] text-faint">{wife.city}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      }
      title={<span className="truncate font-medium">{person.fullName}</span>}
      actions={
        <Button asChild size="xs" variant="outline">
          <Link href={`/dashboard/conversations?wife=${id}`}>Open conversation</Link>
        </Button>
      }
    >
      <Profile key={id} person={person} />
    </AppPage>
  );
}

function Profile({ person }: { person: Wife }) {
  const { state, updateWife } = useDemo();
  const patch = (value: Partial<Wife>) => updateWife(person.id, value);
  const next = state.events
    .filter((event) => event.wifeId === person.id && new Date(event.start) > new Date())
    .sort((a, b) => a.start.localeCompare(b.start))
    .slice(0, 3);

  return (
    <div className="slim-scroll flex-1 overflow-y-auto">
      <div className="mx-auto w-full max-w-[640px] space-y-8 px-4 pb-16 pt-8">
        <header className="flex items-center gap-4">
          <Avatar person={person.id} size={52} />
          <div className="min-w-0">
            <h1 className="font-[family-name:var(--font-display)] text-[22px] leading-tight tracking-[-0.02em]">{person.fullName}</h1>
            <p className="mt-0.5 text-faint">
              {person.occupation}, {person.city}
            </p>
          </div>
        </header>

        <Block title="How things are" note="If things are tense, you'll see it in your inbox.">
          <Card className="divide-y divide-line">
            <Row label="Mood">
              <NativeSelect aria-label="Mood" value={person.mood} onChange={(event) => patch({ mood: event.target.value as Mood })} className="w-[180px]">
                {Object.entries(MOODS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </NativeSelect>
            </Row>
            <Row label="Latest note" stack>
              <EditableText label="Latest note" value={person.moodNote} onSave={(moodNote) => patch({ moodNote })} />
            </Row>
            <Row label="How she writes" stack>
              <EditableText label="How she writes" value={person.voice} onSave={(voice) => patch({ voice })} />
            </Row>
          </Card>
        </Block>

        <Block title="Things to avoid" note="What to steer clear of, in your own words.">
          <EditableList label="thing to avoid" items={person.boundaries} onChange={(boundaries) => patch({ boundaries })} />
        </Block>

        <Block title="Interests">
          <EditableList label="interest" items={person.interests} onChange={(interests) => patch({ interests })} />
        </Block>

        <Block title="Dates and budget">
          <Card className="divide-y divide-line">
            {(["birthday", "anniversary"] as const).map((key) => (
              <Row key={key} label={key === "birthday" ? "Birthday" : "Anniversary"}>
                <span className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1">
                  <span className="text-faint">{inDays(new Date(person[key]))}</span>
                  <Input
                    type="date"
                    aria-label={key === "birthday" ? "Birthday" : "Anniversary"}
                    value={format(new Date(person[key]), "yyyy-MM-dd")}
                    onChange={(event) => event.target.value && patch({ [key]: new Date(`${event.target.value}T00:00`).toISOString() })}
                    className="w-[150px]"
                  />
                </span>
              </Row>
            ))}
            <Row label="Gift budget">
              <span className="flex items-center gap-1.5">
                <span className="text-faint">$</span>
                <Input
                  type="number"
                  min={0}
                  step={50}
                  aria-label="Gift budget in dollars"
                  value={person.budget}
                  onChange={(event) => patch({ budget: Math.max(0, Number(event.target.value) || 0) })}
                  className="w-[100px]"
                />
              </span>
            </Row>
          </Card>
        </Block>

        <Block title="Next plans">
          <Card className="divide-y divide-line overflow-hidden">
            {next.length === 0 && <p className="px-3.5 py-4 text-faint">Nothing planned yet.</p>}
            {next.map((event) => (
              <Link key={event.id} href={`/dashboard/calendar?event=${event.id}`} className="flex items-center justify-between gap-4 px-3.5 py-2.5 transition-colors hover:bg-ink/[0.02]">
                <span className="truncate font-medium">{event.title}</span>
                <span className="shrink-0 text-faint">{format(new Date(event.start), "EEE, MMM d, h:mm a")}</span>
              </Link>
            ))}
          </Card>
        </Block>
      </div>
    </div>
  );
}

function Row({ label, stack, children }: { label: string; stack?: boolean; children: ReactNode }) {
  return (
    <div className={cn("flex min-h-11 items-center justify-between gap-6 px-3.5 py-2", stack && "items-start gap-x-6 gap-y-1 max-sm:flex-col")}>
      <span className={cn("shrink-0", stack && "py-1")}>{label}</span>
      <div className="flex min-w-0 flex-1 justify-end max-sm:w-full">{children}</div>
    </div>
  );
}

function EditableText({ label, value, onSave }: { label: string; value: string; onSave: (value: string) => void }) {
  const [text, setText] = useState(value);
  return (
    <textarea
      aria-label={label}
      value={text}
      rows={1}
      onChange={(event) => setText(event.target.value)}
      onBlur={() => (text.trim() ? onSave(text.trim()) : setText(value))}
      className="field-sizing-content block w-full max-w-[400px] max-sm:-mx-2 max-sm:max-w-none resize-none rounded-[6px] bg-transparent px-2 py-1 text-muted outline-none hover:bg-ink/[0.03] focus:bg-ink/[0.03] focus:text-ink focus-visible:outline-none max-md:text-[16px]"
    />
  );
}

function EditableList({ label, items, onChange }: { label: string; items: string[]; onChange: (items: string[]) => void }) {
  const [text, setText] = useState("");
  return (
    <Card className="divide-y divide-line">
      {items.map((item) => (
        <div key={item} className="group flex min-h-10 items-center justify-between gap-4 px-3.5 py-1.5">
          <span>{item}</span>
          <button type="button" aria-label={`Remove ${item}`} onClick={() => onChange(items.filter((value) => value !== item))} className="rounded p-1 text-faint transition-opacity hover:text-ink md:opacity-0 md:focus-visible:opacity-100 md:group-hover:opacity-100">
            <X className="size-3.5" />
          </button>
        </div>
      ))}
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const value = text.trim();
          if (value && !items.includes(value)) onChange([...items, value]);
          setText("");
        }}
      >
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          aria-label={`Add ${label}`}
          placeholder="Add another, then press Enter"
          className="h-10 w-full bg-transparent px-3.5 outline-none placeholder:text-faint focus-visible:outline-none max-md:text-[16px]"
        />
      </form>
    </Card>
  );
}
