import { CONTENT_TEXTS, CONTENT_TYPE_OPTIONS, CONTENT_TYPES, SECTION_TEXTS } from "@/constants";
import { Callout, SectionCard, Tabs, TabsPanel } from "@/components/ui";
import type { UpdateContent } from "@/hooks";
import type { QrContent } from "@/types/qr";
import { LinkFields } from "./LinkFields";
import { TextFields } from "./TextFields";
import { WhatsappFields } from "./WhatsappFields";
import { WifiFields } from "./WifiFields";

interface ContentSectionProps {
  content: QrContent;
  updateContent: UpdateContent;
}

/** Paso 1 — qué abre el código al escanearlo. */
export function ContentSection({ content, updateContent }: ContentSectionProps) {
  const active =
    CONTENT_TYPE_OPTIONS.find((option) => option.value === content.type) ?? CONTENT_TYPE_OPTIONS[0];

  return (
    <SectionCard step={1} title={SECTION_TEXTS.content}>
      <Tabs
        label={CONTENT_TEXTS.tabsAria}
        value={content.type}
        items={CONTENT_TYPE_OPTIONS}
        onValueChange={(value) => updateContent("type", value)}
      >
        <Callout title={active.what} body={active.use} />
        <TabsPanel value={CONTENT_TYPES.link}>
          <LinkFields content={content} updateContent={updateContent} />
        </TabsPanel>
        <TabsPanel value={CONTENT_TYPES.whatsapp}>
          <WhatsappFields content={content} updateContent={updateContent} />
        </TabsPanel>
        <TabsPanel value={CONTENT_TYPES.wifi}>
          <WifiFields content={content} updateContent={updateContent} />
        </TabsPanel>
        <TabsPanel value={CONTENT_TYPES.text}>
          <TextFields content={content} updateContent={updateContent} />
        </TabsPanel>
      </Tabs>
    </SectionCard>
  );
}
