import Link from "next/link";
import Icon from "@/components/ui/Icon";

export default function NotFound() {
  return (
    <div className="not-found-page mx-auto flex w-full max-w-6xl items-center px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="grid w-full items-center gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.8fr)] md:gap-12">
        <div className="max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">404 · Lost in the marketplace</p>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">Looks like this page has moved.</h1>
          <p className="mt-4 max-w-lg text-[15px] leading-7 text-slate-300 sm:text-base">The listing or page you’re looking for may have been removed, sold, or moved. The link may also be out of date. Let’s get you back to discovering what’s available on campus.</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Link href="/browse" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-nca-red px-5 text-sm font-bold text-white transition-colors hover:bg-nca-red-dark active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100">Browse listings <Icon name="arrowRight" className="h-4 w-4" /></Link>
            <Link href="/" className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/20 bg-white/[0.04] px-5 text-sm font-semibold text-slate-100 transition-colors hover:bg-white/10 active:bg-white/15 motion-reduce:transition-none">Go to homepage</Link>
            <Link href="/help" className="inline-flex min-h-11 items-center justify-center rounded-xl px-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-white active:bg-white/10 motion-reduce:transition-none">Get help</Link>
          </div>
        </div>
        <div aria-hidden="true" className="relative mx-auto w-full max-w-sm rounded-2xl border border-white/10 bg-[#0b1424] p-4 sm:p-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3"><span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">Campus marketplace</span><span className="h-2 w-2 rounded-full bg-nca-red" /></div>
          <div className="mt-4 flex items-center gap-4 rounded-xl border border-dashed border-white/20 bg-white/[0.02] p-4"><div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-blue-400/10 text-blue-200"><Icon name="search" className="h-7 w-7" /></div><div className="min-w-0 flex-1"><div className="h-2.5 w-4/5 rounded-full bg-white/15" /><div className="mt-2.5 h-2 w-1/2 rounded-full bg-white/[0.08]" /><p className="mt-3 text-xs font-semibold text-slate-300">Listing unavailable</p></div></div>
          <div className="mt-4 flex items-center gap-2 text-xs text-slate-400"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-nca-red/10 text-red-300"><Icon name="pin" className="h-4 w-4" /></span> Find something else near campus</div>
        </div>
      </div>
    </div>
  );
}
