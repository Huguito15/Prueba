import { NextResponse } from "next/server";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { prisma } from "@/lib/db";
import { checkRateLimit, getClientKey } from "@/lib/rate-limit";
import {
  isAllowedMime,
  MAX_UPLOAD_SIZE_BYTES,
  safeStoredFileName,
  uploadsDir,
} from "@/lib/files";

export async function POST(req: Request) {
  const rl = checkRateLimit(`upload:${getClientKey(req)}`);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Demasiadas solicitudes. Inténtalo más tarde." },
      { status: 429 }
    );
  }

  const formData = await req.formData().catch(() => null);
  const file = formData?.get("file");

  if (!file || !(file instanceof File)) {
    return NextResponse.json({ error: "No se ha recibido ningún archivo." }, { status: 400 });
  }

  if (!isAllowedMime(file.type)) {
    return NextResponse.json(
      { error: "Formato no permitido. Usa JPG, PNG, WEBP o PDF." },
      { status: 415 }
    );
  }

  if (file.size > MAX_UPLOAD_SIZE_BYTES) {
    return NextResponse.json(
      { error: "El archivo supera el tamaño máximo permitido (15 MB)." },
      { status: 413 }
    );
  }

  const storedName = safeStoredFileName(file.type);
  const dir = uploadsDir();
  await mkdir(dir, { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(dir, storedName), buffer);

  const uploaded = await prisma.uploadedFile.create({
    data: {
      originalName: file.name.slice(0, 200),
      storedName,
      url: `/uploads/${storedName}`,
      mimeType: file.type,
      size: file.size,
    },
  });

  return NextResponse.json({
    id: uploaded.id,
    url: uploaded.url,
    originalName: uploaded.originalName,
  });
}
