import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import SavedItems from "@/components/saved/SavedItems";

export const metadata: Metadata = {
  title: "Saved Items | NCA Campus Market",
  description:
    "Keep track of campus listings you want to compare, revisit, or message a seller about.",
  robots: { index: false },
};

export default function SavedPage() {
  return (
    <div className="min-h-screen bg-nca-canvas">
      <section className="border-b border-white/[0.06] bg-nca-canvas">
        <div className="mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-300">
                <Icon name="bookmark" className="h-3.5 w-3.5 text-nca-red" />
                Saved on this device
              </div>
              <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Saved items
              </h1>
              <p className="mt-1.5 max-w-xl text-[13px] leading-relaxed text-slate-400">
                Compare prices and keep an eye on the things you want before you
                message a seller.
              </p>
            </div>
            <Link
              href="/browse"
              className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[12px] font-semibold text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white"
            >
              <Icon name="grid" className="h-3.5 w-3.5" />
              Browse more listings
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <SavedItems />
      </div>
    </div>
  );
}
