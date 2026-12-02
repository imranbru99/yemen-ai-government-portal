"use client";

import { useState } from "react";
import { getCountry } from "@/lib/country";
import { cn } from "@/lib/utils";

type LocationValue = {
  region?: string;
  district?: string;
  area?: string;
};

type LocationPickerProps = {
  className?: string;
  value?: LocationValue;
  onChange?: (value: LocationValue) => void;
};

export function LocationPicker({ className, value, onChange }: LocationPickerProps) {
  const country = getCountry();
  const [internal, setInternal] = useState<LocationValue>(value ?? {});

  const levels = country.geo.levels;
  const regions = country.geo.regions;

  const selectedRegion = regions.find((r) => r.name === internal.region);
  const districts = selectedRegion?.districts ?? [];
  const selectedDistrict = districts.find((d) => d.name === internal.district);
  const areas = selectedDistrict?.areas ?? [];

  function update(patch: Partial<LocationValue>) {
    const next = { ...internal, ...patch };
    setInternal(next);
    onChange?.(next);
  }

  const selectClass =
    "h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]";

  return (
    <div className={cn("grid gap-3 sm:grid-cols-3", className)}>
      <div>
        <label className="mb-1 block text-xs font-medium text-[var(--muted-foreground)]">
          {levels[0] ?? "Region"} ({country.name})
        </label>
        <select
          className={selectClass}
          value={internal.region ?? ""}
          onChange={(e) =>
            update({ region: e.target.value || undefined, district: undefined, area: undefined })
          }
        >
          <option value="">Select…</option>
          {regions.map((r) => (
            <option key={r.name} value={r.name}>
              {r.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="mb-1 block text-xs font-medium text-[var(--muted-foreground)]">
          {levels[1] ?? "District"}
        </label>
        <select
          className={selectClass}
          disabled={!internal.region}
          value={internal.district ?? ""}
          onChange={(e) => update({ district: e.target.value || undefined, area: undefined })}
        >
          <option value="">Select…</option>
          {districts.map((d) => (
            <option key={d.name} value={d.name}>
              {d.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="mb-1 block text-xs font-medium text-[var(--muted-foreground)]">
          {levels[2] ?? "Area"}
        </label>
        <select
          className={selectClass}
          disabled={!internal.district}
          value={internal.area ?? ""}
          onChange={(e) => update({ area: e.target.value || undefined })}
        >
          <option value="">Select…</option>
          {areas.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}