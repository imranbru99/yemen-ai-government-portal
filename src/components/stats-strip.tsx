import { getCountry } from "@/lib/country";
import { DEPARTMENTS } from "@/lib/departments";
import { Building2, Globe2, Users } from "lucide-react";

export function StatsStrip() {
  const country = getCountry();
  const stats = [
    { label: "Population served", value: country.population, icon: Users },
    { label: "Departments online", value: String(DEPARTMENTS.length), icon: Building2 },
    { label: "Capital", value: country.capital, icon: Globe2 },
    { label: "Official name", value: country.officialName, icon: Building2 },
  ];

  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
        >
          <div className="rounded-lg bg-[var(--accent)]/10 p-2 text-[var(--accent)]">
            <stat.icon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
              {stat.label}
            </p>
            <p className="mt-1 text-lg font-semibold text-[var(--foreground)]">{stat.value}</p>
          </div>
        </div>
      ))}
    </section>
  );
}