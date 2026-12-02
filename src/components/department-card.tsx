import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { DepartmentDefinition } from "@/lib/departments";
import { ArrowRight } from "lucide-react";

export function DepartmentCard({ department }: { department: DepartmentDefinition }) {
  const Icon = department.icon;
  return (
    <Card className="group transition-shadow hover:shadow-md">
      <CardHeader>
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
          <Icon className="h-6 w-6" />
        </div>
        <CardTitle className="text-base">{department.name}</CardTitle>
        <CardDescription className="line-clamp-2">{department.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="mb-3 text-xs text-[var(--muted-foreground)]">
          {department.services.length} services available
        </p>
        <Link
          href={`/departments/${department.slug}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline"
        >
          Explore
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </CardContent>
    </Card>
  );
}