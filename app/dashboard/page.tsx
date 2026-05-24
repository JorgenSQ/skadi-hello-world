import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login?callbackUrl=/dashboard");
  }

  const { user } = session;

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 md:py-16">
      <div className="mb-10">
        <p className="text-sm font-medium uppercase tracking-wider text-aurora">
          Protected
        </p>
        <h1 className="mt-2 text-3xl font-bold text-ice md:text-4xl">
          Your Dashboard
        </h1>
        <p className="mt-2 text-frost/70">
          You&apos;ve crossed the frost line. Session details below.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="frost-card rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-ice">User info</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4 border-b border-frost/10 pb-3">
              <dt className="text-frost/60">Name</dt>
              <dd className="text-right text-ice">{user.name ?? "—"}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-frost/10 pb-3">
              <dt className="text-frost/60">Email</dt>
              <dd className="text-right text-ice">{user.email ?? "—"}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-frost/60">User ID</dt>
              <dd className="truncate text-right font-mono text-xs text-frost/80">
                {user.id}
              </dd>
            </div>
          </dl>
        </section>

        <section className="frost-card rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-ice">Session</h2>
          <pre className="mt-4 overflow-x-auto rounded-xl bg-midnight p-4 font-mono text-xs leading-relaxed text-frost/80">
            {JSON.stringify(session, null, 2)}
          </pre>
        </section>
      </div>

      <section className="frost-card aurora-glow mt-8 rounded-2xl p-8 text-center">
        <p className="text-sm uppercase tracking-wider text-aurora">Credits</p>
        <p className="mt-3 text-lg text-ice">
          This project was built by{" "}
          <span className="font-semibold text-aurora">Skadi</span>
          {" + "}
          <span className="font-semibold text-aurora">Cursor Agent</span>
        </p>
        <p className="mt-2 text-sm text-frost/60">
          A hello-world showcase of AI collaboration on a real Next.js stack.
        </p>
      </section>
    </div>
  );
}
