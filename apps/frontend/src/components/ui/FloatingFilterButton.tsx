"use client";

import { useEffect, useState } from "react";

export default function FloatingFilterButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const updateVisibility = () => {
      const filters = document.getElementById("browse-filters");
      setVisible(Boolean(filters && filters.getBoundingClientRect().bottom < 0));
    };
    const onScroll = () => {
      setVisible(false);
      if (timer) clearTimeout(timer);
      timer = setTimeout(updateVisibility, 180);
    };

    updateVisibility();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateVisibility);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  const openFilters = () => {
    const filters = document.getElementById("browse-filters") as HTMLDetailsElement | null;
    if (!filters) return;
    filters.open = true;
    filters.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    filters.querySelector("summary")?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={openFilters}
      aria-controls="browse-filters"
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-5 right-4 z-40 inline-flex min-h-11 items-center gap-2 rounded-full border border-blue-300/40 bg-[#152b4f] px-4 py-3 text-sm font-bold text-white shadow-xl shadow-black/40 transition-opacity duration-150 motion-reduce:transition-none sm:bottom-6 sm:right-6 ${visible ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      <svg aria-hidden="true" className="h-5 w-5 text-blue-200" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M7 12h10m-7 5h4" /></svg>
      Search &amp; filters
    </button>
  );
}
