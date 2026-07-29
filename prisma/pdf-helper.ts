/**
 * Generador mínimo de PDF válido (sin dependencias externas) usado
 * únicamente para crear documentos de demostración reales y descargables
 * en el seed. No pretende ser un generador de PDF de propósito general.
 */
export function buildSimplePdf(title: string, lines: string[]): Buffer {
  const escape = (s: string) => s.replace(/([\\()])/g, "\\$1");

  const contentLines = [
    "BT",
    "/F1 20 Tf",
    "72 740 Td",
    `(${escape(title)}) Tj`,
    "/F1 11 Tf",
    "0 -30 Td",
  ];
  lines.forEach((line, i) => {
    contentLines.push(`(${escape(line)}) Tj`);
    if (i < lines.length - 1) contentLines.push("0 -18 Td");
  });
  contentLines.push("ET");
  const streamContent = contentLines.join("\n");

  const objects: string[] = [];
  objects.push("<< /Type /Catalog /Pages 2 0 R >>");
  objects.push("<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
  objects.push(
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>"
  );
  objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  objects.push(`<< /Length ${Buffer.byteLength(streamContent, "utf-8")} >>\nstream\n${streamContent}\nendstream`);

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [];

  objects.forEach((obj, i) => {
    offsets.push(Buffer.byteLength(pdf, "utf-8"));
    pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
  });

  const xrefOffset = Buffer.byteLength(pdf, "utf-8");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (const offset of offsets) {
    pdf += `${offset.toString().padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return Buffer.from(pdf, "utf-8");
}
