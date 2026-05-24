"use client";

import { signOut } from "next-auth/react";

export function SignOutButton() {
  return (
    <button
      type="button"
      onClick={() => signOut({ callbackUrl: "/" })}
      className="rounded-lg border border-frost/20 px-3 py-2 text-frost/80 transition hover:border-frost/40 hover:bg-frost/10 hover:text-ice"
    >
      Sign out
    </button>
  );
}
