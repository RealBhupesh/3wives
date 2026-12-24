"use client";

import { useState, type ReactNode } from "react";
import { ArrowUp } from "lucide-react";
import type { WifeId } from "@/lib/types";
import { cn } from "@/lib/utils";
import { AgentMark, Avatar } from "./ui";

/*
 * The pieces of a conversation. The dashboard feeds them live state and the
 * website feeds them fixed examples, so the two can't drift apart.
 */

function Turn({ mark, name, time, children }: { mark: ReactNode; name: string; time?: string; children: ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="mt-px">{mark}</span>
      <div className="min-w-0 flex-1">
        <p className="flex items-baseline gap-2">
          <span className="font-medium">{name}</span>
          {time && <span className="meta text-[11px] text-faint">{time}</span>}
        </p>
        <div className="mt-0.5 space-y-1.5">{children}</div>
      </div>
    </div>
  );
}

const says = "max-w-[64ch] [overflow-wrap:anywhere]";

export function HerMessages({ person, name, time, texts }: { person: WifeId; name: string; time?: string; texts: string[] }) {
  return (
    <Turn mark={<Avatar person={person} size={24} />} name={name} time={time}>
      {texts.map((text, index) => (
        <p key={index} className={says}>
          {text}
        </p>
      ))}
    </Turn>
  );
}

export function YourMessages({ name = "Daniel", time, texts }: { name?: string; time?: string; texts: string[] }) {
  return (
    <Turn mark={<Avatar person="you" size={24} />} name={name} time={time}>
      {texts.map((text, index) => (
        <p key={index} className={says}>
          {text}
        </p>
      ))}
    </Turn>
  );
}

export function AgentTurn({ time, children }: { time?: string; children: ReactNode }) {
  return (
    <Turn mark={<AgentMark size={24} />} name="3Wives" time={time}>
      {children}
    </Turn>
  );
}

export function Composer({
  placeholder,
  onSubmit,
  leading,
  trailing,
  disabled,
  label,
}: {
  placeholder: string;
  label: string;
  onSubmit?: (text: string) => void;
  leading?: ReactNode;
  trailing?: ReactNode;
  disabled?: boolean;
}) {
  const [text, setText] = useState("");
  const ready = text.trim().length > 0 && !disabled;
  const submit = () => {
    if (!ready) return;
    onSubmit?.(text.trim());
    setText("");
  };
  return (
    <div className="rounded-md border border-[#a8a19c] bg-surface transition-colors focus-within:border-ink">
      <textarea
        aria-label={label}
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
            event.preventDefault();
            submit();
          }
        }}
        placeholder={placeholder}
        rows={2}
        className="block w-full resize-none bg-transparent px-3 pt-2.5 outline-none placeholder:text-faint focus-visible:outline-none max-md:text-[16px]"
      />
      <div className="flex items-center gap-2 px-2 pb-2">
        <div className="flex min-w-0 flex-1 items-center gap-1">{leading}</div>
        {trailing}
        <button
          type="button"
          aria-label="Send to 3Wives"
          onClick={submit}
          disabled={!ready}
          className={cn("flex size-7 shrink-0 items-center justify-center rounded-sm transition-colors", ready ? "bg-ink text-white hover:bg-[#3a3633]" : "bg-stone-2 text-faint")}
        >
          <ArrowUp className="size-4" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
}

/** A small control in the composer's bottom row. */
export const composerControl = (on = false) =>
  cn("flex h-7 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-sm px-2 transition-colors", on ? "bg-accent-tint text-accent-ink" : "text-muted hover:bg-stone hover:text-ink");
