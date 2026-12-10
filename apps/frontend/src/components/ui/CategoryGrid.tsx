"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ALL_CAMPUSES } from "@/lib/campuses";
import { CATEGORIES, type CategoryArt } from "@/lib/categories";
import { useCampus } from "@/lib/use-campus";

interface CategoryGridProps {
  items?: { categoryName: string; campusName?: string }[];
}

function CategoryIllustration({ type }: { type: CategoryArt }) {
  const prefix = `category-${type}`;
  const blue = `url(#${prefix}-blue)`;
  const red = `url(#${prefix}-red)`;
  const white = `url(#${prefix}-white)`;
  const dark = `url(#${prefix}-dark)`;
  const shadow = `url(#${prefix}-shadow)`;

  let artwork: ReactNode;

  switch (type) {
    case "phone":
      artwork = (
        <g filter={shadow}>
          <rect x="31" y="11" width="34" height="72" rx="10" fill={dark} stroke="#fff" strokeWidth="2" />
          <rect x="35" y="16" width="26" height="59" rx="6" fill={blue} />
          <rect x="40" y="23" width="16" height="7" rx="3.5" fill={white} />
          <rect x="39" y="36" width="18" height="22" rx="4" fill="#10213D" fillOpacity="0.72" />
          <path d="M43 42h10M43 48h7" stroke="#fff" strokeLinecap="round" strokeWidth="2" />
          <path d="M43 54h4" stroke="#F87171" strokeLinecap="round" strokeWidth="2.5" />
          <circle cx="48" cy="78" r="2" fill="#fff" />
        </g>
      );
      break;
    case "fashion":
      artwork = (
        <g filter={shadow}>
          <path d="M35 34v-6a13 13 0 0 1 26 0v6" stroke="#F8FAFC" strokeLinecap="round" strokeWidth="5" />
          <rect x="25" y="30" width="46" height="52" rx="14" fill={blue} stroke="#fff" strokeOpacity="0.8" strokeWidth="2" />
          <path d="M28 41c8-6 31-6 40 0v9H28v-9Z" fill={red} />
          <rect x="34" y="52" width="28" height="21" rx="8" fill={dark} />
          <path d="M38 58h20M38 64h14" stroke="#BFDBFE" strokeLinecap="round" strokeWidth="2" />
          <circle cx="48" cy="47" r="2" fill="#fff" />
        </g>
      );
      break;
    case "food":
      artwork = (
        <g filter={shadow}>
          <path d="M28 40h40l-5 39H33l-5-39Z" fill={blue} stroke="#fff" strokeWidth="2" />
          <path d="M37 40v-5a11 11 0 0 1 22 0v5" stroke="#F8FAFC" strokeLinecap="round" strokeWidth="4" />
          <circle cx="43" cy="55" r="9" fill={red} />
          <path d="M43 46c1-4 4-5 7-5-1 4-3 6-7 6" fill="#60A5FA" />
          <path d="M43 52v7" stroke="#fff" strokeLinecap="round" strokeWidth="1.7" />
          <rect x="55" y="50" width="9" height="19" rx="2" fill={white} />
          <path d="M57 55h5M57 60h5" stroke="#2563EB" strokeLinecap="round" strokeWidth="1.5" />
        </g>
      );
      break;
    case "books":
      artwork = (
        <g filter={shadow}>
          <path d="M19 34h24c5 0 9 3 9 8v37c-3-5-7-8-12-8H19V34Z" fill={blue} stroke="#fff" strokeWidth="2" />
          <path d="M77 34H53c-5 0-9 3-9 8v37c3-5 7-8 12-8h21V34Z" fill={red} stroke="#fff" strokeWidth="2" />
          <path d="M24 40h17c3 0 5 1 7 3v28c-3-3-6-4-10-4H24V40ZM72 40H55c-3 0-5 1-7 3v28c3-3 6-4 10-4h14V40Z" fill={white} />
          <path d="M48 43v28M29 47h11M29 53h11M56 47h11M56 53h11" stroke="#3B475B" strokeLinecap="round" strokeWidth="1.8" />
          <path d="M61 40v11l-3-2-3 2V40" fill="#EF4444" />
        </g>
      );
      break;
    case "accommodation":
      artwork = (
        <g filter={shadow}>
          <path d="m19 44 29-24 29 24" fill={red} stroke="#fff" strokeLinejoin="round" strokeWidth="3" />
          <rect x="26" y="42" width="44" height="39" rx="5" fill={white} />
          <path d="M22 44 48 23l26 21" stroke={blue} strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          <rect x="32" y="50" width="10" height="11" rx="2" fill={blue} />
          <rect x="54" y="50" width="10" height="11" rx="2" fill={blue} />
          <path d="M43 81V64h11v17" fill={dark} />
          <circle cx="51" cy="72" r="1" fill="#fff" />
        </g>
      );
      break;
    case "appliances":
      artwork = (
        <g filter={shadow}>
          <rect x="29" y="12" width="38" height="70" rx="9" fill={white} stroke="#fff" strokeWidth="2" />
          <path d="M32 21a5 5 0 0 1 5-5h22a5 5 0 0 1 5 5v26H32V21Z" fill={blue} />
          <path d="M32 50h32v24a5 5 0 0 1-5 5H37a5 5 0 0 1-5-5V50Z" fill="#E2E8F0" />
          <path d="M57 27v12M57 57v11" stroke="#1E293B" strokeLinecap="round" strokeWidth="3" />
          <circle cx="38" cy="25" r="2" fill="#EF4444" />
          <path d="M33 48h30" stroke="#0F172A" strokeOpacity="0.35" strokeWidth="1.5" />
        </g>
      );
      break;
    case "beauty":
      artwork = (
        <g filter={shadow}>
          <rect x="23" y="48" width="26" height="31" rx="7" fill={blue} stroke="#fff" strokeWidth="1.5" />
          <rect x="29" y="39" width="14" height="10" rx="3" fill={red} />
          <rect x="32" y="31" width="8" height="9" rx="2" fill={dark} />
          <rect x="27" y="57" width="18" height="12" rx="3" fill={white} />
          <path d="M31 62h10" stroke="#DC2626" strokeLinecap="round" strokeWidth="2" />
          <rect x="55" y="45" width="22" height="34" rx="8" fill={red} stroke="#fff" strokeWidth="1.5" />
          <rect x="53" y="39" width="26" height="9" rx="3" fill={white} />
          <rect x="60" y="55" width="12" height="13" rx="3" fill={blue} />
          <path d="m70 22 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="#fff" />
        </g>
      );
      break;
    case "services":
      artwork = (
        <g filter={shadow}>
          <path d="M25 50v-9a23 23 0 0 1 46 0v9" stroke={blue} strokeLinecap="round" strokeWidth="8" />
          <rect x="20" y="44" width="14" height="23" rx="7" fill={red} stroke="#fff" strokeWidth="2" />
          <rect x="62" y="44" width="14" height="23" rx="7" fill={blue} stroke="#fff" strokeWidth="2" />
          <path d="M69 64c0 9-7 13-16 13h-4" stroke="#F8FAFC" strokeLinecap="round" strokeWidth="3" />
          <circle cx="46" cy="77" r="4" fill={red} stroke="#fff" strokeWidth="1.5" />
          <path d="M54 21h25a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6h-9l-7 5v-5h-9a6 6 0 0 1-6-6V27a6 6 0 0 1 6-6Z" fill={white} stroke="#fff" strokeWidth="1.5" />
          <path d="M65 29a4 4 0 0 1 8 0c0 3-4 3-4 6M69 39h.01" stroke="#DC2626" strokeLinecap="round" strokeWidth="2.5" />
        </g>
      );
      break;
  }

  return (
    <svg
      aria-hidden="true"
      className="h-16 w-16 overflow-visible"
      fill="none"
      viewBox="0 0 96 96"
    >
      <defs>
        <linearGradient id={`${prefix}-blue`} x1="19" y1="12" x2="77" y2="82" gradientUnits="userSpaceOnUse">
          <stop stopColor="#60A5FA" />
          <stop offset="1" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={`${prefix}-red`} x1="26" y1="18" x2="70" y2="82" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FB7185" />
          <stop offset="1" stopColor="#DC2626" />
        </linearGradient>
        <linearGradient id={`${prefix}-white`} x1="30" y1="20" x2="67" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#CBD5E1" />
        </linearGradient>
        <linearGradient id={`${prefix}-dark`} x1="32" y1="10" x2="66" y2="82" gradientUnits="userSpaceOnUse">
          <stop stopColor="#475569" />
          <stop offset="1" stopColor="#111827" />
        </linearGradient>
        <filter id={`${prefix}-shadow`} x="-25%" y="-20%" width="150%" height="165%">
          <feDropShadow dx="0" dy="4" floodColor="#000000" floodOpacity="0.38" stdDeviation="3" />
        </filter>
      </defs>
      <ellipse cx="48" cy="84" rx="25" ry="4" fill="#020617" fillOpacity="0.42" />
      {artwork}
    </svg>
  );
}

