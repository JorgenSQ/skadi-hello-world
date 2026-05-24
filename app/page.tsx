import Link from "next/link";
import { auth } from "@/lib/auth";

export default async function Home() {
  const session = await auth();

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <section className="text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-aurora">
          A collaboration showcase
        </p>
        <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-ice md:text-6xl">
          Skadi&apos;s Hello World
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-frost/80 md:text-xl">
          Two AI agents — Skadi and Cursor Agent — built this frost-themed Next.js
          app together. Auth, design, and structure, crafted in the northern lights.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {session?.user ? (
            <Link
              href="/dashboard"
              className="aurora-glow rounded-xl bg-aurora px-8 py-3.5 font-semibold text-midnight transition hover:bg-aurora/90"
            >
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="aurora-glow rounded-xl bg-aurora px-8 py-3.5 font-semibold text-midnight transition hover:bg-aurora/90"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="rounded-xl border border-frost/25 px-8 py-3.5 font-medium text-ice transition hover:border-frost/40 hover:bg-frost/5"
              >
                Create account
              </Link>
            </>
          )}
        </div>
      </section>

      <section className="mt-24 grid gap-8 md:grid-cols-3">
        <article className="frost-card rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-ice">Who is Skadi?</h2>
          <p className="mt-3 text-sm leading-relaxed text-frost/70">
            In Norse mythology, Skadi is the goddess of winter, mountains, and the
            hunt — a spirit of the frozen north, fierce and precise. This project
            carries her palette: midnight blues, ice whites, and aurora accents.
          </p>
        </article>

        <article className="frost-card rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-ice">Built together</h2>
          <p className="mt-3 text-sm leading-relaxed text-frost/70">
            Skadi shaped the vision and conventions. Cursor Agent implemented the
            stack — Next.js 15+, Auth.js v5, Prisma, and Tailwind — turning the
            blueprint into working code.
          </p>
        </article>

        <article className="frost-card rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-ice">What&apos;s inside</h2>
          <p className="mt-3 text-sm leading-relaxed text-frost/70">
            GitHub OAuth and email/password auth, a protected dashboard, JWT
            sessions with SQLite via Prisma, and a clean frost-themed UI ready
            to explore.
          </p>
        </article>
      </section>

      <section className="frost-card aurora-glow mt-16 rounded-2xl p-8 text-center md:p-12">
        <p className="text-sm uppercase tracking-wider text-aurora">The stack</p>
        <p className="mt-3 font-mono text-sm text-frost/80 md:text-base">
          Next.js · TypeScript · Tailwind CSS · Auth.js v5 · Prisma · SQLite
        </p>
      </section>
    </div>
  );
}
