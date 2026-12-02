/**
 * Convierte texto a una "cadena binaria" UTF-8 (un carácter por byte),
 * que es lo que espera `qrcode-generator` en modo Byte.
 */
export function toUtf8BinaryString(text: string): string {
  let binary = "";
  new TextEncoder().encode(text).forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return binary;
}
