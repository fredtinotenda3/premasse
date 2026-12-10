// app/(admin)/dashboard/loading.tsx — skeleton while dashboard pages load.

export default function DashboardLoading() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse" role="status" aria-live="polite">
      <div className="mb-10 h-10 w-64 rounded-xl bg-white/10" />
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-28 rounded-3xl bg-white/[0.05]" />
        ))}
      </div>
      <div className="h-96 rounded-[2rem] bg-white/[0.04]" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
