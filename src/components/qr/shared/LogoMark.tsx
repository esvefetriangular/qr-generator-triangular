/* eslint-disable @next/next/no-img-element -- logos locales y data URLs */
import { cn } from "@/utils";

interface LogoMarkProps {
  src?: string;
  monogram?: string;
  /** `.logo-mark.small` para miniaturas. */
  small?: boolean;
}

/** `.logo-mark` — imagen del logo o, si no hay, su monograma. */
export function LogoMark({ src, monogram, small = false }: LogoMarkProps) {
  if (src) return <img className={cn("logo-mark", small && "small")} src={src} alt="" />;
  return <span className={cn("logo-mark", "monogram", small && "small")}>{monogram}</span>;
}
