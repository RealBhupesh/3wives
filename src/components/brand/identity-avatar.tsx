import Image from "next/image";
import { PAINTINGS } from "@/components/brand/paintings";
import type { Wife } from "@/lib/types";
import { cn } from "@/lib/utils";

interface IdentityAvatarProps {
  wife: Pick<Wife, "id" | "name" | "palette">;
  size?: number;
  className?: string;
  ring?: boolean;
}

/** The relationship's painting, cropped to a circle. */
export function IdentityAvatar({ wife, size = 40, className, ring = true }: IdentityAvatarProps) {
  return (
    <Image
      src={PAINTINGS[wife.id]}
      alt=""
      sizes="64px"
      className={cn("shrink-0 rounded-full object-cover", ring && "ring-1 ring-inset ring-ink/10", className)}
      style={{ width: size, height: size }}
    />
  );
}
