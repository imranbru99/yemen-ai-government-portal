import { DepartmentCard } from "@/components/department-card";
import { getCountry } from "@/lib/country";
import { DEPARTMENTS } from "@/lib/departments";

export const metadata = {
  title: "Departments",
};

export default function DepartmentsPage() {
  const country = getCountry();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-sm font-medium uppercase tracking-wide text-[var(--accent)]">{country.name}</p>
      <h1 className="mt-2 text-3xl font-bold">All government departments</h1>
      <p className="mt-3 max-w-2xl text-[var(--muted-foreground)]">
        {DEPARTMENTS.length} desks in the current {country.name} government
        {country.governmentForm ? ` — ${country.governmentForm}` : ""}, each with its own services and AI assistant.
      </p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {DEPARTMENTS.map((dept) => (
          <DepartmentCard key={dept.slug} department={dept} />
        ))}
      </div>
    </div>
  );
}