"use client";

import { useRef, useState } from "react";
import { X, FileText, Image as ImageIcon, Loader2 } from "lucide-react";
import { MAX_FILES, MAX_FILE_SIZE_BYTES, ALLOWED_MIME_TYPES } from "@/modules/leads/constants";

export interface UploadedFileRef {
  id: string;
  name: string;
  url: string;
  mimeType: string;
}

export function FileUploader({
  files,
  onChange,
}: {
  files: UploadedFileRef[];
  onChange: (files: UploadedFileRef[]) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFiles(fileList: FileList | null) {
    if (!fileList) return;
    setError(null);

    const remaining = MAX_FILES - files.length;
    if (remaining <= 0) {
      setError(`Solo puedes adjuntar un máximo de ${MAX_FILES} archivos.`);
      return;
    }

    const selected = Array.from(fileList).slice(0, remaining);
    setUploading(true);

    const uploaded: UploadedFileRef[] = [];
    for (const file of selected) {
      if (!ALLOWED_MIME_TYPES.includes(file.type)) {
        setError("Formato no permitido. Usa JPG, PNG, WEBP o PDF.");
        continue;
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setError("Uno de los archivos supera el tamaño máximo permitido (15 MB).");
        continue;
      }
      const formData = new FormData();
      formData.append("file", file);
      try {
        const res = await fetch("/api/uploads", { method: "POST", body: formData });
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          setError(body.error ?? "No se ha podido subir el archivo.");
          continue;
        }
        const body = await res.json();
        uploaded.push({
          id: body.id,
          name: body.originalName,
          url: body.url,
          mimeType: file.type,
        });
      } catch {
        setError("No se ha podido subir el archivo. Comprueba tu conexión.");
      }
    }

    setUploading(false);
    if (uploaded.length > 0) {
      onChange([...files, ...uploaded]);
    }
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div>
      <div
        className="flex flex-col items-center justify-center rounded-sm border-2 border-dashed border-border p-8 text-center"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFiles(e.dataTransfer.files);
        }}
      >
        <p className="text-sm text-text-muted">
          Arrastra aquí tus archivos o
        </p>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-2 text-sm font-medium text-terracotta-deep underline"
        >
          selecciona archivos
        </button>
        <p className="mt-2 text-xs text-text-muted">
          JPG, PNG, WEBP o PDF · máximo 15 MB por archivo · hasta {MAX_FILES} archivos
        </p>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={ALLOWED_MIME_TYPES.join(",")}
          className="sr-only"
          onChange={(e) => handleFiles(e.target.files)}
          aria-label="Adjuntar fotografías, planos o documentos"
        />
      </div>

      {uploading ? (
        <p className="mt-3 flex items-center gap-2 text-sm text-text-muted">
          <Loader2 aria-hidden className="h-4 w-4 animate-spin" /> Subiendo archivos…
        </p>
      ) : null}

      {error ? (
        <p role="alert" className="mt-3 text-sm text-terracotta-deep">
          {error}
        </p>
      ) : null}

      {files.length > 0 ? (
        <ul className="mt-4 flex flex-col gap-2">
          {files.map((file) => (
            <li
              key={file.id}
              className="flex items-center justify-between rounded-sm border border-border px-3 py-2 text-sm"
            >
              <span className="flex items-center gap-2 truncate">
                {file.mimeType === "application/pdf" ? (
                  <FileText aria-hidden className="h-4 w-4 shrink-0" />
                ) : (
                  <ImageIcon aria-hidden className="h-4 w-4 shrink-0" />
                )}
                <span className="truncate">{file.name}</span>
              </span>
              <button
                type="button"
                onClick={() => onChange(files.filter((f) => f.id !== file.id))}
                aria-label={`Quitar ${file.name}`}
                className="p-1 text-text-muted hover:text-foreground"
              >
                <X aria-hidden className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
