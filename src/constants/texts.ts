/**
 * Todos los textos visibles de la interfaz.
 * Si necesitas cambiar una copia, este es el único lugar.
 */

export const METADATA_TEXTS = {
  title: "Generador de QR · Triangular",
  siteName: "Triangular",
  description:
    "Genera códigos QR estáticos con el logo de la marca, listos para descargar e imprimir.",
} as const;

/** Imagen para compartir el enlace (Open Graph). */
export const SHARE_IMAGE_TEXTS = {
  alt: "Triangular · Generador de QR",
  title: "Generador de QR",
  subtitle: "Códigos QR con el logo de la marca, listos para imprimir o compartir.",
} as const;

export const HEADER_TEXTS = {
  logoAlt: "Triangular",
  symbolAlt: "Triangular",
  title: "Generador de QR",
  history: "Recientes",
  historyAria: (count: number) => `Recientes, ${count} códigos guardados`,
} as const;

/** Encabezado de la página, bajo el header. */
export const INTRO_TEXTS = {
  title: "Crea códigos QR",
  text: "Esta herramienta genera códigos QR listos para imprimir o compartir. Sigue los pasos en orden.",
} as const;

/** Barra de pasos fija al hacer scroll. */
export const STEPS_TEXTS = {
  aria: "Pasos",
  items: [
    { label: "Contenido", hint: "Elige el tipo de destino y pega los datos." },
    { label: "Logo", hint: "Selecciona un logo de marca o sube uno propio (Opcional)." },
    { label: "Estilo", hint: "Personaliza la forma y el color de fondo." },
    { label: "Descarga", hint: "Verifica el resultado y descarga tu archivo." },
  ],
  errorMark: "!",
  errorHint: "Hay un error: revisa el contenido.",
  itemAria: (step: number, label: string, hasError: boolean) =>
    `Paso ${step}: ${label}${hasError ? ", tiene un error" : ""}`,
} as const;

export const FOOTER_TEXTS = {
  note: "© 2026 - Triangular",
} as const;

export const SECTION_TEXTS = {
  options: "Opciones",
  result: "Resultado",
  content: "Contenido",
  logo: "Logo",
  style: "Estilo",
} as const;

export const CONTENT_TEXTS = {
  tabsAria: "Tipo de contenido",
  tabs: {
    link: "Enlace",
    whatsapp: "WhatsApp",
    wifi: "Wi‑Fi",
    text: "Texto",
  },
  help: {
    link: {
      what: "Abre una página web al escanearlo.",
      use: "Ej.: el sitio de la empresa, un catálogo en PDF, un formulario de inscripción o una encuesta de satisfacción.",
    },
    whatsapp: {
      what: "Abre un chat de WhatsApp con el número que elijas, con un mensaje ya escrito.",
      use: "Ej.: en una tarjeta de presentación, un volante o el empaque de un producto, para que el cliente escriba sin guardar el número.",
    },
    wifi: {
      what: "Conecta el celular a la red sin tener que escribir la contraseña.",
      use: "Ej.: impreso en la recepción, la sala de reuniones o un evento para los invitados.",
    },
    text: {
      what: "Muestra un texto en la pantalla del celular; no necesita internet.",
      use: "Ej.: un código de inventario, el número de serie de un equipo o instrucciones cortas pegadas en una máquina.",
    },
  },
  linkLabel: "Enlace",
  linkHint: "Entre más corto el enlace, más grandes los módulos y más fácil de escanear.",
  linkFix: "Agregar https://",
  whatsappCountry: "Indicativo",
  whatsappNumber: "Número",
  whatsappMessage: "Mensaje inicial (opcional)",
  wifiSsid: "Nombre de la red",
  wifiPassword: "Contraseña",
  wifiSecurity: "Seguridad",
  wifiSecurityOptions: {
    wpa: "WPA/WPA2",
    wep: "WEP",
    none: "Sin contraseña",
  },
  textLabel: "Texto libre",
} as const;

