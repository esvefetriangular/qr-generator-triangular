const HEX_CHANNEL_OFFSETS = [1, 3, 5] as const;
const HEX_RADIX = 16;
const CHANNEL_MAX = 255;
const LUMINANCE_WEIGHTS = [0.2126, 0.7152, 0.0722] as const;
const CONTRAST_OFFSET = 0.05;

function linearizeChannel(channel: number): number {
  return channel <= 0.03928 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4);
}

/** Luminancia relativa WCAG de un color `#rrggbb`. */
export function relativeLuminance(hex: string): number {
  return HEX_CHANNEL_OFFSETS.reduce((sum, offset, index) => {
    const channel = parseInt(hex.slice(offset, offset + 2), HEX_RADIX) / CHANNEL_MAX;
    return sum + linearizeChannel(channel) * LUMINANCE_WEIGHTS[index];
  }, 0);
}

/** Relación de contraste WCAG entre dos colores. */
export function contrastRatio(first: string, second: string): number {
  const a = relativeLuminance(first);
  const b = relativeLuminance(second);
  return (Math.max(a, b) + CONTRAST_OFFSET) / (Math.min(a, b) + CONTRAST_OFFSET);
}

export function formatHex(hex: string): string {
  return hex.toUpperCase();
}
