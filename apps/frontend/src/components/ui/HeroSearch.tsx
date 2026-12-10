"use client";

import Icon from "./Icon";

export default function HeroSearch() {
  return (
    <form
      action="/browse"
      method="get"
      role="search"
      className="mx-auto w-full max-w-2xl rounded-2xl bg-white p-2 shadow-[0_24px_60px_-18px_rgba(2,6,23,0.85)] ring-1 ring-black/5 transition-all duration-200 focus-within:ring-2 focus-within:ring-blue-500/50 sm:rounded-[20px]"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl px-3">
          <Icon name="search" className="h-5 w-5 shrink-0 text-slate-400" />
          <label htmlFor="hero-search" className="sr-only">
            Search campus listings
          </label>
          <input
            id="hero-search"
            type="text"
            name="q"
            autoComplete="off"
            spellCheck={false}
            placeholder="Search textbooks, laptops, hostel gear..."
            className="h-12 w-full min-w-0 border-none bg-transparent px-0 text-[14px] text-slate-900 shadow-none outline-none placeholder:text-slate-400 focus:border-none focus:shadow-none focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 sm:text-[15px]"
          />
        </div>

        <button
          type="submit"
          className="flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-red-500 px-6 text-sm font-bold text-white shadow-lg shadow-red-900/25 transition-all hover:from-red-700 hover:to-red-600 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-red-400 sm:w-auto sm:px-7"
        >
          Search
          <Icon name="arrowRight" className="h-4 w-4" strokeWidth={2.2} />
        </button>
      </div>
    </form>
  );
}
