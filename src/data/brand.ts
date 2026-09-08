import { BRAND_ICONS } from "./brand-icons";

/** The display name for a stack id, falling back to the id itself. */
export function brandName(id: string | null | undefined, fallback: string) {
  return (id && BRAND_ICONS[id]?.title) || fallback;
}

/** The brand's own colour, for the stack grid's hover state. */
export function brandHex(id: string | null | undefined) {
  return (id && BRAND_ICONS[id]?.hex) || "";
}
