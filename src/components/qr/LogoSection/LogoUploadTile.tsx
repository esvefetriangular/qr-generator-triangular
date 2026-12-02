import { ACCEPTED_IMAGE_TYPES, INPUT_IDS, LOGO_TEXTS } from "@/constants";
import { Icon } from "@/components/ui";
import { useDropZone } from "@/hooks";
import { cn } from "@/utils";

/** `.upload-tile` — clic o arrastrar para subir un logo propio. */
export function LogoUploadTile({ onFile }: { onFile: (file: File | undefined) => void }) {
  const { isDragging, dropHandlers } = useDropZone(onFile);

  return (
    <>
      <label
        htmlFor={INPUT_IDS.logoFile}
        className={cn("upload-tile", isDragging && "dragging")}
        {...dropHandlers}
      >
        <Icon name="upload" size={22} />
        {LOGO_TEXTS.upload}
      </label>
      <input
        id={INPUT_IDS.logoFile}
        className="visually-hidden"
        type="file"
        accept={ACCEPTED_IMAGE_TYPES}
        onChange={(event) => {
          onFile(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
    </>
  );
}
