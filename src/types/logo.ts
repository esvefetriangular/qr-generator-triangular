export interface LogoPreset {
  id: string;
  name: string;
  /** Ruta pública del logo; si no hay, se dibuja el monograma. */
  src?: string;
  monogram?: string;
}

export interface LogoAsset {
  id: string;
  name: string;
  image: HTMLImageElement;
  /** Data URL, para incrustarlo en el SVG exportado. */
  src: string;
  monogram?: string;
  /** Logo de un solo color: se pinta del color del código (negro o blanco según el fondo). */
  monochrome?: boolean;
}
