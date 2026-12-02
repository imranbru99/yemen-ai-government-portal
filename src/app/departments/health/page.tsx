import Link from "next/link";
import { redirect } from "next/navigation";
import { AiChat } from "@/components/ai-chat";
import { DocumentUpload } from "@/components/document-upload";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCountry } from "@/lib/country";
import { getDepartmentByRole, getDepartmentBySlug } from "@/lib/departments";
import { AlertTriangle, FileText, HeartPulse, ListOrdered } from "lucide-react";

export const metadata = {
  title: "Health & Wellness",
};

export default function HealthDepartmentPage() {
  const country = getCountry();
  const dept = getDepartmentByRole("health") ?? getDepartmentBySlug("health");
  if (!dept) return null;
  if (dept.slug !== "health") redirect(`/departments/${dept.slug}`);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Link href="/departments" className="text-sm text-[var(--accent)] hover:underline">
        ← All departments
      </Link>

      <header className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
        <div className="flex items-start gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--accent)]/15 text-[var(--accent)]">
            <HeartPulse className="h-7 w-7" />
          </span>
          <div>
            <Badge variant="outline">Full department example</Badge>
            <h1 className="mt-2 text-3xl font-bold">{dept.name}</h1>
            <p className="mt-2 max-w-3xl text-[var(--muted-foreground)]">{dept.description}</p>
            <p className="mt-4 flex items-center gap-2 text-sm text-amber-800 dark:text-amber-300">
              <AlertTriangle className="h-4 w-4" />
              For medical emergencies, call your national emergency number—do not use chat for urgent care.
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
              {dept.guidedFlows?.map((flow) => (
                <Card key={flow.title}>
                  <CardHeader>
                    <CardTitle className="text-lg">{flow.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ol className="space-y-3">
                      {flow.steps.map((step, index) => (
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
              Document submission tips
            </h2>
            <ul className="mt-4 space-y-2">
              {dept.documentTips?.map((tip) => (
                <li
                  key={tip}
                  className="rounded-lg border border-[var(--border)] bg-[var(--muted)]/40 px-4 py-3 text-sm"
                >
                  {tip}
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <DocumentUpload department="health" />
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
                    {service.sla && <Badge className="mt-3">SLA: {service.sla}</Badge>}
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>

        <aside className="lg:col-span-2">
          <h2 className="text-xl font-semibold">Health AI assistant</h2>
          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            Department-tuned guidance for {country.name} citizens.
          </p>
          <div className="mt-4">
            <AiChat
              department={dept.name}
              title="Health Services AI"
              suggestedPrompts={[
                "How do I renew my National Health ID?",
                "What vaccines do I need for international travel?",
                "How do I book a public clinic appointment?",
              ]}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}