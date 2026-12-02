import Link from "next/link";
import { getServerSession } from "next-auth";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { authOptions } from "@/lib/auth";
import {
  demoApplications,
  demoChats,
  demoDocuments,
  demoNotifications,
} from "@/lib/demo-data";
import { getPrisma } from "@/lib/prisma";
import { Bell, FileText, MessageCircle, ScrollText } from "lucide-react";

export const metadata = { title: "Citizen Dashboard" };

const statusVariant: Record<string, "default" | "secondary" | "warning" | "success" | "outline"> = {
  DRAFT: "secondary",
  SUBMITTED: "outline",
  IN_REVIEW: "default",
  NEEDS_INFO: "warning",
  APPROVED: "success",
  REJECTED: "warning",
};

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  const prisma = getPrisma();

  let applications = demoApplications;
  let notifications = demoNotifications;

  if (session?.user?.id && prisma) {
    try {
      const dbApps = await prisma.application.findMany({
        where: { userId: session.user.id },
        include: { department: true },
        take: 10,
        orderBy: { updatedAt: "desc" },
      });
      if (dbApps.length > 0) {
        applications = dbApps.map((a) => ({
          id: a.id,
          title: a.title,
          reference: a.reference,
          status: a.status,
          department: a.department.name,
          updatedAt: a.updatedAt.toLocaleDateString(),
        }));
      }

      const dbNotes = await prisma.notification.findMany({
        where: { userId: session.user.id },
        take: 10,
        orderBy: { createdAt: "desc" },
      });
      if (dbNotes.length > 0) {
        notifications = dbNotes.map((n) => ({
          id: n.id,
          title: n.title,
          body: n.body,
          read: n.read,
          href: n.href ?? "/dashboard",
        }));
      }
    } catch {
      /* use demo data */
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold">Citizen dashboard</h1>
      <p className="mt-2 text-[var(--muted-foreground)]">
        {session
          ? `Signed in as ${session.user.email ?? "citizen"}`
          : "Preview mode with demo records — sign in to sync with the database."}
      </p>
      {!session && (
        <p className="mt-2 text-sm">
          <Link href="/auth/signin" className="text-[var(--accent)] hover:underline">
            Sign in
          </Link>{" "}
          with <code className="text-xs">citizen@gov.demo</code> /{" "}
          <code className="text-xs">password123</code>
        </p>
      )}

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <ScrollText className="h-5 w-5 text-[var(--accent)]" />
              Applications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {applications.map((app) => (
              <div
                key={app.id}
                className="flex items-start justify-between gap-3 rounded-lg border border-[var(--border)] p-3"
              >
                <div>
                  <p className="font-medium">{app.title}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    {app.reference} · {app.department}
                  </p>
                </div>
                <Badge variant={statusVariant[app.status] ?? "secondary"}>
                  {app.status.replace("_", " ")}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <MessageCircle className="h-5 w-5 text-[var(--accent)]" />
              AI conversations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {demoChats.map((chat) => (
              <div key={chat.id} className="rounded-lg border border-[var(--border)] p-3">
                <p className="font-medium">{chat.title}</p>
                <p className="text-xs text-[var(--muted-foreground)]">
                  {chat.department} · {chat.updatedAt}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <FileText className="h-5 w-5 text-[var(--accent)]" />
              Documents
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {demoDocuments.map((doc) => (
              <div
                key={doc.id}
                className="flex justify-between rounded-lg border border-[var(--border)] p-3 text-sm"
              >
                <span className="font-medium">{doc.name}</span>
                <span className="text-[var(--muted-foreground)]">
                  {doc.size} · {doc.updatedAt}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Bell className="h-5 w-5 text-[var(--accent)]" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {notifications.map((note) => (
              <div
                key={note.id}
                className={`rounded-lg border p-3 ${note.read ? "border-[var(--border)]" : "border-[var(--accent)]/40 bg-[var(--accent)]/5"}`}
              >
                <p className="font-medium">{note.title}</p>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">{note.body}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}