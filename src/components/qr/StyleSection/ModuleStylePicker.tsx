import { MODULE_STYLE_OPTIONS, STYLE_TEXTS } from "@/constants";
import { Field, Tile, TileGroup } from "@/components/ui";
import type { ModuleStyle } from "@/types/qr";
import { ModuleStyleIcon } from "./ModuleStyleIcon";

interface ModuleStylePickerProps {
  value: ModuleStyle;
  onChange: (value: ModuleStyle) => void;
}

export function ModuleStylePicker({ value, onChange }: ModuleStylePickerProps) {
  return (
    <Field label={STYLE_TEXTS.modules}>
      <TileGroup
        label={STYLE_TEXTS.modulesAria}
        value={value}
        onValueChange={(next) => onChange(next as ModuleStyle)}
        layout="styles"
      >
        {MODULE_STYLE_OPTIONS.map((option) => (
          <Tile key={option.value} value={option.value} layout="inline">
            <ModuleStyleIcon size={option.preview.size} radius={option.preview.radius} />
            <span className="tile__label">{option.label}</span>
          </Tile>
        ))}
      </TileGroup>
    </Field>
  );
}
