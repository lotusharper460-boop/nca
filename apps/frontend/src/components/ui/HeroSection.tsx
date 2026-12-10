"use client";

import Link from "next/link";
import { ALL_CAMPUSES } from "@/lib/campuses";
import { useCampus } from "@/lib/use-campus";

interface SeasonalBannerContent {
  eyebrow: string;
  title: string;
  body: string;
  ctaLabel: string;
  href: string;
  backgroundImage?: string;
}

// Change this content when you want to run a different seasonal campaign.
const SEASONAL_BANNER: SeasonalBannerContent = {
  eyebrow: "BACK-TO-CAMPUS · SEMESTER KICKOFF",
  title: "New semester. Fresh finds.",
  body: "Find textbooks, study gear and hostel essentials from students on your campus.",
  ctaLabel: "Browse campus finds",
  href: "/browse",

  // Optional: add an image under /public and set its path here.
  // backgroundImage: "/images/campaigns/back-to-campus.jpg",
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
        backgroundImage: SEASONAL_BANNER.backgroundImage
          ? `linear-gradient(90deg, rgba(7, 11, 19, 0.96) 0%, rgba(7, 11, 19, 0.78) 55%, rgba(7, 11, 19, 0.30) 100%), url("${SEASONAL_BANNER.backgroundImage}")`
          : "radial-gradient(circle at 85% 35%, rgba(217, 35, 35, 0.28), transparent 30%), linear-gradient(120deg, #0B1220 0%, #111E31 58%, #18263A 100%)",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 md:block"
      >
        <span className="absolute right-8 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full border border-white/10" />
        <span className="absolute right-20 top-1/2 h-44 w-44 -translate-y-1/2 rounded-full border border-white/10" />
        <span className="absolute right-32 top-1/2 h-24 w-24 -translate-y-1/2 rounded-[28px] border border-white/10 bg-white/[0.05]" />
      </div>

      <div className="relative z-10 flex min-h-[320px] max-w-3xl flex-col items-start justify-center p-6 sm:min-h-[360px] sm:p-10 lg:p-14">
        <p className="rounded-full border border-red-300/25 bg-red-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-red-200">
          {SEASONAL_BANNER.eyebrow}
        </p>

        <h2
          id="seasonal-banner-title"
          className="mt-5 max-w-2xl text-balance text-3xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl"
        >
          {SEASONAL_BANNER.title}
        </h2>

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