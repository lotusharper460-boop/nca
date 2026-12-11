"use client";

import Link from "next/link";
import type { AdvertSummaryDto } from "@nca/shared";
import { ALL_CAMPUSES } from "@/lib/campuses";
import { useCampus } from "@/lib/use-campus";
import ProductCard from "./ProductCard";

interface Props {
  items: AdvertSummaryDto[];
  featuredEnabled: boolean;
  isDemo: boolean;
}

export default function HomeListings({ items, featuredEnabled, isDemo }: Props) {
  const { campus } = useCampus();
  const isAll = campus === ALL_CAMPUSES;
  // This is a preview of the fetched page, not a complete campus search.
  const matching = isAll ? items : items.filter((item) => item.campusName === campus || item.institutionName === campus);
  const featured = featuredEnabled ? matching.filter((item) => item.isFeatured).slice(0, 8) : [];
  const recent = matching.filter((item) => !featured.some((ad) => ad.id === item.id)).sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)).slice(0, 8);
  const browseHref = isAll ? "/browse" : `/browse?${new URLSearchParams({ campus })}`;
  const card = (advert: AdvertSummaryDto) => (
    <ProductCard key={advert.id} product={{
      id: advert.id, slug: advert.slug, title: advert.title, price: advert.priceNgn,
      campus: advert.campusName, category: advert.categoryName || "General",
      image: advert.thumbnailUrl ?? undefined, isFeatured: advert.isFeatured,
      isSponsored: advert.isSponsored, condition: advert.condition, isDemo,
    }} />
  );

  return (
    <div aria-label="Listing previews">
      {isDemo && (
        <p role="status" className="mt-4 rounded-xl border border-amber-300/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-100">
          Live listings are unavailable. The listings below are examples, not live adverts.
        </p>
      )}
      {featured.length > 0 && (
        <section className="space-y-5 py-8">
          <div className="flex items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
            <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-300">Featured placements</p><h2 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">Featured adverts</h2></div>
            <Link href={browseHref} className="shrink-0 text-sm font-semibold text-red-300 hover:text-red-200">View all listings →</Link>
          </div>
          <div className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">{featured.map(card)}</div>
        </section>
      )}
      <section className="space-y-5 py-8">
        <div className="flex items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-300">{isAll ? "Across campuses" : campus}</p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">Recently posted</h2>
          </div>
          <Link href={browseHref} className="shrink-0 text-sm font-semibold text-red-300 hover:text-red-200">Browse everything →</Link>
        </div>
        {recent.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">{recent.map(card)}</div>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-10 text-center">
            <h3 className="text-base font-semibold text-white">{featured.length ? "More listings may be available" : "No listings in this preview"}</h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">Explore the full marketplace for {isAll ? "all campuses" : campus}, or post a request for what you need.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link href={browseHref} className="inline-flex min-h-11 items-center rounded-xl bg-nca-red px-4 text-sm font-bold text-white hover:bg-nca-red-dark">Browse listings</Link>
              <Link href="/requests" className="inline-flex min-h-11 items-center rounded-xl border border-white/20 px-4 text-sm font-bold text-slate-100 hover:bg-white/5">Post a request</Link>
            </div>
          </div>
        )}
        {!isAll && <p className="text-sm text-slate-400">Showing matches from the latest listing preview. Browse all listings to see more from {campus}.</p>}
      </section>
    </div>
  );
}
