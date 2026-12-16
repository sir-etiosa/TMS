import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { LoginForm } from "@/components/auth/LoginForm";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export default async function LoginPage() {
  const session = await getSession();
  if (session) redirect("/dashboard");

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-surface px-4">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 shadow-xl">
        <div className="mb-6 h-9 w-9 rounded-lg bg-gradient-to-br from-accent to-accent-2" />
        <h1 className="font-display text-xl font-semibold text-text">
          Sign in to Jet Soft Pay
        </h1>
        <p className="mb-6 text-sm text-text-muted">
          Terminal Management System
        </p>
        <LoginForm />
      </div>
    </main>
  );
}
