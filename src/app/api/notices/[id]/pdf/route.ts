import { NextResponse } from "next/server";
import { defaultNotices } from "@/data/default-content";
import { createServerSupabaseClient } from "@/lib/supabase/server";

function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function buildSimplePdf(lines: string[]): Uint8Array {
  const contentLines = [
    "BT",
    "/F1 16 Tf",
    "50 760 Td",
    `(${escapePdfText(lines[0] || "Evergreen International College")}) Tj`,
    "/F1 11 Tf",
    "0 -26 Td",
  ];

  lines.slice(1).forEach((line) => {
    contentLines.push(`(${escapePdfText(line)}) Tj`);
    contentLines.push("0 -18 Td");
  });
  contentLines.push("ET");

  const streamContent = contentLines.join("\n");
  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj",
    `4 0 obj << /Length ${Buffer.byteLength(streamContent, "utf8")} >> stream\n${streamContent}\nendstream endobj`,
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj + "\n";
  }
  const xrefOffset = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new TextEncoder().encode(pdf);
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  let notice = defaultNotices.find((n) => n.id === id);

  if (!notice) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data } = await supabase
        .from("notices")
        .select("*")
        .eq("id", id)
        .maybeSingle();
      if (data) notice = data;
    }
  }

  if (!notice) {
    return NextResponse.json({ error: "Notice not found" }, { status: 404 });
  }

  if (notice.pdf_url && notice.pdf_url.startsWith("http")) {
    return NextResponse.redirect(notice.pdf_url);
  }

  const wrappedContent = (notice.content_en || notice.summary_en)
    .split("\n")
    .flatMap((line) => line.match(/.{1,82}(\s|$)/g) || [line]);

  const pdfBytes = buildSimplePdf([
    "EVERGREEN INTERNATIONAL COLLEGE — OFFICIAL NOTICE",
    `Category: ${notice.category} | Published: ${notice.published_at}`,
    `Title: ${notice.title_en}`,
    "--------------------------------------------------------------------------------",
    ...wrappedContent,
    "--------------------------------------------------------------------------------",
    "Knowledge • Excellence • Future | Uttara, Dhaka, Bangladesh",
  ]);

  const filename = notice.pdf_filename || `EIC-Notice-${notice.id}.pdf`;

  return new NextResponse(Buffer.from(pdfBytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${filename}"`,
    },
  });
}
