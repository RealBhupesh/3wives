"use client";

import { useState } from "react";
import { PenLine, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Leak } from "@/lib/inference";

function Marked({ text, term }: { text: string; term?: string }) {
  const at = term ? text.toLowerCase().indexOf(term.toLowerCase()) : -1;
  if (!term || at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <mark className="bg-accent/20 text-accent-ink">{text.slice(at, at + term.length)}</mark>
      {text.slice(at + term.length)}
    </>
  );
}

export function DraftCard({
  name,
  text,
  version,
  leak,
  onApprove,
  onRewrite,
  onEdit,
  onAllow,
}: {
  name: string;
  text: string;
  /** Which of the written alternatives this is, such as "1 of 2". */
  version?: string;
  leak?: Leak | null;
  onApprove: () => void;
  onRewrite: () => void;
  onEdit?: (text: string) => void;
  onAllow?: () => void;
}) {
  const [editing, setEditing] = useState<string | null>(null);

  return (
    <div className="mt-2 max-w-[560px] rounded-md border border-line bg-shell">
      <div className="flex items-center gap-2 px-3.5 pt-3 text-faint">
        {leak ? <ShieldAlert className="size-3.5 text-accent-ink" strokeWidth={1.75} /> : <PenLine className="size-3.5" strokeWidth={1.75} />}
        <span className={leak ? "text-accent-ink" : undefined}>{leak ? "Held" : `Draft for ${name}`}</span>
        {version && !leak && <span className="meta ml-auto text-[11px]">{version}</span>}
      </div>

      {editing === null ? (
        <p className="px-3.5 pt-2 text-[15px] leading-[1.5] [overflow-wrap:anywhere]">
          <Marked text={text} term={leak?.term} />
        </p>
      ) : (
        <textarea
          autoFocus
          aria-label={`Edit the reply to ${name}`}
          value={editing}
          onChange={(event) => setEditing(event.target.value)}
          rows={3}
          className="mx-2 mt-1.5 block w-[calc(100%-16px)] resize-none rounded-sm border border-line-strong bg-surface px-1.5 py-1 text-[15px] leading-[1.5] outline-none focus:border-ink focus-visible:outline-none max-md:text-[16px]"
        />
      )}

      {leak && editing === null && (
        <p className="px-3.5 pt-2 text-muted">
          {name} doesn&apos;t know about {leak.term}. That comes from {leak.owner}&apos;s side.
        </p>
      )}

      <div className="flex flex-wrap items-center gap-1.5 p-3">
        {editing !== null ? (
          <>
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
          </>
        ) : leak ? (
          <>
            <Button size="xs" onClick={onRewrite}>
              Rewrite without it
            </Button>
            {onAllow && (
              <Button size="xs" variant="outline" onClick={onAllow}>
                Keep it anyway
              </Button>
            )}
          </>
        ) : (
          <>
            <Button size="xs" onClick={onApprove}>
              Approve
            </Button>
            <Button size="xs" variant="outline" onClick={onRewrite}>
              Rewrite
            </Button>
          </>
        )}
        {onEdit && editing === null && (
          <Button size="xs" variant="ghost" onClick={() => setEditing(text)}>
            Edit
          </Button>
        )}
      </div>
    </div>
  );
}
