"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { format } from "date-fns";
import { Pin, Search, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input, Label, NativeSelect, Textarea } from "@/components/ui/input";
import { useDemo } from "@/lib/store";
import type { Memory, MemoryKind, WifeId } from "@/lib/types";
import { MEMORY_KINDS } from "../memory-kinds";
import { AppPage, iconButton, PageTitle } from "../page";
import { PeopleFilter, type PersonFilter } from "../person-filter";
import { Avatar, Empty, GroupBar, rowClass } from "../ui";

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
  const [query, setQuery] = useState("");
  const [adding, setAdding] = useState(false);

  const requested = state.memories.find((memory) => memory.id === params.get("id"));
  const search = query.trim().toLowerCase();
  const matches = (memory: Memory) =>
    (person === "all" || memory.wifeId === person) && (!search || `${memory.title} ${memory.detail}`.toLowerCase().includes(search));
  const found = state.memories
    .filter(matches)
    .sort((a, b) => Number(b.pinned ?? false) - Number(a.pinned ?? false) || b.learnedAt.localeCompare(a.learnedAt));
  const open = (id: string | null) => router.replace(id ? `/dashboard/memory?id=${id}` : "/dashboard/memory", { scroll: false });

  return (
    <AppPage
      title={<PageTitle>Memory</PageTitle>}
      actions={
        <Button size="xs" onClick={() => setAdding(true)}>
          Add memory
        </Button>
      }
      toolbar={
        <>
          <PeopleFilter value={person} onChange={setPerson} count={(value) => state.memories.filter((memory) => value === "all" || memory.wifeId === value).length} />
          <label className="flex h-7 min-w-[140px] flex-1 max-sm:basis-full sm:ml-auto sm:max-w-[320px] items-center gap-2 rounded-sm border border-line px-2 focus-within:border-ink">
            <Search className="size-3.5 shrink-0 text-faint" strokeWidth={1.75} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search memories"
              placeholder="Search memories"
              className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-faint focus-visible:outline-none max-md:text-[16px]"
            />
          </label>
        </>
      }
      panel={requested ? <MemoryDetails key={requested.id} memory={requested} onClose={() => open(null)} /> : undefined}
      panelTitle="Memory"
      panelInline
    >
      <div className="slim-scroll flex-1 space-y-4 overflow-y-auto p-2.5">
        {found.length === 0 && <Empty title="No memories here" note="Try another person, or clear the search." />}
        {MEMORY_KINDS.map((kind) => {
          const rows = found.filter((memory) => memory.kind === kind.id);
          if (rows.length === 0) return null;
          return (
            <section key={kind.id}>
              <GroupBar mark={<kind.icon className="size-3.5 text-muted" strokeWidth={1.75} />} count={rows.length}>
                {kind.label}
              </GroupBar>
              <ul className="pt-1">
                {rows.map((memory) => {
                  const active = requested?.id === memory.id;
                  return (
                    <li key={memory.id}>
                      <button type="button" aria-pressed={active} onClick={() => open(active ? null : memory.id)} className={rowClass(active)}>
                        <Avatar person={memory.wifeId} size={18} />
                        <span className="truncate max-sm:flex-1 sm:shrink-0">{memory.title}</span>
                        <span className="min-w-0 flex-1 truncate text-faint max-sm:hidden">{memory.detail}</span>
                        {memory.pinned && <Pin className="size-3 shrink-0 text-faint" aria-label="Pinned" />}
                        <span className="meta w-[46px] shrink-0 text-right text-faint">{format(new Date(memory.learnedAt), "MMM d")}</span>
                      </button>
                      {active && (
                        <div className="mb-2 mt-1 rounded-md border border-line xl:hidden">
                          <MemoryDetails memory={memory} onClose={() => open(null)} />
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
      <Dialog open={adding} onOpenChange={setAdding}>
        <DialogContent className="max-w-[420px] gap-3 p-5 text-[13px]" aria-describedby={undefined}>
          <DialogTitle className="text-[18px]">Add a memory</DialogTitle>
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
    <div>
      <div className="flex h-11 items-center gap-2 border-b border-line pl-4 pr-2.5">
        <Avatar person={memory.wifeId} size={18} />
        <span className="text-muted">{person.fullName}</span>
        <button type="button" aria-label="Close" onClick={onClose} className={`${iconButton} ml-auto`}>
          <X className="size-4" strokeWidth={1.75} />
        </button>
      </div>
      <div className="p-4">
      <h2 className="text-[20px] leading-tight tracking-[-0.03em]">{memory.title}</h2>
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
          ["Type", MEMORY_KINDS.find((kind) => kind.id === memory.kind)!.label],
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
      <div className="mt-5 flex gap-1.5">
        <Button size="xs" variant="outline" onClick={() => updateMemory(memory.id, { pinned: !memory.pinned })}>
          {memory.pinned ? "Unpin" : "Pin"}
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
          Forget
        </Button>
      </div>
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
            {MEMORY_KINDS.map((kind) => (
              <option key={kind.id} value={kind.id}>
                {kind.label}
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
