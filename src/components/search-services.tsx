"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { getAllServices } from "@/lib/departments";
import { Search } from "lucide-react";

export function SearchServices() {
  const [query, setQuery] = useState("");
  const services = useMemo(() => getAllServices(), []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return services
      .filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.departmentName.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [query, services]);

  return (
    <div className="relative w-full">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
        <Input
          className="pl-10"
          placeholder="Search services across all departments…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search government services"
        />
      </div>
      {results.length > 0 && (
        <ul className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-lg">
          {results.map((item) => (
            <li key={`${item.departmentSlug}-${item.name}`}>
              <Link
                href={`/departments/${item.departmentSlug}`}
                className="block border-b border-[var(--border)] px-4 py-3 last:border-0 hover:bg-[var(--muted)]"
                onClick={() => setQuery("")}
              >
                <p className="font-medium text-[var(--foreground)]">{item.name}</p>
                <p className="text-xs text-[var(--muted-foreground)]">
                  {item.departmentName} · {item.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}