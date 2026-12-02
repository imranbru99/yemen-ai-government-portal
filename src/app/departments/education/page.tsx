import Link from "next/link";
import { redirect } from "next/navigation";
import { AiChat } from "@/components/ai-chat";
import { DocumentUpload } from "@/components/document-upload";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCountry } from "@/lib/country";
import { getDepartmentByRole, getDepartmentBySlug } from "@/lib/departments";
import { FileText, GraduationCap, ListOrdered } from "lucide-react";

export const metadata = {
  title: "Education",
};

export default function EducationDepartmentPage() {
  const country = getCountry();
  const dept = getDepartmentByRole("education") ?? getDepartmentBySlug("education");
  if (!dept) return null;
  if (dept.slug !== "education") redirect(`/departments/${dept.slug}`);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Link href="/departments" className="text-sm text-[var(--accent)] hover:underline">
        ← All departments
      </Link>

      <header className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
        <div className="flex items-start gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600 dark:text-blue-300">
            <GraduationCap className="h-7 w-7" />
          </span>
          <div>
            <Badge variant="outline">Full department example</Badge>
            <h1 className="mt-2 text-3xl font-bold">{dept.name}</h1>
            <p className="mt-2 max-w-3xl text-[var(--muted-foreground)]">{dept.description}</p>
            <p className="mt-3 text-sm text-[var(--muted-foreground)]">
              Built for {country.name} families, students, and teachers — catchment routing uses your
              selected region in {country.capital || "the capital"} and beyond.
            </p>
          </div>
        </div>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-5">
        <div className="space-y-8 lg:col-span-3">
          <section>
            <h2 className="flex items-center gap-2 text-xl font-semibold">
              <ListOrdered className="h-5 w-5 text-[var(--accent)]" />
              Guided citizen flows
            </h2>
            <div className="mt-4 space-y-4">
              {dept.guidedFlows.map((guided) => (
                <Card key={guided.title}>
                  <CardHeader>
                    <CardTitle className="text-lg">{guided.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ol className="space-y-3">
                      {guided.steps.map((step, index) => (
                        <li key={step.title} className="flex gap-3 text-sm">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/10 text-xs font-semibold text-[var(--accent)]">
                            {index + 1}
                          </span>
                          <div>
                            <p className="font-medium">{step.title}</p>
                            <p className="text-[var(--muted-foreground)]">{step.body}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section>
            <h2 className="flex items-center gap-2 text-xl font-semibold">
              <FileText className="h-5 w-5 text-[var(--accent)]" />
              Document tips & AI extraction
            </h2>
            <ul className="mt-4 space-y-2">
              {dept.documentTips.map((tip) => (
                <li
                  key={tip}
                  className="rounded-lg border border-[var(--border)] bg-[var(--muted)]/40 px-4 py-3 text-sm"
                >
                  {tip}
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <DocumentUpload department="education" />
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold">Services catalog</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {dept.services.map((service) => (
                <Card key={service.name}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{service.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-[var(--muted-foreground)]">{service.description}</p>
                    {service.sla && (
                      <Badge variant="secondary" className="mt-3">
                        SLA: {service.sla}
                      </Badge>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>

        <div className="lg:col-span-2">
          <div className="sticky top-24 space-y-4">
            <h2 className="text-xl font-semibold">Education AI desk</h2>
            <AiChat
              department="Education"
              title="Education Assistant"
              suggestedPrompts={[
                "How do I enroll my child this term?",
                "What documents are needed for a transcript?",
                "Help me transfer schools between districts",
              ]}
            />
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Common issues</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
                  {dept.commonIssues.map((issue) => (
                    <li key={issue}>• {issue}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
