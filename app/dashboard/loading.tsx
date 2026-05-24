export default function DashboardLoading() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="animate-pulse space-y-6">
        <div className="h-10 w-64 rounded-lg bg-frost/10" />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="frost-card h-48 rounded-2xl" />
          <div className="frost-card h-48 rounded-2xl" />
        </div>
        <div className="frost-card h-32 rounded-2xl" />
      </div>
    </div>
  );
}
