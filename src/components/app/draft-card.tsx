"use client";

import { useState } from "react";
import { Check, Pencil, RotateCcw, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Leak } from "@/lib/inference";

function Marked({ text, term }: { text: string; term?: string }) {
  const at = term ? text.toLowerCase().indexOf(term.toLowerCase()) : -1;
  if (!term || at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <mark className="rounded-[3px] bg-[#fbe3e1] px-0.5 text-[#9f2226]">{text.slice(at, at + term.length)}</mark>
      {text.slice(at + term.length)}
    </>
  );
}

export function DraftCard({
  name,
  text,
  leak,
  onApprove,
  onRewrite,
  onEdit,
  onAllow,
}: {
  name: string;
  text: string;
  leak?: Leak | null;
  onApprove: () => void;
  onRewrite: () => void;
  onEdit?: (text: string) => void;
  onAllow?: () => void;
}) {
  const [editing, setEditing] = useState<string | null>(null);

  if (editing !== null) {
    return (
      <div className="shadow-card rounded-[10px] border border-line-strong bg-white p-3">
        <textarea
          autoFocus
          aria-label={`Edit the reply to ${name}`}
          value={editing}
          onChange={(event) => setEditing(event.target.value)}
          rows={3}
          className="block w-full resize-none bg-transparent text-[14px] leading-[1.5] outline-none focus-visible:outline-none max-md:text-[16px]"
        />
        <div className="mt-2 flex gap-1.5">
          <Button
            size="xs"
            disabled={!editing.trim()}
            onClick={() => {
              onEdit?.(editing.trim());
              setEditing(null);
            }}
          >
            Save
          </Button>
          <Button size="xs" variant="ghost" onClick={() => setEditing(null)}>
            Cancel
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="shadow-card overflow-hidden rounded-[10px] border border-line-strong bg-white">
      {leak && (
        <div className="flex gap-2 border-b border-line bg-[#fdf6f5] px-3.5 py-2.5 text-[12.5px]">
          <ShieldAlert className="mt-px size-4 shrink-0 text-red" />
          <p>
            <span className="font-medium">Held.</span> {name} doesn&apos;t know about {leak.term}. That comes from{" "}
            {leak.owner}&apos;s side.
          </p>
        </div>
      )}
      <p className="px-3.5 pb-1 pt-3 text-[14px] leading-[1.5] [overflow-wrap:anywhere]">
        <Marked text={text} term={leak?.term} />
      </p>
      <div className="flex flex-wrap items-center gap-1.5 px-3 pb-3 pt-2">
        {leak ? (
          <>
            <Button size="xs" onClick={onRewrite}>
              Rewrite without it
            </Button>
            {onAllow && (
              <Button size="xs" variant="ghost" onClick={onAllow}>
                Keep it anyway
              </Button>
            )}
          </>
        ) : (
          <>
            <Button size="xs" onClick={onApprove}>
              <Check />
              Approve
            </Button>
            <Button size="xs" variant="ghost" onClick={onRewrite}>
              <RotateCcw />
              Rewrite
            </Button>
          </>
        )}
        {onEdit && (
          <Button size="xs" variant="ghost" onClick={() => setEditing(text)}>
            <Pencil />
            Edit
          </Button>
        )}
      </div>
    </div>
  );
}
