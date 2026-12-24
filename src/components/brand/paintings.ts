import type { StaticImageData } from "next/image";
import dawn from "@/assets/paintings/dawn.jpg";
import dusk from "@/assets/paintings/dusk.jpg";
import isabella from "@/assets/paintings/isabella.jpg";
import olivia from "@/assets/paintings/olivia.jpg";
import sophia from "@/assets/paintings/sophia.jpg";
import type { WifeId } from "@/lib/types";

/** Every person has a painting that stands in for a portrait. Dawn and dusk belong to nobody. */
export const PAINTINGS: Record<WifeId | "dawn" | "dusk", StaticImageData> = { sophia, olivia, isabella, dawn, dusk };
