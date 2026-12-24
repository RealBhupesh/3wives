import * as React from "react";
import { cn } from "@/lib/utils";

const base =
  "flex h-8 w-full rounded-[7px] border border-line-strong bg-white px-2.5 py-1 text-[13px] text-ink shadow-none transition-colors placeholder:text-faint focus-visible:border-line-strong focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent/40 disabled:cursor-not-allowed disabled:opacity-50";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input type={type} className={cn(base, className)} ref={ref} {...props} />
  ),
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea className={cn(base, "h-auto min-h-[92px] resize-none py-2.5 leading-relaxed", className)} ref={ref} {...props} />
  ),
);
Textarea.displayName = "Textarea";

export const Label = React.forwardRef<HTMLLabelElement, React.LabelHTMLAttributes<HTMLLabelElement>>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn("text-[12px] font-medium text-muted", className)}
      {...props}
    />
  ),
);
Label.displayName = "Label";

const CHEVRON = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" fill="none" stroke="#6c6f78" stroke-width="1.3"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg>')}")`;

export const NativeSelect = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, style, ...props }, ref) => (
    <select
      ref={ref}
      style={{ backgroundImage: CHEVRON, ...style }}
      className={cn(base, "appearance-none bg-[length:12px] bg-[position:right_9px_center] bg-no-repeat pr-7", className)}
      {...props}
    >
      {children}
    </select>
  ),
);
NativeSelect.displayName = "NativeSelect";
