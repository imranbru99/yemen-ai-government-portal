import Link from "next/link";
import { notFound } from "next/navigation";
import { AiChat } from "@/components/ai-chat";
import { DocumentUpload } from "@/components/document-upload";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCountry } from "@/lib/country";
import { DEPARTMENTS, getDepartmentBySlug } from "@/lib/departments";
import { FileText, ListOrdered, MessageSquare } from "lucide-react";

export function generateStaticParams() {
  return DEPARTMENTS.map((d) => ({
    slug: d.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const dept = getDepartmentBySlug(slug);
  if (!dept) return { title: "Department" };
  return { title: dept.name };
}

export default async function DepartmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const dept = getDepartmentBySlug(slug);
  if (!dept) notFound();

  const country = getCountry();
  const Icon = dept.icon;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Link href="/departments" className="text-sm text-[var(--accent)] hover:underline">
        ← All departments
      </Link>
      <header className="mt-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
            <Icon className="h-7 w-7" />
          </span>
          <div>
            <h1 className="text-3xl font-bold">{dept.name}</h1>
            <p className="mt-2 max-w-2xl text-[var(--muted-foreground)]">{dept.description}</p>
            <p className="mt-2 text-sm text-[var(--muted-foreground)]">
              Localized guidance for {country.name}
              {country.capital ? ` · capital hub ${country.capital}` : ""}.
            </p>
          </div>
        </div>
        <Link href="#assistant">
          <Button>
            <MessageSquare className="h-4 w-4" />
            Ask AI assistant
          </Button>
        </Link>
      </header>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Available services</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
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

      <section className="mt-10">
        <h2 className="flex items-center gap-2 text-xl font-semibold">
          <ListOrdered className="h-5 w-5 text-[var(--accent)]" />
          Guided flows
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

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Common citizen issues</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {dept.commonIssues.map((issue) => (
            <li
              key={issue}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm"
            >
              {issue}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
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
          <DocumentUpload department={dept.slug} />
        </div>
      </section>

      <section id="assistant" className="mt-12 scroll-mt-24">
        <h2 className="text-xl font-semibold">AI assistant</h2>
        <p className="mt-1 text-sm text-[var(--muted-foreground)]">
          Contextual guidance for {dept.name} in {country.name}.
        </p>
        <div className="mt-4">
          <AiChat
            department={dept.name}
            title={`${dept.name} Assistant`}
            suggestedPrompts={dept.commonIssues.slice(0, 3).map((i) => `Help me with: ${i}`)}
          />
        </div>
      </section>
    </div>
  );
}
