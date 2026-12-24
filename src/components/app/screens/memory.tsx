"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { format } from "date-fns";
import { EyeOff, Pin, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input, Label, NativeSelect, Textarea } from "@/components/ui/input";
import { useDemo } from "@/lib/store";
import type { Memory, MemoryKind, WifeId } from "@/lib/types";
import { cn } from "@/lib/utils";
import { AppPage, iconButton } from "../page";
import { PeopleFilter, type PersonFilter } from "../people-filter";
import { Avatar, Empty, ListLabel, rowClass } from "../ui";

const KINDS: Record<MemoryKind, string> = {
  preference: "Preferences",
  sensitive: "Handle with care",
  milestone: "Dates",
  logistics: "Practical",
  gift: "Gift hints",
};

const SOURCES: Record<Memory["source"], string> = {
  conversation: "From a conversation",
  calendar: "From the calendar",
  manual: "You added this",
};

export function MemoryScreen() {
  const params = useSearchParams();
  const router = useRouter();
  const { state } = useDemo();
  const [person, setPerson] = useState<PersonFilter>("all");
  const [kind, setKind] = useState<MemoryKind | "all">("all");
  const [query, setQuery] = useState("");
  const [adding, setAdding] = useState(false);

  const requested = state.memories.find((memory) => memory.id === params.get("id"));
  const search = query.trim().toLowerCase();
  const matches = (memory: Memory) =>
    (person === "all" || memory.wifeId === person) && (!search || `${memory.title} ${memory.detail}`.toLowerCase().includes(search));
  const base = state.memories.filter(matches);
  const rows = base
    .filter((memory) => kind === "all" || memory.kind === kind)
    .sort((a, b) => Number(b.pinned ?? false) - Number(a.pinned ?? false) || b.learnedAt.localeCompare(a.learnedAt));
  const open = (id: string | null) => router.replace(id ? `/dashboard/memory?id=${id}` : "/dashboard/memory", { scroll: false });

  return (
    <AppPage
      listTitle="Memory"
      listActions={
        <button type="button" aria-label="Add a memory" onClick={() => setAdding(true)} className={iconButton}>
          <Plus className="size-4" />
        </button>
      }
      list={
        <div className="space-y-5">
          <PeopleFilter value={person} onChange={setPerson} meta={(value) => state.memories.filter((memory) => value === "all" || memory.wifeId === value).length} />
          <div>
            <ListLabel>Type</ListLabel>
            {(["all", ...Object.keys(KINDS)] as (MemoryKind | "all")[]).map((value) => (
              <button key={value} type="button" aria-pressed={kind === value} onClick={() => setKind(value)} className={rowClass(kind === value)}>
                <span className="flex-1">{value === "all" ? "All types" : KINDS[value]}</span>
                <span className="text-[12px] text-faint">{base.filter((memory) => value === "all" || memory.kind === value).length}</span>
              </button>
            ))}
          </div>
        </div>
      }
      title={
        <label className="flex min-w-0 flex-1 items-center gap-2">
          <Search className="size-4 shrink-0 text-faint" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search memories"
            placeholder="Search memories"
            className="h-8 min-w-0 flex-1 bg-transparent outline-none placeholder:text-faint focus-visible:outline-none max-md:text-[16px]"
          />
        </label>
      }
      actions={
        <Button size="xs" onClick={() => setAdding(true)}>
          <Plus /> Add memory
        </Button>
      }
      details={requested ? <MemoryDetails key={requested.id} memory={requested} onClose={() => open(null)} /> : undefined}
      detailsTitle="Memory"
      detailsInline
    >
      <h1 className="sr-only">Memory</h1>
      <div className="slim-scroll flex-1 overflow-y-auto">
        {rows.length === 0 && <Empty title="No memories here" note="Try another person or type, or clear the search." />}
        <ul>
          {rows.map((memory) => (
            <li key={memory.id} className="border-b border-line">
              <button
                type="button"
                aria-pressed={requested?.id === memory.id}
                onClick={() => open(memory.id)}
                className={cn("flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors", requested?.id === memory.id ? "bg-ink/[0.045]" : "hover:bg-ink/[0.02]")}
              >
                <Avatar person={memory.wifeId} size={22} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="truncate font-medium">{memory.title}</span>
                    {memory.pinned && <Pin className="size-3 shrink-0 text-faint" aria-label="Pinned" />}
                    {memory.kind === "sensitive" && <EyeOff className="size-3 shrink-0 text-faint" aria-label="Handle with care" />}
                  </span>
                  <span className="block truncate text-faint">{memory.detail}</span>
                </span>
                <span className="hidden w-[110px] shrink-0 text-faint sm:block">{KINDS[memory.kind]}</span>
                <span className="w-12 shrink-0 text-right text-faint">{format(new Date(memory.learnedAt), "MMM d")}</span>
              </button>
              {requested?.id === memory.id && (
                <div className="border-t border-line bg-white xl:hidden">
                  <MemoryDetails memory={memory} onClose={() => open(null)} />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
      <Dialog open={adding} onOpenChange={setAdding}>
        <DialogContent className="max-w-[420px] gap-3 p-5 text-[13px]" aria-describedby={undefined}>
          <DialogTitle className="text-[15px] font-semibold">Add a memory</DialogTitle>
          <AddMemoryForm person={person === "all" ? "sophia" : person} onDone={() => setAdding(false)} />
        </DialogContent>
      </Dialog>
    </AppPage>
  );
}

function MemoryDetails({ memory, onClose }: { memory: Memory; onClose: () => void }) {
  const { state, addMemory, updateMemory, removeMemory } = useDemo();
  const [detail, setDetail] = useState(memory.detail);
  const person = state.wives.find((wife) => wife.id === memory.wifeId)!;
  const changed = detail.trim() !== memory.detail && detail.trim().length > 0;

  return (
    <div className="p-4">
      <h2 className="text-[15px] font-semibold">{memory.title}</h2>
      <p className="mt-1 flex items-center gap-1.5 text-faint">
        <Avatar person={memory.wifeId} size={16} /> {person.name}
      </p>
      <Label htmlFor={`detail-${memory.id}`} className="sr-only">
        What to remember
      </Label>
      <Textarea id={`detail-${memory.id}`} value={detail} onChange={(event) => setDetail(event.target.value)} rows={5} className="mt-3.5 text-[13px] leading-[1.5]" />
      {changed && (
        <div className="mt-2 flex gap-1.5">
          <Button
            size="xs"
            onClick={() => {
              updateMemory(memory.id, { detail: detail.trim() });
              toast("Memory updated");
            }}
          >
            Save
          </Button>
          <Button size="xs" variant="ghost" onClick={() => setDetail(memory.detail)}>
            Cancel
          </Button>
        </div>
      )}
      <dl className="mt-4 space-y-2">
        {[
          ["Type", KINDS[memory.kind]],
          ["Source", SOURCES[memory.source]],
          ["Learned", format(new Date(memory.learnedAt), "MMMM d, yyyy")],
          ["Used with", `${person.name} only`],
        ].map(([label, value]) => (
          <div key={label} className="flex gap-3">
            <dt className="w-16 shrink-0 text-faint">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 flex gap-1.5 border-t border-line pt-3.5">
        <Button size="xs" variant="outline" onClick={() => updateMemory(memory.id, { pinned: !memory.pinned })}>
          <Pin /> {memory.pinned ? "Unpin" : "Pin"}
        </Button>
        <Button
          size="xs"
          variant="ghost"
          onClick={() => {
            removeMemory(memory.id);
            onClose();
            toast("Memory forgotten", {
              action: { label: "Undo", onClick: () => addMemory({ wifeId: memory.wifeId, kind: memory.kind, title: memory.title, detail: memory.detail, source: memory.source, pinned: memory.pinned }) },
            });
          }}
        >
          <Trash2 /> Forget
        </Button>
      </div>
    </div>
  );
}

function AddMemoryForm({ person, onDone }: { person: WifeId; onDone: () => void }) {
  const { state, addMemory } = useDemo();
  const [form, setForm] = useState<{ wifeId: WifeId; kind: MemoryKind; title: string; detail: string }>({ wifeId: person, kind: "preference", title: "", detail: "" });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!form.title.trim() || !form.detail.trim()) return;
    addMemory({ ...form, title: form.title.trim(), detail: form.detail.trim(), source: "manual" });
    toast("Memory added");
    onDone();
  };
  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label htmlFor="memory-person">About</Label>
          <NativeSelect id="memory-person" value={form.wifeId} onChange={(event) => setForm({ ...form, wifeId: event.target.value as WifeId })}>
            {state.wives.map((wife) => (
              <option key={wife.id} value={wife.id}>
                {wife.name}
              </option>
            ))}
          </NativeSelect>
        </div>
        <div className="space-y-1">
          <Label htmlFor="memory-kind">Type</Label>
          <NativeSelect id="memory-kind" value={form.kind} onChange={(event) => setForm({ ...form, kind: event.target.value as MemoryKind })}>
            {Object.entries(KINDS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </NativeSelect>
        </div>
      </div>
      <div className="space-y-1">
        <Label htmlFor="memory-title">Title</Label>
        <Input id="memory-title" required value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
      </div>
      <div className="space-y-1">
        <Label htmlFor="memory-detail">What to remember</Label>
        <Textarea id="memory-detail" required rows={3} value={form.detail} onChange={(event) => setForm({ ...form, detail: event.target.value })} />
      </div>
      <div className="flex justify-end pt-1">
        <Button type="submit" size="xs">
          Add memory
        </Button>
      </div>
    </form>
  );
}
