/** Geometría de los íconos de trazo (viewBox 0 0 24 24). */

interface IconDef {
  paths?: string[];
  circles?: Array<{ cx: number; cy: number; r: number }>;
  rects?: Array<{ x: number; y: number; width: number; height: number; rx: number }>;
  /** Relleno en lugar de trazo. */
  filled?: boolean;
}

export const ICONS = {
  link: { paths: ["M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"] },
  whatsapp: { paths: ["M4 20l1.5-4A8 8 0 1 1 9 19.5z"] },
  wifi: { paths: ["M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19h.01"] },
  text: { paths: ["M4 6h16M4 12h16M4 18h10"] },
  info: { circles: [{ cx: 12, cy: 12, r: 9 }], paths: ["M12 11v5M12 8h.01"] },
  history: { paths: ["M3 12a9 9 0 1 0 3-6.7L3 8", "M3 3v5h5M12 7v5l3 2"] },
  upload: { paths: ["M12 16V4m0 0L7 9m5-5l5 5M4 20h16"] },
  download: { paths: ["M12 3v12m0 0l-5-5m5 5l5-5M4 21h16"] },
  copy: { rects: [{ x: 9, y: 9, width: 11, height: 11, rx: 2 }], paths: ["M5 15V5a2 2 0 0 1 2-2h10"] },
  code: { paths: ["M8 7l-5 5 5 5M16 7l5 5-5 5"] },
  check: { paths: ["M5 12l5 5 9-10"] },
  warn: { paths: ["M12 4l9 16H3zM12 10v4M12 17h.01"] },
  chevronDown: { paths: ["M6 9l6 6 6-6"] },
  close: { paths: ["M6 6l12 12M18 6L6 18"] },
  search: { circles: [{ cx: 11, cy: 11, r: 7 }], paths: ["M20 20l-3.5-3.5"] },
  trash: { paths: ["M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"] },
  more: {
    filled: true,
    circles: [
      { cx: 12, cy: 5, r: 1.8 },
      { cx: 12, cy: 12, r: 1.8 },
      { cx: 12, cy: 19, r: 1.8 },
    ],
  },
} satisfies Record<string, IconDef>;

export type IconName = keyof typeof ICONS;

export const ICON_VIEWBOX = "0 0 24 24";
