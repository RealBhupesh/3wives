import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center whitespace-nowrap border transition-colors duration-150 disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border-ink bg-ink text-white hover:border-[#3a3633] hover:bg-[#3a3633]",
        outline: "border-line-strong bg-surface text-ink hover:border-faint",
        ghost: "border-transparent text-muted hover:bg-ink/[0.05] hover:text-ink",
        inverse: "border-white bg-white text-ink hover:border-stone-2 hover:bg-stone-2",
        outlineInverse: "border-white/30 text-white hover:border-white/70",
        destructive: "border-red bg-red text-white hover:bg-red/90",
      },
      size: {
        /** Inside the app. */
        xs: "h-7 gap-1.5 rounded-sm px-2.5 text-[13px] font-medium [&_svg]:size-3.5",
        /** On the website. */
        sm: "caps h-[26px] gap-1.5 rounded-sm px-3 [&_svg]:size-3.5",
        default: "caps h-8 gap-2 rounded-sm px-3.5 text-[14px] [&_svg]:size-4",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size }), className)} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
