import { INPUT_IDS, LOGO_SIZE_RANGE, LOGO_TEXTS, SECTION_TEXTS, STEP_TARGET_IDS, UNITS } from "@/constants";
import { Field, SectionCard, Slider, Switch } from "@/components/ui";
import type { UpdateSetting } from "@/hooks";
import type { LogoAsset } from "@/types/logo";
import type { QrSettings } from "@/types/qr";
import { cn } from "@/utils";
import { LogoPresetGrid } from "./LogoPresetGrid";

interface LogoSectionProps {
  settings: QrSettings;
  updateSetting: UpdateSetting;
  custom: LogoAsset | null;
  error: string | null;
  onFile: (file: File | undefined) => void;
}

/** Paso 2 — logo de la marca en el centro del código. */
export function LogoSection({ settings, updateSetting, custom, error, onFile }: LogoSectionProps) {
  return (
    <SectionCard
      id={STEP_TARGET_IDS[1]}
      step={2}
      title={SECTION_TEXTS.logo}
      action={
        <Switch
          label={LOGO_TEXTS.showLogo}
          checked={settings.showLogo}
          onCheckedChange={(checked) => updateSetting("showLogo", checked)}
        />
      }
    >
      <LogoPresetGrid
        value={settings.logoId}
        custom={custom}
        onValueChange={(id) => {
          updateSetting("logoId", id);
          updateSetting("showLogo", true);
        }}
        onFile={onFile}
      />
      <p className={cn("section-card__note", error && "error")} role={error ? "alert" : undefined}>
        {error ?? LOGO_TEXTS.uploadHint}
      </p>

      <div className="section-card__group">
        <Field
          label={LOGO_TEXTS.sizeLabel}
          htmlFor={INPUT_IDS.logoSize}
          value={`${settings.logoSize}${UNITS.percent}`}
          hint={LOGO_TEXTS.sizeHint}
          hintId={INPUT_IDS.logoSizeHint}
        >
          <Slider
            id={INPUT_IDS.logoSize}
            label={LOGO_TEXTS.sizeLabel}
            describedBy={INPUT_IDS.logoSizeHint}
            value={settings.logoSize}
            min={LOGO_SIZE_RANGE.min}
            max={LOGO_SIZE_RANGE.max}
            step={LOGO_SIZE_RANGE.step}
            onValueChange={(value) => updateSetting("logoSize", value)}
          />
        </Field>
        <Switch
          row
          label={LOGO_TEXTS.background}
          checked={settings.logoBackground}
          onCheckedChange={(checked) => updateSetting("logoBackground", checked)}
        />
      </div>
    </SectionCard>
  );
}
