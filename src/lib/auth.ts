import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { compare } from "bcryptjs";
import { getPrisma } from "@/lib/prisma";

const DEMO_USERS = [
  {
    id: "demo-citizen",
    email: "citizen@gov.demo",
    password: "password123",
    name: "Demo Citizen",
    role: "CITIZEN" as const,
  },
  {
    id: "demo-admin",
    email: "admin@gov.demo",
    password: "password123",
    name: "Demo Administrator",
    role: "ADMIN" as const,
  },
];

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  pages: {
    signIn: "/auth/signin",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const email = credentials.email.trim().toLowerCase();
        const password = credentials.password;

        const prisma = getPrisma();
        if (prisma) {
          try {
            const user = await prisma.user.findUnique({ where: { email } });
            if (user?.passwordHash) {
              const valid = await compare(password, user.passwordHash);
              if (valid) {
                return {
                  id: user.id,
                  email: user.email,
                  name: user.name ?? user.email,
                  role: user.role,
                };
              }
            }
          } catch {
            /* fall through to demo users */
          }
        }

        const demo = DEMO_USERS.find((u) => u.email === email);
        if (demo && demo.password === password) {
          return {
            id: demo.id,
            email: demo.email,
            name: demo.name,
            role: demo.role,
          };
        }

        return null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as { role?: string }).role ?? "CITIZEN";
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? "";
        session.user.role = (token.role as string) ?? "CITIZEN";
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};