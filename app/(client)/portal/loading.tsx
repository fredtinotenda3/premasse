// app/(client)/portal/loading.tsx — skeleton while portal pages load.

export default function PortalLoading() {
  return (
    <div className="mx-auto max-w-5xl animate-pulse px-6 py-10" role="status" aria-live="polite">
      <div className="mb-8 h-9 w-56 rounded-xl bg-white/10" />
      <div className="space-y-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-24 rounded-3xl bg-white/[0.05]" />
        ))}
      </div>
      <span className="sr-only">Loading</span>
    </div>
  );
}
