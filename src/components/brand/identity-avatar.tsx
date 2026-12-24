import { cn, initials } from "@/lib/utils";
import type { Wife } from "@/lib/types";

interface IdentityAvatarProps {
  wife: Pick<Wife, "id" | "name" | "palette">;
  size?: number;
  className?: string;
  ring?: boolean;
}

/** Flat monogram tinted with the relationship's identity colour. */
export function IdentityAvatar({ wife, size = 40, className, ring = true }: IdentityAvatarProps) {
  const color = wife.palette.from;
  return (
    <span
      className={cn(
        "inline-flex shrink-0 select-none items-center justify-center rounded-full font-semibold leading-none",
        className,
      )}
      style={{
        width: size,
        height: size,
        fontSize: Math.max(11, Math.round(size * 0.38)),
        background: `color-mix(in srgb, ${color} 14%, white)`,
        color: `color-mix(in srgb, ${color} 68%, black)`,
        boxShadow: ring ? `inset 0 0 0 1px color-mix(in srgb, ${color} 30%, white)` : undefined,
      }}
      aria-hidden="true"
    >
      {initials(wife.name)}
    </span>
  );
}
