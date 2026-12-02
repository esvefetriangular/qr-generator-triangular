import { BRAND_ASSETS } from "./brand";
import type { LogoPreset } from "@/types/logo";

/** Logos de las marcas del grupo. Las que no tienen `src` usan monograma. */
export const LOGO_PRESETS: ReadonlyArray<LogoPreset> = [
  { id: "ia", name: "Ingeniería Apropiada", src: BRAND_ASSETS.ingenieriaApropiada },
  { id: "grupo-ia", name: "Grupo IA", src: BRAND_ASSETS.grupoIa },
  { id: "triangular", name: "Triangular", src: BRAND_ASSETS.symbol },
  { id: "eurekia", name: "Eurekia", src: BRAND_ASSETS.eurekia },
  { id: "sapians", name: "Sapians", src: BRAND_ASSETS.sapians },
  { id: "dominus", name: "Dominus", src: BRAND_ASSETS.dominus },
  { id: "dpos", name: "Dominus POS", src: BRAND_ASSETS.dominusPos },
  { id: "dweb", name: "Dominus WEB", src: BRAND_ASSETS.dominusWeb },
];

export const DEFAULT_LOGO_ID = "triangular";

/** Identificador del logo que sube el usuario. */
export const CUSTOM_LOGO_ID = "custom";
