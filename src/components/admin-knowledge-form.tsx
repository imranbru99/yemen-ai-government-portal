"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { DEPARTMENTS } from "@/lib/departments";

export function AdminKnowledgeForm() {
  const [departmentSlug, setDepartmentSlug] = useState(DEPARTMENTS[0]?.slug ?? "health");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/admin/knowledge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          departmentSlug,
          title,
          content,
          tags: tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setStatus(data.demo ? "Saved (demo mode — wire DATABASE_URL to persist)." : "Knowledge article published.");
      setTitle("");
      setContent("");
      setTags("");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <label className="block text-sm">
        <span className="mb-1 block text-[var(--muted-foreground)]">Department</span>
        <select
          className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm"
          value={departmentSlug}
          onChange={(e) => setDepartmentSlug(e.target.value)}
        >
          {DEPARTMENTS.map((d) => (
            <option key={d.slug} value={d.slug}>
              {d.name}
            </option>
          ))}
        </select>
      </label>
      <Input placeholder="Article title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <Textarea
        placeholder="Knowledge base content for AI grounding"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
        rows={4}
      />
      <Input
        placeholder="Tags (comma separated)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />
      <Button type="submit" disabled={loading}>
        {loading ? "Saving…" : "Add knowledge article"}
      </Button>
      {status && <p className="text-sm text-[var(--muted-foreground)]">{status}</p>}
    </form>
  );
}
