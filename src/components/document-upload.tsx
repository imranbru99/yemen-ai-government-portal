"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileUp, Loader2, Sparkles } from "lucide-react";

type ExtractedField = { label: string; value: string };

type DocumentUploadProps = {
  department?: string;
};

export function DocumentUpload({ department }: DocumentUploadProps) {
  const [fileName, setFileName] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [fields, setFields] = useState<ExtractedField[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onFileChange(file: File | null) {
    if (!file) return;
    setFileName(file.name);
    setLoading(true);
    setError(null);
    setFields(null);
    try {
      const body = new FormData();
      body.append("file", file);
      if (department) body.append("department", department);
      const res = await fetch("/api/documents/extract", { method: "POST", body });
      if (!res.ok) throw new Error("Extraction failed");
      const data = (await res.json()) as { fields: ExtractedField[] };
      setFields(data.fields);
    } catch {
      setError("Could not extract fields. Try a clearer PDF or image scan.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Sparkles className="h-4 w-4 text-[var(--accent)]" />
          Upload & AI field extraction
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--border)] bg-[var(--muted)]/30 px-4 py-8 text-center text-sm hover:bg-[var(--muted)]/50">
          <FileUp className="h-6 w-6 text-[var(--accent)]" />
          <span>Drop a PDF or image, or click to browse</span>
          <span className="text-xs text-[var(--muted-foreground)]">Demo extracts structured fields locally or via AI</span>
          <input
            type="file"
            accept=".pdf,image/*"
            className="hidden"
            onChange={(e) => onFileChange(e.target.files?.[0] ?? null)}
          />
        </label>
        {fileName && (
          <p className="text-sm">
            Selected: <span className="font-medium">{fileName}</span>
          </p>
        )}
        {loading && (
          <p className="flex items-center gap-2 text-sm text-[var(--muted-foreground)]">
            <Loader2 className="h-4 w-4 animate-spin" />
            Extracting fields…
          </p>
        )}
        {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
        {fields && (
          <div className="space-y-2 rounded-lg border border-[var(--border)] p-3">
            {fields.map((f) => (
              <div key={f.label} className="flex justify-between gap-4 text-sm">
                <span className="text-[var(--muted-foreground)]">{f.label}</span>
                <span className="font-medium">{f.value}</span>
              </div>
            ))}
            <Button type="button" variant="secondary" className="mt-2 w-full" disabled>
              Prefill form (connect in production)
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
