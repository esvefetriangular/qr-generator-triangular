import { ICON_VIEWBOX, ICONS, type IconName } from "@/constants";
import { cn } from "@/utils";

interface IconProps {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

/** `.icon` — íconos de trazo inline (heredan `currentColor`). */
export function Icon({ name, size = 18, strokeWidth = 2, className }: IconProps) {
  const def: {
    paths?: string[];
    circles?: Array<{ cx: number; cy: number; r: number }>;
    rects?: Array<{ x: number; y: number; width: number; height: number; rx: number }>;
    filled?: boolean;
  } = ICONS[name];
  const paint = def.filled
    ? { fill: "currentColor" }
    : {
        fill: "none",
        stroke: "currentColor",
        strokeWidth,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
      };

  return (
    <svg
      className={cn("icon", className)}
      width={size}
      height={size}
      viewBox={ICON_VIEWBOX}
      aria-hidden="true"
      focusable="false"
      {...paint}
    >
      {def.rects?.map((rect, index) => <rect key={`r${index}`} {...rect} />)}
      {def.circles?.map((circle, index) => <circle key={`c${index}`} {...circle} />)}
      {def.paths?.map((d, index) => <path key={`p${index}`} d={d} />)}
    </svg>
  );
}
