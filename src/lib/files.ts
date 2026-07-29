import { randomUUID } from "crypto";
import path from "node:path";

export const ALLOWED_UPLOAD_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
];

export const MAX_UPLOAD_SIZE_BYTES = 15 * 1024 * 1024;

const EXTENSION_BY_MIME: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "application/pdf": ".pdf",
};

/**
 * Genera un nombre de archivo seguro (sin depender del nombre original,
 * que podría contener rutas o caracteres peligrosos) a partir del MIME
 * detectado por el propio navegador/servidor.
 */
export function safeStoredFileName(mimeType: string) {
  const ext = EXTENSION_BY_MIME[mimeType] ?? "";
  return `${randomUUID()}${ext}`;
}

export function isAllowedMime(mimeType: string) {
  return ALLOWED_UPLOAD_MIME_TYPES.includes(mimeType);
}

export function uploadsDir() {
  return path.join(process.cwd(), "public", "uploads");
}
