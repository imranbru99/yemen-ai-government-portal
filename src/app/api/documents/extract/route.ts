import { NextResponse } from "next/server";

export const runtime = "nodejs";

/** Demo-safe document extraction. Swap for Vision/OCR + LLM in production. */
export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get("file");
  const department = String(form.get("department") ?? "general");
  const name = file instanceof File ? file.name : "document.pdf";
  const size = file instanceof File ? file.size : 0;

  const base = [
    { label: "File name", value: name },
    { label: "Detected size", value: `${Math.max(1, Math.round(size / 1024))} KB` },
    { label: "Department context", value: department },
  ];

  const byDept: Record<string, { label: string; value: string }[]> = {
    health: [
      { label: "Document type", value: "Medical / health ID packet (estimated)" },
      { label: "Patient name", value: "Needs human verification" },
      { label: "ID number", value: "Partial match — confirm before submit" },
    ],
    education: [
      { label: "Document type", value: "Academic record (estimated)" },
      { label: "Student name", value: "Needs human verification" },
      { label: "Institution", value: "Detected school/board fields" },
    ],
    immigration: [
      { label: "Document type", value: "Travel / identity document (estimated)" },
      { label: "Passport number", value: "Masked — confirm at counter" },
    ],
    taxation: [
      { label: "Document type", value: "Tax form / certificate (estimated)" },
      { label: "Tax year", value: "Inferred from filename heuristics" },
    ],
  };

  const fields = [...base, ...(byDept[department] ?? [{ label: "Document type", value: "General government form (estimated)" }])];

  return NextResponse.json({
    ok: true,
    fields,
    note: "Demo extractor. Wire OpenAI/Gemini vision or OCR for production.",
  });
}
