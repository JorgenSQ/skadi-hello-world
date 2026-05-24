"use client";

export default function RegisterError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-4.5rem)] max-w-lg items-center justify-center px-6">
      <div className="frost-card w-full rounded-2xl p-8 text-center">
        <h2 className="text-xl font-semibold text-ice">Something went wrong</h2>
        <p className="mt-2 text-sm text-frost/70">{error.message}</p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-xl bg-aurora px-6 py-2.5 font-medium text-midnight transition hover:bg-aurora/90"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
