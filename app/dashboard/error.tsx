"use client";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="frost-card rounded-2xl p-8 text-center">
        <h2 className="text-xl font-semibold text-ice">Dashboard unavailable</h2>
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
