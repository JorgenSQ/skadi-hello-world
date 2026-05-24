import Link from "next/link";
import { auth } from "@/lib/auth";
import { SignOutButton } from "@/components/sign-out-button";

export async function Header() {
  const session = await auth();

  return (
    <header className="border-b border-frost/20 bg-midnight/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="group flex items-center gap-2">
          <span className="text-xl font-semibold tracking-tight text-ice">
            Skadi&apos;s Hello World
          </span>
          <span className="hidden text-xs text-frost/60 sm:inline">
            frost · code · collaboration
          </span>
        </Link>

        <nav className="flex items-center gap-3 text-sm">
          {session?.user ? (
            <>
              <Link
                href="/dashboard"
                className="rounded-lg px-3 py-2 text-frost/80 transition hover:bg-frost/10 hover:text-ice"
              >
                Dashboard
              </Link>
              <SignOutButton />
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-lg px-3 py-2 text-frost/80 transition hover:bg-frost/10 hover:text-ice"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-aurora px-4 py-2 font-medium text-midnight transition hover:bg-aurora/90"
              >
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
