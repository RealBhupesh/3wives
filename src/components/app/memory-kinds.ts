import { CalendarHeart, EyeOff, Gift, MapPin, ThumbsUp, type LucideIcon } from "lucide-react";
import type { MemoryKind } from "@/lib/types";

/** In the order they matter when you're about to say something. */
export const MEMORY_KINDS: { id: MemoryKind; label: string; icon: LucideIcon }[] = [
  { id: "sensitive", label: "Handle with care", icon: EyeOff },
  { id: "milestone", label: "Dates", icon: CalendarHeart },
  { id: "preference", label: "Preferences", icon: ThumbsUp },
  { id: "logistics", label: "Practical", icon: MapPin },
  { id: "gift", label: "Gift hints", icon: Gift },
];
