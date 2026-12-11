import Link from "next/link";

export default function NotFound() {
  return (
    <div className="not-found-page mx-auto flex min-h-[350px] w-full max-w-4xl flex-col items-center justify-center px-4 py-10 text-center sm:min-h-[380px] sm:px-6">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">
        404 · Page not found
      </p>
      <h1 className="mt-3 max-w-[700px] text-3xl font-bold leading-tight tracking-tight text-white sm:text-[38px]">
        This page isn’t available.
      </h1>
      <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-slate-300 sm:text-base">
        The listing or page you’re looking for may have been removed, sold, or moved. Explore the marketplace to find something else.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
        <Link href="/browse" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-nca-red px-5 text-sm font-bold text-white transition-colors hover:bg-nca-red-dark active:bg-red-800 motion-reduce:transition-none">
          Browse listings
        </Link>
        <Link href="/" className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/20 bg-white/[0.04] px-5 text-sm font-semibold text-slate-100 transition-colors hover:bg-white/10 active:bg-white/15 motion-reduce:transition-none">
          Go home
        </Link>
        <Link href="/help" className="inline-flex min-h-11 items-center justify-center rounded-xl px-3 text-sm font-semibold text-slate-200 underline-offset-4 hover:text-white hover:underline">
          Get help
        </Link>
      </div>
    </div>
  );
}
