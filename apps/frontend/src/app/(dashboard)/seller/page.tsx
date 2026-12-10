import type { Metadata } from "next";
import Link from "next/link";
import { FeatureSwitchKey } from "@nca/shared";
import { getPublicPlatformConfig } from "@/lib/api-client";
import { MOCK_ADVERTS } from "@/lib/mock-data";
import Icon from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Seller Dashboard | NCA Campus Market",
  description:
    "Preview your campus listings, views, and contact clicks on NCA Campus Market.",
  robots: { index: false },
};

export default async function SellerDashboardPage() {
  const config = await getPublicPlatformConfig();
  const boostEnabled = config.features[FeatureSwitchKey.FEATURED_ADVERTS];
  const premiumEnabled = config.features[FeatureSwitchKey.PREMIUM_ACCOUNTS];
  const sellerAdverts = MOCK_ADVERTS.slice(0, 3);
  const totalViews = sellerAdverts.reduce((sum, item) => sum + item.views, 0);
  const totalClicks = sellerAdverts.reduce((sum, item) => sum + item.clicks, 0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-300">
            <Icon name="tag" className="h-3.5 w-3.5 text-nca-red" />
            Preview dashboard
          </div>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Seller dashboard
          </h1>
          <p className="mt-1.5 max-w-xl text-[13px] leading-relaxed text-slate-400">
            Sample listings and contact activity. Account and advert-management
            APIs are not connected in this preview.
          </p>
        </div>
        <Link
          href="/help#selling"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[12px] font-semibold text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white"
        >
          How selling works
          <Icon name="arrowRight" className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-5 rounded-2xl border border-amber-400/15 bg-amber-400/[0.04] px-4 py-3">
        <p className="flex items-start gap-2 text-[11.5px] leading-relaxed text-slate-400">
          <Icon name="help" className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
          <span>
            New advert posting is not enabled yet because the creation API is not
            part of this build. The listings below are sample data for reviewing the
            dashboard layout.
          </span>
        </p>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-nca-card p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            Active adverts
          </p>
          <p className="mt-2 text-2xl font-bold text-white">
            {sellerAdverts.length}{" "}
            <span className="text-sm font-medium text-slate-500">
              / {config.freeMaxActiveAdverts} free
            </span>
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-nca-card p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            Total views
          </p>
          <p className="mt-2 text-2xl font-bold text-white">
            {totalViews.toLocaleString("en-NG")}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-nca-card p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            Contact clicks
          </p>
          <p className="mt-2 text-2xl font-bold text-white">
            {totalClicks.toLocaleString("en-NG")}
          </p>
        </div>
      </div>

      {(boostEnabled || premiumEnabled) && (
        <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-blue-400/20 bg-blue-500/[0.06] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-white">Grow your campus reach</p>
            <p className="mt-0.5 text-[11.5px] text-slate-400">
              {boostEnabled ? "Boost adverts to the top of search. " : ""}
              {premiumEnabled ? "Premium seller accounts are available. " : ""}
            </p>
          </div>
          <Link
            href="/help#promotions"
            className="rounded-lg border border-white/10 bg-white/[0.05] px-3 py-2 text-center text-[11.5px] font-semibold text-slate-200 hover:bg-white/[0.08] hover:text-white"
          >
            Learn about promotions
          </Link>
        </div>
      )}

      <section className="mt-8">
        <div className="flex items-end justify-between gap-3">
          <h2 className="text-lg font-bold text-white">Your active listings</h2>
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
            Sample data
          </span>
        </div>

        <div className="mt-3 space-y-2.5">
          {sellerAdverts.map((advert) => (
            <div
              key={advert.id}
              className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-nca-card p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <Link
                  href={`/adverts/${advert.slug}`}
                  className="break-words text-[13.5px] font-semibold text-white transition-colors hover:text-red-300"
                >
                  {advert.title}
                </Link>
                <p className="mt-1 text-[11px] text-slate-400">
                  {advert.categoryName} · {advert.campusName} · ₦
                  {advert.priceNgn.toLocaleString("en-NG")}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-4 text-[11px] text-slate-400">
                <span>{advert.views} views</span>
                <span>{advert.clicks} clicks</span>
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/5 px-2 py-0.5 font-semibold text-emerald-300">
                  Active
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
        <p className="text-[11.5px] leading-relaxed text-slate-400">
          <span className="font-semibold text-slate-300">Read-only preview:</span>{" "}
          editing, renewing, and marking listings as sold will be enabled when the
          seller account API is connected. Contact support if you need help with a
          live listing.
        </p>
      </div>
    </div>
  );
}
