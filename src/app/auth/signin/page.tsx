import { Suspense } from "react";
import { SignInForm } from "./sign-in-form";

export const metadata = { title: "Sign in" };

export default function SignInPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-md px-4 py-16 text-center text-sm text-[var(--muted-foreground)]">
          Loading sign-in…
        </div>
      }
    >
      <SignInForm />
    </Suspense>
  );
}