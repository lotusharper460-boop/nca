"use client";

import Link from "next/link";
import Image from "next/image";
import { CATEGORIES, type CategoryArt } from "@/lib/categories";
import { ALL_CAMPUSES } from "@/lib/campuses";
import { useCampus } from "@/lib/use-campus";

const CATEGORY_IMAGES: Record<CategoryArt, string> = {
  books: "/images/categories/books.jpg",
  phone: "/images/categories/electronics.jpg",
  accommodation: "/images/categories/housing.jpg",
  fashion: "/images/categories/fashion.jpg",
  services: "/images/categories/services.jpg",
  food: "/images/categories/food.jpg",
  appliances: "/images/categories/appliances.jpg",
  beauty: "/images/categories/beauty.jpg",
};

export default function CategoryDirectory() {
  const { campus } = useCampus();
  const campusParam = campus === ALL_CAMPUSES ? "" : campus;
  const browseHref = campusParam ? `/browse?${new URLSearchParams({ campus: campusParam })}` : "/browse";

  return <div className="category-page bg-nca-canvas">
    <section className="border-b border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-400"><Link href="/" className="hover:text-white">Home</Link><span aria-hidden="true" className="mx-2">/</span><span aria-current="page" className="text-slate-300">Categories</span></nav>
        <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div><h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Browse categories</h1><p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">Find what you need across Nigerian campuses, from textbooks and tech to hostel essentials and student services.</p></div>
          <div className="flex flex-wrap gap-2"><Link href={browseHref} className="inline-flex min-h-11 items-center justify-center rounded-xl bg-nca-red px-4 text-sm font-bold text-white hover:bg-nca-red-dark active:scale-[0.99]">Browse all listings</Link><Link href="/requests" className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/15 px-4 text-sm font-semibold text-slate-200 hover:bg-white/5 active:bg-white/10">Post a request</Link></div>
        </div>
      </div>
    </section>
    <section aria-label="Marketplace categories" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:pb-8">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
        {CATEGORIES.map((category, index) => {
          const params = new URLSearchParams({ category: category.name });
          if (campusParam) params.set("campus", campusParam);
          const centered = CATEGORIES.length % 3 === 2 && index === CATEGORIES.length - 2 ? "lg:col-start-2" : CATEGORIES.length % 3 === 1 && index === CATEGORIES.length - 1 ? "lg:col-start-3" : "";
          return <Link key={category.name} href={`/browse?${params}`} className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-nca-card transition-colors hover:border-white/30 hover:bg-white/[0.045] active:bg-white/[0.08] motion-reduce:transition-none lg:col-span-2 ${centered}`}>
            <div className="relative h-32 w-full overflow-hidden bg-slate-800 sm:h-36">
              <Image src={CATEGORY_IMAGES[category.art]} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-1 flex-col p-4 sm:p-5">
              <h2 className="text-base font-bold leading-snug text-white">{category.name}</h2>
              <p className="mt-1 flex-1 text-sm leading-relaxed text-slate-300">{category.description}</p>
              <span className="mt-3 text-xs font-semibold text-blue-300">Explore {category.short.toLowerCase()} <span aria-hidden="true">→</span></span>
            </div>
          </Link>;
        })}
      </div>
    </section>
  </div>;
}
