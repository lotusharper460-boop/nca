import Link from "next/link";
import { FeatureSwitchKey } from "@nca/shared";
import { getPublicPlatformConfig, searchAdverts } from "@/lib/api-client";
import {
  HeroSection,
  CategoryGrid,
  HowItWorks,
  ProductCard,
} from "@/components/ui";

export default async function HomePage() {
  const [config, { items }] = await Promise.all([
    getPublicPlatformConfig(),
    searchAdverts({}),
  ]);

  const featuredEnabled =
    config?.features?.[FeatureSwitchKey.FEATURED_ADVERTS] ?? true;
  const featured = featuredEnabled
    ? items.filter((advert) => advert.isFeatured)
    : [];
  const recent =
    featured.length > 0
      ? items.filter((advert) => !advert.isFeatured).slice(0, 8)
      : items.slice(0, 8);

  const productFromAdvert = (advert: (typeof items)[number]) => ({
    id: advert.id,
    slug: advert.slug,
    title: advert.title,
    price: advert.priceNgn,
    campus: advert.campusName,
    category: advert.categoryName || "General",
    image: advert.thumbnailUrl ?? undefined,
    isFeatured: advert.isFeatured,
    isSponsored: advert.isSponsored,
    condition: advert.condition || "Used",
  });

  return (
    <div className="min-h-screen bg-nca-canvas text-slate-100">
      <HeroSection />

      <div className="mx-auto max-w-7xl space-y-2 px-4 pb-24 sm:px-6 lg:px-8">
        <CategoryGrid items={items} />

        <HowItWorks />

        {featured.length > 0 && (
          <section className="space-y-5 py-8">
            <div className="flex items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-300">
                  Sponsored placements
                </p>
                <h2 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
                  Featured adverts
                </h2>
              </div>
              <Link
                href="/browse"
                className="shrink-0 text-[12px] font-semibold text-red-300 transition-colors hover:text-red-200"
              >
                View all listings →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {featured.slice(0, 8).map((advert) => (
                <ProductCard key={advert.id} product={productFromAdvert(advert)} />
              ))}
            </div>
          </section>
        )}

        <section className="space-y-5 py-8">
          <div className="flex items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-300">
                Fresh on campus
              </p>
              <h2 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
                Recently added
              </h2>
            </div>
            <Link
              href="/browse"
              className="shrink-0 text-[12px] font-semibold text-red-300 transition-colors hover:text-red-200"
            >
              Browse everything →
            </Link>
          </div>

          {recent.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {recent.map((advert) => (
                <ProductCard key={advert.id} product={productFromAdvert(advert)} />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-12 text-center">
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
                    d="M20 7l-8-4-8 4m16 0-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">
                No listings on campus yet
              </h3>
              <p className="mx-auto mt-1 max-w-md text-sm text-slate-400">
                Be the first to ask for what you need. Post a request and let
                students on your campus respond.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                <Link
                  href="/requests"
                  className="rounded-xl bg-nca-red px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-nca-red-dark"
                >
                  Post a request
                </Link>
                <Link
                  href="/categories"
                  className="rounded-xl border border-nca-red/40 bg-nca-red/10 px-4 py-2 text-xs font-bold text-red-200 transition-colors hover:border-nca-red/60 hover:bg-nca-red/15 hover:text-white"
                >
                  Browse categories
                </Link>
              </div>
            </div>
          ) : (
            <p className="rounded-2xl border border-white/[0.06] bg-white/[0.02] px-5 py-6 text-sm text-slate-400">
              All current listings are featured above. Check back soon for more.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
