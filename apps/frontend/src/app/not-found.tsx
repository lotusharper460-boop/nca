import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-300">
        404 · Page not found
      </p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        This page is not on campus.
      </h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
        The listing or page you are looking for may have been removed, sold, or
        moved. Try browsing the marketplace instead.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Link
          href="/browse"
          className="rounded-xl bg-nca-red px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-nca-red-dark"
        >
          Browse listings
        </Link>
        <Link
          href="/"
          className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white"
        >
          Go home
        </Link>
        <Link
          href="/help"
          className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white"
        >
          Get help
        </Link>
      </div>
    </div>
  );
}
