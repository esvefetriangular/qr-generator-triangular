import { CONTENT_TEXTS, CONTENT_TYPE_OPTIONS, CONTENT_TYPES, SECTION_TEXTS, STEP_TARGET_IDS } from "@/constants";
import { Callout, SectionCard, Tabs, TabsPanel } from "@/components/ui";
import type { UpdateContent } from "@/hooks";
import type { FieldErrors, QrContent } from "@/types/qr";
import { LinkFields } from "./LinkFields";
import { TextFields } from "./TextFields";
import { WhatsappFields } from "./WhatsappFields";
import { WifiFields } from "./WifiFields";

interface ContentSectionProps {
  content: QrContent;
  updateContent: UpdateContent;
  errors: FieldErrors;
  onFieldBlur: () => void;
}

/** Paso 1 — qué abre el código al escanearlo. */
export function ContentSection({ content, updateContent, errors, onFieldBlur }: ContentSectionProps) {
  const fieldProps = { content, updateContent, errors, onFieldBlur };
  const active =
    CONTENT_TYPE_OPTIONS.find((option) => option.value === content.type) ?? CONTENT_TYPE_OPTIONS[0];

  return (
    <SectionCard id={STEP_TARGET_IDS[0]} step={1} title={SECTION_TEXTS.content}>
      <Tabs
        label={CONTENT_TEXTS.tabsAria}
        value={content.type}
        items={CONTENT_TYPE_OPTIONS}
        onValueChange={(value) => updateContent("type", value)}
      >
        <Callout title={active.what} body={active.use} />
        <TabsPanel value={CONTENT_TYPES.link}>
          <LinkFields {...fieldProps} />
        </TabsPanel>
        <TabsPanel value={CONTENT_TYPES.whatsapp}>
          <WhatsappFields {...fieldProps} />
        </TabsPanel>
        <TabsPanel value={CONTENT_TYPES.wifi}>
          <WifiFields {...fieldProps} />
        </TabsPanel>
        <TabsPanel value={CONTENT_TYPES.text}>
          <TextFields {...fieldProps} />
        </TabsPanel>
      </Tabs>
    </SectionCard>
  );
}
