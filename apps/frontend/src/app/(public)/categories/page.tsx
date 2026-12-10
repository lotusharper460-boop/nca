import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { CATEGORIES } from "@/lib/categories";

export const metadata: Metadata = {
  title: "Categories | NCA Campus Market",
  description:
    "Browse every category on NCA Campus Market: textbooks, electronics, accommodation, fashion, services, food, appliances, and beauty.",
};

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-nca-canvas">
      <section className="border-b border-white/[0.06]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
          <nav aria-label="Breadcrumb" className="text-[11px] text-slate-400">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-1.5 text-slate-600">/</span>
            <span className="text-slate-300">Categories</span>
          </nav>
          <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.18em] text-blue-300">
            The whole marketplace
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Browse categories
          </h1>
          <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-slate-400">
            Find what you need across Nigerian campuses, from textbooks and tech
            to hostel essentials and student services.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href="/browse"
              className="rounded-xl bg-nca-red px-4 py-2 text-[12px] font-bold text-white transition-colors hover:bg-nca-red-dark"
            >
              Browse all listings
            </Link>
            <Link
              href="/requests"
              className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-[12px] font-semibold text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white"
            >
              Post a request
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => (
            <Link
              key={category.name}
              href={`/browse?category=${encodeURIComponent(category.name)}`}
              className="group flex flex-col rounded-2xl border border-white/10 bg-nca-card p-5 transition-colors hover:border-blue-400/40 hover:bg-white/[0.035]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300 ring-1 ring-blue-400/15">
                  <Icon name={category.icon} className="h-5 w-5" />
                </span>
                <Icon
                  name="arrowRight"
                  className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-300"
                />
              </div>
              <h2 className="mt-4 text-[15px] font-semibold text-white">
                {category.name}
              </h2>
              <p className="mt-1 flex-1 text-[12px] leading-relaxed text-slate-400">
                {category.description}
              </p>
              <p className="mt-4 text-[11px] font-semibold text-blue-300">
                Explore {category.short.toLowerCase()} →
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
