"use client";

import Link from "next/link";
import Icon from "@/components/ui/Icon";
import ProductCard from "@/components/ui/ProductCard";
import { useSaved } from "@/lib/use-saved";

export default function SavedItems() {
  const { items, remove } = useSaved();

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-14 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.05] text-slate-400">
          <Icon name="bookmark" className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-base font-semibold text-white">Nothing saved yet</h2>
        <p className="mx-auto mt-1 max-w-md text-sm leading-relaxed text-slate-400">
          Tap the bookmark on any listing to keep it here for later. Saved items
          stay on this device.
        </p>
        <Link
          href="/browse"
          className="mt-5 inline-flex rounded-xl bg-nca-red px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-nca-red-dark"
        >
          Browse listings
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[12px] text-slate-400">
          <span className="font-semibold text-white">{items.length}</span>{" "}
          {items.length === 1 ? "item" : "items"} saved
        </p>
        <button
          type="button"
          onClick={() => {
            if (window.confirm("Remove all saved items from this device?")) {
              items.forEach((item) => remove(item.id));
            }
          }}
          className="text-[11px] font-semibold text-slate-400 transition-colors hover:text-white"
        >
          Clear all
        </button>
      </div>

      {items.some((item) => item.isDemo) && <p role="status" className="mb-4 rounded-xl border border-amber-300/20 bg-amber-400/[0.06] px-4 py-3 text-sm text-amber-100">Example listings are for demonstration only and cannot be purchased.</p>}

      <div className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2 text-[11.5px] leading-relaxed text-slate-400">
          <Icon name="shield" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          Sellers cannot see what you save. Prices and availability may change.
        </p>
        <Link
          href="/requests"
          className="shrink-0 text-[11.5px] font-semibold text-blue-300 hover:text-blue-200"
        >
          Can&apos;t find it? Post a request →
        </Link>
      </div>
    </div>
  );
}
