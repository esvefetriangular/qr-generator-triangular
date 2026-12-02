import type { ContentType, QrSettings } from "./qr";

export interface HistoryEntry {
  id: string;
  name: string;
  type: ContentType;
  summary: string;
  /** Miniatura PNG en data URL. */
  thumbnail: string;
  settings: QrSettings;
  /** Logo subido por el usuario (data URL), si lo había. */
  customLogo: { name: string; src: string } | null;
  createdAt: string;
}
