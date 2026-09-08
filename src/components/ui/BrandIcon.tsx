import { BRAND_ICONS } from "@/data/brand-icons";

type Props = {
  id?: string | null;
  label: string;
  size?: number;
  className?: string;
  /** Paint with a specific colour instead of inheriting currentColor. */
  color?: string;
};

/** The brand mark where we have one, and a neutral glyph where we don't, so
 *  the grid never shows a hole. */
export function BrandIcon({ id, label, size = 16, className, color }: Props) {
  const icon = id ? BRAND_ICONS[id] : undefined;

  if (!icon) {
    return (
      <svg
        role="img" aria-label={label} viewBox="0 0 24 24"
        width={size} height={size} className={className}
        style={color ? { color } : undefined}
        fill="none" stroke="currentColor" strokeWidth="1.4"
      >
        <rect x="4.2" y="4.2" width="15.6" height="15.6" />
        <path d="M4.2 12h15.6M12 4.2v15.6" />
      </svg>
    );
  }

  return (
    <svg
      role="img" aria-label={icon.title} viewBox="0 0 24 24"
      width={size} height={size} className={className} fill="currentColor"
      style={color ? { color } : undefined}
    >
      <path d={icon.path} />
    </svg>
  );
}
