import { Suspense } from "react";
import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-4.5rem)] max-w-lg flex-col items-center justify-center px-6 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-ice">Welcome back</h1>
        <p className="mt-2 text-frost/70">
          Sign in to access your frost-guarded dashboard.
        </p>
      </div>

      <div className="frost-card w-full rounded-2xl p-8">
        <Suspense fallback={<p className="text-center text-frost/60">Loading…</p>}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
