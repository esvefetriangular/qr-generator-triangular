import { CUSTOM_LOGO_ID, LOGO_PRESETS, LOGO_TEXTS } from "@/constants";
import { Tile, TileGroup } from "@/components/ui";
import type { LogoAsset } from "@/types/logo";
import { LogoMark } from "../shared/LogoMark";
import { LogoUploadTile } from "./LogoUploadTile";

interface LogoPresetGridProps {
  value: string;
  custom: LogoAsset | null;
  onValueChange: (id: string) => void;
  onFile: (file: File | undefined) => void;
}

/** Rejilla de logos de la marca + el subido por el usuario + "Subir otro". */
export function LogoPresetGrid({ value, custom, onValueChange, onFile }: LogoPresetGridProps) {
  return (
    <TileGroup label={LOGO_TEXTS.presetsAria} value={value} onValueChange={onValueChange} layout="presets">
      {LOGO_PRESETS.map((preset) => (
        <Tile key={preset.id} value={preset.id} layout="stacked">
          <span className="tile__media">
            <LogoMark src={preset.src} monogram={preset.monogram} />
          </span>
          <span className="tile__label">{preset.name}</span>
        </Tile>
      ))}
      {custom && (
        <Tile value={CUSTOM_LOGO_ID} layout="stacked">
          <span className="tile__media">
            <LogoMark src={custom.src} />
          </span>
          <span className="tile__label">{custom.name || LOGO_TEXTS.customFallbackName}</span>
        </Tile>
      )}
      <LogoUploadTile onFile={onFile} />
    </TileGroup>
  );
}
