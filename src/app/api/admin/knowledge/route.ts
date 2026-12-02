import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user.role !== "ADMIN" && session.user.role !== "STAFF")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await req.json()) as {
    departmentSlug?: string;
    title?: string;
    content?: string;
    tags?: string[];
  };

  if (!body.departmentSlug || !body.title || !body.content) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json({
      ok: true,
      demo: true,
      message: "Saved in demo mode (no database). Connect DATABASE_URL for persistence.",
      item: body,
    });
  }

  const dept = await prisma.department.findUnique({ where: { slug: body.departmentSlug } });
  if (!dept) {
    return NextResponse.json({ error: "Unknown department" }, { status: 404 });
  }

  const item = await prisma.knowledgeItem.create({
    data: {
      departmentId: dept.id,
      title: body.title,
      content: body.content,
      tags: body.tags ?? [],
    },
  });

  return NextResponse.json({ ok: true, item });
}
