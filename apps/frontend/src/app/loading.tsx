export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8" aria-busy="true">
      <p className="sr-only" role="status">
        Loading page
      </p>
      <div className="animate-pulse">
        <div className="h-4 w-28 rounded bg-white/[0.06]" />
        <div className="mt-4 h-10 w-2/3 max-w-md rounded bg-white/[0.06]" />
        <div className="mt-3 h-4 w-full max-w-xl rounded bg-white/[0.04]" />
        <div className="mt-8 grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-white/[0.06] bg-nca-card"
            >
              <div className="aspect-[4/3] bg-white/[0.05]" />
              <div className="space-y-2 p-4">
                <div className="h-2.5 w-16 rounded bg-white/[0.06]" />
                <div className="h-3.5 w-full rounded bg-white/[0.06]" />
                <div className="h-3.5 w-3/4 rounded bg-white/[0.06]" />
                <div className="h-5 w-24 rounded bg-white/[0.06]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
