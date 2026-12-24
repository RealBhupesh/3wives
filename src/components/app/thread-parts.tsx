"use client";

import { useId, useState, type ReactNode } from "react";
import { ArrowUp, ChevronRight } from "lucide-react";
import type { WifeId } from "@/lib/types";
import { cn } from "@/lib/utils";
import { AgentMark, Avatar } from "./ui";

/*
 * The pieces of a conversation. The dashboard feeds them live state and the
 * website feeds them fixed examples, so the two can't drift apart.
 */

export function HerMessages({ person, name, time, texts }: { person: WifeId; name: string; time: string; texts: string[] }) {
  return (
    <div className="flex gap-2.5">
      <Avatar person={person} size={26} />
      <div className="min-w-0 max-w-[85%]">
        <p className="flex h-[18px] items-baseline gap-1.5">
          <span className="font-semibold">{name}</span>
          <span className="text-[12px] text-faint">{time}</span>
        </p>
        <div className="mt-1 flex flex-col items-start gap-1">
          {texts.map((text, index) => (
            <p key={index} className="rounded-[14px] bg-[#f1f1f2] px-3 py-[7px] leading-[1.45] [overflow-wrap:anywhere]">
              {text}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export function YourMessages({ texts }: { texts: string[] }) {
  return (
    <div className="flex flex-col items-end gap-1 pl-12">
      {texts.map((text, index) => (
        <p key={index} className="rounded-[14px] bg-[#1f1f1f] px-3 py-[7px] leading-[1.45] text-white [overflow-wrap:anywhere]">
          {text}
        </p>
      ))}
    </div>
  );
}

/** Collapsed record of what the assistant did, in the order it did it. */
export function WorkLog({ label, steps, defaultOpen = false }: { label: string; steps: ReactNode[]; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className="text-faint">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
        className="-ml-0.5 flex items-center gap-1 rounded text-[12.5px] transition-colors hover:text-ink"
      >
        <ChevronRight className={cn("size-3.5 transition-transform", open && "rotate-90")} />
        {label}
      </button>
      {open && (
        <ol id={id} className="ml-[5px] mt-1.5 space-y-1.5 border-l border-line-strong pl-3.5 text-[12.5px]">
          {steps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      )}
    </div>
  );
}

export function AgentTurn({ time, children }: { time: string; children: ReactNode }) {
  return (
    <div className="flex gap-2.5">
      <AgentMark size={26} />
      <div className="min-w-0 flex-1">
        <p className="flex h-[18px] items-baseline gap-1.5">
          <span className="font-semibold">3Wives</span>
          <span className="text-[12px] text-faint">{time}</span>
        </p>
        <div className="mt-1 space-y-2.5">{children}</div>
      </div>
    </div>
  );
}

export function Composer({
  placeholder,
  onSubmit,
  leading,
  disabled,
  large,
  label,
}: {
  placeholder: string;
  label: string;
  onSubmit?: (text: string) => void;
  leading?: ReactNode;
  disabled?: boolean;
  large?: boolean;
}) {
  const [text, setText] = useState("");
  const ready = text.trim().length > 0 && !disabled;
  const submit = () => {
    if (!ready) return;
    onSubmit?.(text.trim());
    setText("");
  };
  return (
    <div className="shadow-card rounded-[14px] border border-line-strong bg-white transition-colors focus-within:border-ink/30">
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
        rows={large ? 3 : 2}
        className={cn(
          "block w-full resize-none bg-transparent px-3.5 pt-3 leading-[1.45] outline-none placeholder:text-faint focus-visible:outline-none max-md:text-[16px]",
          large && "text-[14px]",
        )}
      />
      <div className="flex items-center justify-between gap-2 px-2 pb-2">
        <div className="flex min-w-0 items-center gap-1 text-[12.5px] text-faint">{leading}</div>
        <button
          type="button"
          aria-label="Send to 3Wives"
          onClick={submit}
          disabled={!ready}
          className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#1f1f1f] text-white transition-colors hover:bg-ink/80 disabled:bg-ink/25"
        >
          <ArrowUp className="size-4" />
        </button>
      </div>
    </div>
  );
}