export const LOGO_TEXTS = {
  showLogo: "Mostrar logo",
  presetsAria: "Logos de la marca",
  upload: "Subir otro",
  uploadHint: "También puedes arrastrar o pegar (Ctrl + V) una imagen PNG, SVG o JPG.",
  readError: "No se pudo leer esa imagen. Prueba con PNG o JPG.",
  customFallbackName: "Tu logo",
  sizeLabel: "Tamaño del logo",
  sizeHint: "Hasta 22 % se lee sin problema. Por encima, prueba antes de imprimir.",
  background: "Fondo detrás del logo",
} as const;

export const STYLE_TEXTS = {
  modules: "Módulos",
  modulesAria: "Estilo de módulos",
  square: "Cuadrado",
  rounded: "Redondeado",
  dots: "Puntos",
  background: "Fondo",
  backgroundAria: "Fondo y color del código",
  backgroundWhite: "Fondo blanco",
  backgroundWhiteHint: "Código negro",
  backgroundDark: "Fondo oscuro",
  backgroundDarkHint: "Código blanco",
  margin: "Margen",
  marginNarrow: "Estrecho",
  marginStandard: "Estándar (recomendado)",
  marginWide: "Amplio",
  caption: "Texto bajo el código",
} as const;

export const PREVIEW_TEXTS = {
  imageAlt: "Código QR de vista previa",
  details: "Detalles",
  errorTitle: "Este código no funcionaría",
  moreErrors: (count: number) => ` Hay ${count} ${count === 1 ? "problema" : "problemas"} más en el paso 1.`,
  fixField: "Ir al campo",
  pendingTitle: "Termina de escribir…",
  pendingText: "Revisaremos los datos cuando dejes de escribir.",
  emptyText: "El código aparecerá aquí en cuanto completes el paso 1.",
  emptyTitles: {
    link: "Escribe un enlace para ver tu código",
    whatsapp: "Escribe el número de WhatsApp",
    wifi: "Escribe el nombre y la contraseña de la red",
    text: "Escribe el texto del código",
  },
} as const;

/** Países del indicativo de WhatsApp. */
export const COUNTRY_TEXTS = {
  CO: "Colombia",
  DO: "República Dominicana",
  PA: "Panamá",
  GT: "Guatemala",
} as const;

/** Mensajes de validación del paso 1 (errores bloquean el QR; advertencias no). */
export const VALIDATION_TEXTS = {
  urlSpaces: "El enlace no puede tener espacios. Revisa que lo hayas copiado completo.",
  urlProtocol: (suggestion: string) => `El enlace debe empezar por https://, por ejemplo ${suggestion}`,
  urlDomain: "Al enlace le falta el dominio completo, por ejemplo https://tusitio.com",
  urlHttp: "El enlace usa http://. Si la página tiene https://, úsalo para que el celular no la marque como insegura.",
  urlLong: (length: number) =>
    `Enlace largo (${length} caracteres): el código queda denso. Usa un acortador o imprímelo de al menos 3 cm.`,
  phoneShort: (country: string, digits: number) =>
    `Al número le faltan dígitos: en ${country} tiene ${digits}, sin el indicativo.`,
  phoneLong: (country: string, digits: number) =>
    `El número tiene demasiados dígitos: en ${country} tiene ${digits}, sin el indicativo.`,
  messageLong: "Mensaje largo: el código queda denso. Déjalo en una o dos frases.",
  ssidEmpty: "Escribe el nombre exacto de la red, tal como aparece en el celular.",
  ssidLong: "El nombre de una red Wi‑Fi tiene máximo 32 caracteres.",
  passwordEmpty: "Escribe la contraseña o elige «Sin contraseña» en Seguridad.",
  passwordShort: "Las contraseñas WPA/WPA2 tienen al menos 8 caracteres.",
  wepOld: "WEP es un tipo de seguridad antiguo; algunos celulares nuevos no se conectan con él.",
  textLong: (length: number) =>
    `Texto largo (${length} caracteres): el código queda denso. Imprímelo de al menos 4 cm.`,
} as const;

