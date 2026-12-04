import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SHARE_IMAGE, SHARE_IMAGE_TEXTS } from "@/constants";

// Metadatos de la imagen que se ve al compartir el enlace.
export const alt = SHARE_IMAGE_TEXTS.alt;
export const size = SHARE_IMAGE.size;
export const contentType = SHARE_IMAGE.contentType;

// El logo no cambia: se lee una vez y la imagen se genera en el build.
const logoSrc = `data:${SHARE_IMAGE.logoMime};base64,${(
  await readFile(join(process.cwd(), SHARE_IMAGE.logoFile))
).toString("base64")}`;

const titleFont = await readFile(join(process.cwd(), SHARE_IMAGE.titleFontFile));

/** Imagen Open Graph: logo de Triangular + "Generador de QR". */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: SHARE_IMAGE.background,
          position: "relative",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse solo admite <img> */}
        <img src={logoSrc} width={SHARE_IMAGE.logoWidth} height={SHARE_IMAGE.logoHeight} alt="" />
        <div
          style={{
            marginTop: 44,
            fontFamily: SHARE_IMAGE.titleFontName,
            fontSize: 80,
            fontWeight: SHARE_IMAGE.titleFontWeight,
            color: SHARE_IMAGE.ink,
          }}
        >
          {SHARE_IMAGE_TEXTS.title}
        </div>
        <div style={{ marginTop: 16, fontSize: 30, color: SHARE_IMAGE.muted }}>{SHARE_IMAGE_TEXTS.subtitle}</div>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: SHARE_IMAGE.stripeHeight,
            backgroundImage: SHARE_IMAGE.stripe,
          }}
        />
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: SHARE_IMAGE.titleFontName,
          data: titleFont,
          weight: SHARE_IMAGE.titleFontWeight,
          style: "normal",
        },
      ],
    },
  );
}
