import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { AdminKnowledgeForm } from "@/components/admin-knowledge-form";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { authOptions } from "@/lib/auth";
import { DEPARTMENTS } from "@/lib/departments";
import { getPrisma } from "@/lib/prisma";
import { BarChart3, BookOpen, Building2, MessageSquareOff } from "lucide-react";

export const metadata = { title: "Staff Admin" };

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/auth/signin?callbackUrl=/admin");
  }

  if (session.user.role !== "ADMIN" && session.user.role !== "STAFF") {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Access restricted</h1>
        <p className="mt-2 text-[var(--muted-foreground)]">
          Staff admin requires an administrator account. Try{" "}
          <code className="text-xs">admin@gov.demo</code>.
        </p>
        <Link href="/" className="mt-6 inline-block text-[var(--accent)] hover:underline">
          Return home
        </Link>
      </div>
    );
  }

  const prisma = getPrisma();
  let knowledgeCount = 24;
  let chatCount = 1284;
  let appCount = 342;

  if (prisma) {
    try {
      knowledgeCount = await prisma.knowledgeItem.count();
      chatCount = await prisma.conversation.count({ where: { anonymized: true } });
      appCount = await prisma.application.count();
    } catch {
      /* demo metrics */
    }
  }

  const metrics = [
    { label: "Open applications", value: appCount, icon: BarChart3 },
    { label: "Knowledge articles", value: knowledgeCount, icon: BookOpen },
    { label: "Anonymized chats (30d)", value: chatCount, icon: MessageSquareOff },
    { label: "Departments", value: DEPARTMENTS.length, icon: Building2 },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Staff administration</h1>
          <p className="mt-2 text-[var(--muted-foreground)]">
            Operational overview for {session.user.email} ({session.user.role})
          </p>
        </div>
        <Badge variant="outline">Demo analytics</Badge>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.label}>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2">
                <metric.icon className="h-4 w-4" />
                {metric.label}
              </CardDescription>
              <CardTitle className="text-3xl">{metric.value.toLocaleString()}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Departments registry</CardTitle>
            <CardDescription>Synced from seed data and country configuration.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="max-h-64 space-y-2 overflow-y-auto text-sm">
              {DEPARTMENTS.map((d) => (
                <li key={d.slug} className="flex justify-between border-b border-[var(--border)] py-2 last:border-0">
                  <span>{d.name}</span>
                  <span className="text-[var(--muted-foreground)]">{d.slug}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Knowledge base</CardTitle>
            <CardDescription>Add articles that ground department AI assistants.</CardDescription>
          </CardHeader>
          <CardContent>
            <AdminKnowledgeForm />
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Anonymized AI conversations</CardTitle>
          <CardDescription>Privacy-preserving review queue for staff quality checks.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-[var(--muted-foreground)]">
          <p>• {chatCount.toLocaleString()} anonymized chats available for policy sampling.</p>
          <p>• PII stripped at rest when `anonymized=true` on Conversation records.</p>
          <p>• Export aggregated demand by department — no citizen identifiers in reports.</p>
        </CardContent>
      </Card>
    </div>
  );
}