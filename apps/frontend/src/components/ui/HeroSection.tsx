"use client";

import Link from "next/link";
import { ALL_CAMPUSES } from "@/lib/campuses";
import { useCampus } from "@/lib/use-campus";

interface SeasonalBannerContent {
  title: string;
  body: string;
  ctaLabel: string;
  href: string;
}

// Change this content when you want to run a different seasonal campaign.
const SEASONAL_BANNER: SeasonalBannerContent = {
  title: "Your campus. Fresh finds.",
  body: "Find textbooks, study gear and hostel essentials from students on your campus.",
  ctaLabel: "Browse campus finds",
  href: "/browse",

};

export default function HeroBanner() {
  const { campus } = useCampus();

  const params = new URLSearchParams();
  if (campus !== ALL_CAMPUSES) {
    params.set("campus", campus);
  }

  const query = params.toString();
  const separator = SEASONAL_BANNER.href.includes("?") ? "&" : "?";
  const bannerHref = query
    ? `${SEASONAL_BANNER.href}${separator}${query}`
    : SEASONAL_BANNER.href;

  return (
    <section
      aria-labelledby="seasonal-banner-title"
      className="relative isolate min-h-[320px] w-full overflow-hidden rounded-[26px] bg-[#0B1220] sm:min-h-[360px]"
      style={{
        backgroundImage: 'linear-gradient(90deg, rgba(3, 8, 27, 0.92) 0%, rgba(3, 8, 27, 0.76) 38%, rgba(3, 8, 27, 0.18) 100%), url("/images/campus-banner.png")',
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="relative z-10 flex min-h-[320px] max-w-3xl flex-col items-start justify-center p-6 sm:min-h-[360px] sm:p-10 lg:p-14">
        <h1
          id="seasonal-banner-title"
          className="max-w-2xl text-balance text-3xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl"
        >
          {SEASONAL_BANNER.title}
        </h1>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {SEASONAL_BANNER.body}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            href={bannerHref}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-nca-red px-5 text-sm font-bold text-white transition-colors hover:bg-nca-red-dark"
          >
            {SEASONAL_BANNER.ctaLabel}
            <span aria-hidden="true">→</span>
          </Link>

          <span className="text-xs text-slate-300">
            Meet on campus · Inspect before paying
          </span>
        </div>
      </div>
    </section>
  );
}