export const STATUS_TEXTS = {
  ready: "Listo para escanear",
  emptyTitle: "Completa el contenido",
  empty: "Escribe un enlace, número, red o texto para generar el QR.",
  tooLongTitle: "Contenido demasiado largo",
  tooLong: "El contenido es demasiado largo para un QR. Acórtalo o usa un acortador de URL propio.",
  fixContent: "Corrige el contenido para descargar",
  waiting: "Esperando el contenido",
  readyWithWarnings: (count: number) => `Listo, con ${count} ${count === 1 ? "advertencia" : "advertencias"}`,
  darkTitle: "Listo · prueba el fondo oscuro",
  darkBackground:
    "Fondo oscuro: el código va en blanco (invertido) y algunos lectores antiguos no lo reconocen. Pruébalo con varios celulares; para imprimir, el fondo blanco es lo más seguro.",
  contrastTitle: "Revisa el contraste",
  lowContrast: "Poco contraste entre colores: algunos lectores no lo leerán.",
  logoTitle: "Revisa el tamaño del logo",
  logoTooBig: "El logo tapa demasiado código. Bájalo a 22 % o menos.",
  contrast: (ratio: string, min: string) => `Contraste ${ratio}:1 (mínimo ${min}:1)`,
  logoCoverage: (percent: string, max: string) =>
    `Logo cubre ${percent} % · seguro hasta ${max} % con corrección H`,
  margin: (modules: number) => `Margen de ${modules} módulos alrededor`,
  beforePrintTitle: "Antes de imprimir:",
  beforePrint:
    " escanéalo con dos celulares distintos y no lo imprimas a menos de 2 cm de lado.",
} as const;

export const EXPORT_TEXTS = {
  downloadPng: "Descargar PNG",
  downloadSvg: "Descargar SVG",
  copyImage: "Copiar imagen",
  copySvg: "Copiar SVG",
  download: "Descargar",
  copy: "Copiar",
  options: "Opciones de descarga",
  resolution: "Resolución",
  fileName: "Nombre del archivo",
  fileExtensions: ".png / .svg",
  blockedByError: "Corrige el error del paso 1 para descargar.",
  blockedByEmpty: "Completa el paso 1 para descargar.",
  pngHint: "Para redes, WhatsApp e impresión",
  svgHint: "Vectorial, para imprenta y diseño",
  sheetTitle: "Descargar",
  sheetAria: "Descargar código QR",
  previewAria: "Ver la vista previa del código",
  close: "Cerrar",
  resolutionHints: {
    web: "Web",
    small: "≈ 10 cm",
    large: "≈ 20 cm",
  },
  pixels: (value: number) => `${value} px`,
} as const;

export const TOAST_TEXTS = {
  downloaded: (file: string) => `Descargado ${file} y guardado en Recientes`,
  downloadedOnly: (file: string) => `Descargado ${file}`,
  copied: "Copiado y guardado en Recientes",
  copyFailed: "No se pudo copiar. Usa Descargar PNG.",
  view: "Ver",
} as const;

export const HISTORY_TEXTS = {
  title: "Recientes",
  subtitle: (max: number) => `Guardados en este navegador · máximo ${max}`,
  close: "Cerrar recientes",
  searchAria: "Buscar en recientes",
  searchPlaceholder: "Buscar por nombre o contenido",
  noMatches: (query: string) => `Ningún código coincide con “${query}”.`,
  emptyTitle: "Aún no hay códigos guardados",
  emptyBody:
    "Cada vez que descargues o copies un QR quedará aquí, para volver a abrirlo o descargarlo.",
  emptyAction: "Crear un código",
  open: "Abrir",
  openAria: (name: string) => `Abrir ${name} para editar`,
  downloadAria: (file: string) => `Descargar ${file}`,
  removeAria: (name: string) => `Quitar ${name} de recientes`,
  moreAria: (name: string) => `Más acciones para ${name}`,
  menuDownload: "Descargar PNG",
  menuRemove: "Quitar de recientes",
  clear: "Borrar historial",
  clearAria: "Confirmar borrado",
  clearConfirm: (count: number) =>
    `¿Borrar los ${count} códigos de este navegador? No se puede deshacer.`,
  cancel: "Cancelar",
  clearAll: "Borrar todo",
  today: "Hoy",
  yesterday: "Ayer",
  meta: (preset: string, when: string) => `${preset} · ${when}`,
} as const;

export const UNITS = {
  percent: " %",
} as const;
