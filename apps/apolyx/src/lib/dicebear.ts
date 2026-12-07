/** DiceBear HTTP avatars — seed any phrase for a stable face. */

export const DICEBEAR_VERSION = "11.x";

export const DICEBEAR_STYLES = [
  { value: "jonna", label: "Jonna" },
  { value: "jonna-kids", label: "Jonna Kids" },
  { value: "lorelei", label: "Lorelei" },
  { value: "adventurer", label: "Adventurer" },
  { value: "avataaars", label: "Avataaars" },
  { value: "bottts", label: "Bottts" },
  { value: "pixel-art", label: "Pixel Art" },
  { value: "notionists", label: "Notionists" },
  { value: "thumbs", label: "Thumbs" },
  { value: "shapes", label: "Shapes" },
] as const;

export type DicebearStyle = (typeof DICEBEAR_STYLES)[number]["value"];

export const DICEBEAR_BACKGROUNDS = [
  { value: "", label: "None" },
  { value: "b6e3f4", label: "Sky" },
  { value: "c0aede", label: "Lilac" },
  { value: "d1d4f9", label: "Periwinkle" },
  { value: "ffd5dc", label: "Blush" },
  { value: "ffdfbf", label: "Peach" },
  { value: "c1f0c1", label: "Mint" },
] as const;

export type DicebearOptions = {
  style?: DicebearStyle | string;
  seed?: string;
  /** Hex without `#` — DiceBear `backgroundColor` */
  backgroundColor?: string;
  size?: number;
  radius?: number;
};

export function dicebearUrl({
  style = "jonna",
  seed = "Felix",
  backgroundColor,
  size,
  radius = 50,
}: DicebearOptions = {}): string {
  const params = new URLSearchParams();
  params.set("seed", seed);
  if (backgroundColor) params.set("backgroundColor", backgroundColor);
  if (size != null) params.set("size", String(size));
  if (radius != null) params.set("radius", String(radius));
  return `https://api.dicebear.com/${DICEBEAR_VERSION}/${style}/svg?${params.toString()}`;
}

export function initialsFromSeed(seed: string): string {
  const parts = seed.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0] ?? ""}${parts[1]![0] ?? ""}`.toUpperCase();
}
