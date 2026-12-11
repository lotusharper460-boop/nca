import { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import RequestBoard from "@/components/requests/RequestBoard";

export const metadata: Metadata = {
  title: "Requests & ISO | NCA Campus Market",
  description: "Browse and post campus requests on the NCA ISO board.",
};

export default function RequestsPage() {
  return (
    <div className="bg-nca-canvas">
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(29,78,216,0.13),transparent_65%)]" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:px-6 sm:py-7 lg:flex-row lg:items-end lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">Campus ISO board · Demo</p>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Need something? <span className="text-blue-300">Just ask.</span></h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">Find what students need or preview posting a request for textbooks, tech, hostel gear and services.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href="#post-request" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-nca-red px-4 text-sm font-bold text-white hover:bg-nca-red-dark"><Icon name="plus" className="h-4 w-4" />Post a request</a>
            <Link href="/browse" className="inline-flex min-h-11 items-center rounded-xl border border-white/15 px-4 text-sm font-semibold text-slate-200 hover:bg-white/5">Browse listings</Link>
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8"><RequestBoard /></div>
    </div>
  );
}
