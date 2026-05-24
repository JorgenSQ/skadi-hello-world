export default function RegisterLoading() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-4.5rem)] max-w-lg items-center justify-center px-6">
      <div className="frost-card w-full animate-pulse rounded-2xl p-8">
        <div className="mx-auto h-8 w-56 rounded-lg bg-frost/10" />
        <div className="mt-6 h-12 w-full rounded-xl bg-frost/10" />
        <div className="mt-4 h-12 w-full rounded-xl bg-frost/10" />
        <div className="mt-4 h-12 w-full rounded-xl bg-frost/10" />
      </div>
    </div>
  );
}
