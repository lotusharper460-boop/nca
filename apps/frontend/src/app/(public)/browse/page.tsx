import { Metadata } from "next";
import Link from "next/link";
import { searchAdverts } from "@/lib/api-client";
import BrowseProductCard from "@/components/ui/BrowseProductCard";
import FloatingFilterButton from "@/components/ui/FloatingFilterButton";
import { CAMPUSES, ALL_CAMPUSES } from "@/lib/campuses";
import { CATEGORIES } from "@/lib/categories";

interface BrowsePageProps {
  searchParams: Promise<{
    category?: string;
    categoryId?: string;
    campus?: string;
    campusId?: string;
    q?: string;
    minPrice?: string;
    maxPrice?: string;
    page?: string;
  }>;
}

function first(value?: string) {
  return value?.trim() ?? "";
}

function toNumber(value: string) {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

function categoryLabel(value: string) {
  if (!value) return "";
  return (
    CATEGORIES.find((category) => category.name.toLowerCase() === value.toLowerCase())
      ?.name ?? value
  );
}

function campusLabel(value: string) {
  if (!value) return "";
  return (
    CAMPUSES.find((campus) => campus.name.toLowerCase() === value.toLowerCase())?.name ??
    value
  );
}

export async function generateMetadata({
  searchParams,
}: BrowsePageProps): Promise<Metadata> {
  const params = await searchParams;
  const q = first(params.q);
  const category = categoryLabel(first(params.categoryId ?? params.category));
  const campus = campusLabel(first(params.campusId ?? params.campus));

  const titleParts = ["Browse"];
  if (category) titleParts.push(category);
  if (campus) titleParts.push(`at ${campus}`);
  if (q) titleParts.push(`for “${q}”`);

  return {
    title: `${titleParts.join(" · ")} | NCA Campus Market`,
    description: `Browse ${category || "all"} listings ${
      campus ? `at ${campus}` : "across Nigerian campuses"
    } on NCA Campus Market.`,
  };
}

export default async function BrowsePage({ searchParams }: BrowsePageProps) {
  const params = await searchParams;
  const category = first(params.categoryId ?? params.category);
  const campus = first(params.campusId ?? params.campus);
  const q = first(params.q);
  const minPrice = first(params.minPrice);
  const maxPrice = first(params.maxPrice);
  const page = Math.max(1, Number(params.page) || 1);

  const { items, meta, isDemo } = await searchAdverts({
    q: q || undefined,
    categoryId: params.categoryId ? category : undefined,
    category: !params.categoryId ? category || undefined : undefined,
    campusId: params.campusId ? campus : undefined,
    campus: !params.campusId ? campus || undefined : undefined,
    minPrice: toNumber(minPrice),
    maxPrice: toNumber(maxPrice),
    page,
    limit: 20,
  });

  const featured = items.filter((item) => item.isFeatured);
  const recent = items.filter((item) => !item.isFeatured).sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  const hasFilters = Boolean(q || category || campus || minPrice || maxPrice);
  const start = meta.total === 0 ? 0 : (meta.page - 1) * meta.limit + 1;
  const end = Math.min(meta.page * meta.limit, meta.total);

  const hrefWith = (overrides: Record<string, string | undefined>) => {
    const next = new URLSearchParams();
    const values = {
      q,
      ...(params.categoryId ? { categoryId: category } : { category }),
      ...(params.campusId ? { campusId: campus } : { campus }),
      minPrice,
      maxPrice,
      ...overrides,
    };
    Object.entries(values).forEach(([key, value]) => {
      if (value) next.set(key, value);
    });
    return `/browse${next.toString() ? `?${next.toString()}` : ""}`;
  };

  const heading = q
    ? `Results for “${q}”`
    : category && campus
      ? `${categoryLabel(category)} at ${campusLabel(campus)}`
      : category
        ? categoryLabel(category)
        : campus
          ? `Listings at ${campusLabel(campus)}`
          : "Browse all listings";

  return (
    <div className="browse-page bg-nca-canvas">
      <FloatingFilterButton />
      <section className="border-b border-white/[0.06] bg-nca-canvas">
        <div className="mx-auto max-w-7xl px-4 pb-8 pt-9 sm:px-6 sm:pt-12 lg:px-8">
          {isDemo && <p role="status" className="mb-5 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-amber-300/20 bg-amber-400/[0.06] px-3 py-2 text-xs text-amber-100"><strong className="font-bold">Demo mode</strong><span>Live listings are unavailable. Examples cannot be purchased.</span></p>}
          <nav aria-label="Breadcrumb" className="text-[11px] text-slate-400">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-1.5 text-slate-600">/</span>
            <span className="text-slate-300">Browse</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {heading}
              </h1>
              <p className="mt-1.5 text-[13px] text-slate-400">
                {meta.total > 0
                  ? `Showing ${start}–${end} of ${meta.total} ${
                      isDemo ? (meta.total === 1 ? "example" : "examples") : (meta.total === 1 ? "listing" : "listings")
                    }`
                  : "No matching listings yet"}
              </p>
            </div>
            <Link
              href="/requests"
              className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[12px] font-semibold text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white"
            >
              Can&apos;t find it? Post a request
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <details id="browse-filters" className="group scroll-mt-24">
          <summary className="inline-flex min-h-11 max-w-full cursor-pointer list-none items-center justify-between gap-4 rounded-xl border border-blue-400/40 bg-blue-400/10 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-blue-300/70 hover:bg-blue-400/20 [&::-webkit-details-marker]:hidden">
            <span className="flex items-center gap-3">
              <svg aria-hidden="true" className="h-5 w-5 text-blue-300" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M7 12h10m-7 5h4" /></svg>
              Search &amp; filters
              {hasFilters && <span className="rounded-full bg-blue-400/10 px-2.5 py-1 text-xs text-blue-200">{[q, category, campus, minPrice, maxPrice].filter(Boolean).length} active</span>}
            </span>
            <svg aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" /></svg>
          </summary>
          <form
          action="/browse"
          method="get"
          className="mt-3 rounded-2xl border border-white/10 bg-nca-card p-4 sm:p-5"
        >
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_130px_130px_auto] lg:items-end">
            <label className="block">
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-slate-300">
                Search
              </span>
              <input
                type="search"
                name="q"
                defaultValue={q}
                placeholder="Textbook, laptop, room..."
                autoComplete="off"
                className="h-11 w-full rounded-xl border border-white/10 bg-[#0A1020] px-3 text-sm text-white placeholder:text-slate-400 focus:border-blue-400/60 focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-slate-300">
                Category
              </span>
              <select
                name="category"
                defaultValue={category}
                className="h-11 w-full rounded-xl border border-white/10 bg-[#0A1020] px-2.5 text-sm text-slate-200 focus:border-blue-400/60 focus:outline-none"
              >
                <option value="">All categories</option>
                {CATEGORIES.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-slate-300">
                Campus
              </span>
              <select
                name="campus"
                defaultValue={campus}
                className="h-11 w-full rounded-xl border border-white/10 bg-[#0A1020] px-2.5 text-sm text-slate-200 focus:border-blue-400/60 focus:outline-none"
              >
                <option value="">All campuses</option>
                {CAMPUSES.filter((item) => item.name !== ALL_CAMPUSES).map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-slate-300">
                Min price
              </span>
              <input
                type="number"
                name="minPrice"
                min="0"
                inputMode="numeric"
                defaultValue={minPrice}
                placeholder="₦0"
                className="h-11 w-full rounded-xl border border-white/10 bg-[#0A1020] px-3 text-sm text-white placeholder:text-slate-400 focus:border-blue-400/60 focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-slate-300">
                Max price
              </span>
              <input
                type="number"
                name="maxPrice"
                min="0"
                inputMode="numeric"
                defaultValue={maxPrice}
                placeholder="Any"
                className="h-11 w-full rounded-xl border border-white/10 bg-[#0A1020] px-3 text-sm text-white placeholder:text-slate-400 focus:border-blue-400/60 focus:outline-none"
              />
            </label>

            <button
              type="submit"
              className="h-11 rounded-xl bg-nca-red px-4 text-sm font-bold text-white transition-colors hover:bg-nca-red-dark"
            >
              Apply
            </button>
          </div>

        </form>
        </details>

          {hasFilters && (
            <div aria-label="Active filters" className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-slate-400">
                Active filters
              </span>
              {q && (
                <Link
                  href={hrefWith({ q: "" })}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-200 hover:bg-white/[0.08] hover:text-white"
                >
                  “{q}” ×
                </Link>
              )}
              {category && (
                <Link
                  href={hrefWith({ category: "", categoryId: "" })}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-200 hover:bg-white/[0.08] hover:text-white"
                >
                  {categoryLabel(category)} ×
                </Link>
              )}
              {campus && (
                <Link
                  href={hrefWith({ campus: "", campusId: "" })}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-200 hover:bg-white/[0.08] hover:text-white"
                >
                  {campusLabel(campus)} ×
                </Link>
              )}
              {minPrice && (
                <Link
                  href={hrefWith({ minPrice: "" })}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-200 hover:bg-white/[0.08] hover:text-white"
                >
                  Min ₦{minPrice} ×
                </Link>
              )}
              {maxPrice && (
                <Link
                  href={hrefWith({ maxPrice: "" })}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-200 hover:bg-white/[0.08] hover:text-white"
                >
                  Max ₦{maxPrice} ×
                </Link>
              )}
              <Link
                href="/browse"
                className="ml-auto text-sm font-semibold text-blue-300 hover:text-blue-200"
              >
                Clear all
              </Link>
            </div>
          )}

        <div className="mt-6" aria-live="polite">
          {items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-14 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.05] text-slate-400">
                <svg
                  aria-hidden="true"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="m21 21-4.35-4.35M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z"
                  />
                </svg>
              </div>
              <h2 className="mt-4 text-base font-semibold text-white">
                No listings match these filters
              </h2>
              <p className="mx-auto mt-1 max-w-md text-sm text-slate-400">
                Try a different category, widen the price range, or ask the
                campus community directly.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                <Link
                  href="/browse"
                  className="rounded-xl bg-nca-red px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-nca-red-dark"
                >
                  Clear filters
                </Link>
                <Link
                  href="/requests"
                  className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white"
                >
                  Post a request
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-10">
              {featured.length > 0 && (
                <section aria-labelledby="featured-title">
                  <h2 id="featured-title" className="mb-4 text-xl font-bold text-white">Featured</h2>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4 sm:gap-4 lg:grid-cols-4">
                    {featured.map((advert) => <BrowseProductCard key={advert.id} advert={advert} isDemo={Boolean(isDemo)} />)}
                  </div>
                </section>
              )}
              {recent.length > 0 && (
                <section aria-labelledby="recent-title">
                  <h2 id="recent-title" className="mb-4 text-xl font-bold text-white">Recently posted</h2>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4 sm:gap-4 lg:grid-cols-4">
                    {recent.map((advert) => <BrowseProductCard key={advert.id} advert={advert} isDemo={Boolean(isDemo)} />)}
                  </div>
                </section>
              )}
              {meta.totalPages > 1 && <p className="text-sm text-slate-400">Listings are grouped and sorted within this page.</p>}
            </div>
          )}
        </div>

        {meta.totalPages > 1 && (
          <nav
            aria-label="Pagination"
            className="mt-8 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-5"
          >
            {page > 1 ? (
              <Link
                href={hrefWith({ page: String(page - 1) })}
                className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[12px] font-semibold text-slate-200 hover:bg-white/[0.08] hover:text-white"
              >
                ← Previous
              </Link>
            ) : (
              <span aria-disabled="true" className="text-[12px] text-slate-600">
                ← Previous
              </span>
            )}

            <span className="text-[11.5px] text-slate-400">
              Page {meta.page} of {meta.totalPages}
            </span>

            {page < meta.totalPages ? (
              <Link
                href={hrefWith({ page: String(page + 1) })}
                className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[12px] font-semibold text-slate-200 hover:bg-white/[0.08] hover:text-white"
              >
                Next →
              </Link>
            ) : (
              <span aria-disabled="true" className="text-[12px] text-slate-600">
                Next →
              </span>
            )}
          </nav>
        )}
      </div>
    </div>
  );
}
