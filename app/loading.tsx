// app/loading.tsx — shown while a route segment is loading.

export default function Loading() {
  return (
    <div
      className="flex min-h-screen items-center justify-center bg-[#041f19]"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-5">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#C9A84C]/25 border-t-[#C9A84C]" />
        <span className="font-body text-xs uppercase tracking-[0.3em] text-white/50">
          Loading
        </span>
      </div>
    </div>
  );
}