export default function CategoryGrid({ items = [] }: CategoryGridProps) {
  const { campus } = useCampus();
  const isAllCampuses = campus === ALL_CAMPUSES;

  return (
    <section className="py-12">
      <div className="mb-7 flex items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-300">
            Find what you need
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
            Browse by category
          </h2>
        </div>
        <Link
          href="/categories"
          className="shrink-0 text-[12px] font-semibold text-red-300 transition-colors hover:text-red-200"
        >
          All categories →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
        {CATEGORIES.map((category) => {
          const count = items.filter(
            (item) =>
              item.categoryName === category.name &&
              (isAllCampuses || !item.campusName || item.campusName === campus),
          ).length;
          const params = new URLSearchParams({ category: category.name });
          if (!isAllCampuses) params.set("campus", campus);

          return (
            <Link
              key={category.name}
              href={`/browse?${params.toString()}`}
              className={`group relative flex items-center gap-3 overflow-hidden rounded-2xl border ${category.theme.border} bg-nca-card p-3.5 pl-4 transition-colors ${category.theme.hoverBorder} hover:bg-white/[0.035] sm:p-4 sm:pl-5`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-y-4 left-0 w-[3px] rounded-r-full ${category.theme.bar} opacity-80 transition-opacity group-hover:opacity-100`}
              />
              <span
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${category.theme.bg} ring-1 ${category.theme.ring} transition-transform duration-300 group-hover:scale-[1.04]`}
              >
                <CategoryIllustration type={category.art} />
              </span>
              <span className="min-w-0">
                <span className="block text-[12.5px] font-semibold leading-snug text-slate-100 group-hover:text-white sm:text-[13.5px]">
                  {category.name}
                </span>
                <span
                  className={`mt-1 block text-[10.5px] ${
                    count > 0 ? category.theme.text : "text-slate-400"
                  }`}
                >
                  {count > 0
                    ? `${count} live ${count === 1 ? "listing" : "listings"}`
                    : "No listings yet"}
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
