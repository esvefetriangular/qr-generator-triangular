import { SECTION_TEXTS, STEP_TARGET_IDS } from "@/constants";
import { FieldRow, SectionCard } from "@/components/ui";
import type { UpdateSetting } from "@/hooks";
import type { QrSettings } from "@/types/qr";
import { BackgroundField } from "./BackgroundField";
import { CaptionField } from "./CaptionField";
import { MarginField } from "./MarginField";
import { ModuleStylePicker } from "./ModuleStylePicker";

interface StyleSectionProps {
  settings: QrSettings;
  updateSetting: UpdateSetting;
}

/** Paso 3 — forma, fondo, margen y texto. */
export function StyleSection({ settings, updateSetting }: StyleSectionProps) {
  return (
    <SectionCard id={STEP_TARGET_IDS[2]} step={3} title={SECTION_TEXTS.style}>
      <ModuleStylePicker
        value={settings.moduleStyle}
        onChange={(value) => updateSetting("moduleStyle", value)}
      />
      <BackgroundField
        value={settings.background}
        onChange={(value) => updateSetting("background", value)}
      />
      <FieldRow>
        <MarginField value={settings.margin} onChange={(value) => updateSetting("margin", value)} />
        <CaptionField
          show={settings.showCaption}
          text={settings.caption}
          onShowChange={(value) => updateSetting("showCaption", value)}
          onTextChange={(value) => updateSetting("caption", value)}
        />
      </FieldRow>
    </SectionCard>
  );
}
