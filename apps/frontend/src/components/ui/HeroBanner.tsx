"use client";

import Link from "next/link";
import {
  useEffect,
  useState,
  type FocusEvent,
} from "react";
import Icon, { type IconName } from "@/components/ui/Icon";
import { ALL_CAMPUSES } from "@/lib/campuses";
import { CATEGORIES, type MarketplaceCategory } from "@/lib/categories";
import { useCampus } from "@/lib/use-campus";

interface Slide {
  category: MarketplaceCategory;
  title: string;
  body: string;
  tags: [string, string, string];
  floats: [string, string];
  artwork: IconName;
}

const SLIDES: Slide[] = [
  {
    category: CATEGORIES[0],
    title: "Everything for the semester.",
    body: "Core texts, past questions and study gear from students on your campus.",
    tags: ["Core texts", "Past questions", "Study gear"],
    floats: ["Semester ready", "On campus"],
    artwork: "book",
  },
  {
    category: CATEGORIES[2],
    title: "Make your room feel like home.",
    body: "Hostel finds, furniture and small appliances from students nearby.",
    tags: ["Hostel finds", "Furniture", "Appliances"],
    floats: ["Move-in ready", "Near you"],
    artwork: "home",
  },
  {
    category: CATEGORIES[1],
    title: "Upgrade your campus setup.",
    body: "Laptops, audio and everyday tech, listed by students around you.",
    tags: ["Laptops", "Audio", "Chargers"],
    floats: ["Plug in", "On campus"],
    artwork: "laptop",
  },
  {
    category: CATEGORIES[4],
    title: "Get it done on campus.",
    body: "Printing, design, tutoring and repairs from students with the skills.",
    tags: ["Printing", "Design", "Tutoring"],
    floats: ["Student-led", "Near you"],
    artwork: "sparkles",
  },
];

function PlayPauseIcon({ paused }: { paused: boolean }) {
  if (paused) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
        <path d="M8 5.5v13l10-6.5-10-6.5Z" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
      <rect x="7" y="5" width="3.5" height="14" rx="1" />
      <rect x="13.5" y="5" width="3.5" height="14" rx="1" />
    </svg>
  );
}

function ArrowButton({
  label,
  direction,
  onClick,
}: {
  label: string;
  direction: "previous" | "next";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
    >
      <Icon
        name="chevronRight"
        className={`h-4 w-4 ${direction === "previous" ? "rotate-180" : ""}`}
      />
    </button>
  );
}

export default function HeroBanner() {
  const { campus } = useCampus();
  const [active, setActive] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const isAllCampuses = campus === ALL_CAMPUSES;
  const autoPaused = userPaused || interacting || reducedMotion;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (autoPaused) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % SLIDES.length);
    }, 5400);
    return () => window.clearInterval(timer);
  }, [autoPaused]);

  const browseHref = (categoryName: string) => {
    const params = new URLSearchParams({ category: categoryName });
    if (!isAllCampuses) params.set("campus", campus);
    return `/browse?${params.toString()}`;
  };

  const goTo = (index: number) => {
    setActive(index);
    setUserPaused(true);
  };

  const step = (offset: number) => {
    setActive((current) => (current + offset + SLIDES.length) % SLIDES.length);
    setUserPaused(true);
  };

  const onTrackBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setInteracting(false);
    }
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
    >
      <div className="relative rounded-[26px] border border-white/10 bg-[#0B1220] p-3 shadow-2xl shadow-black/40">
        <div className="flex items-center justify-between px-1 pb-2.5 pt-0.5">
          <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Campus picks
          </span>
          <span className="text-[10px] font-medium text-slate-500">
            Student finds
          </span>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Campus category highlights"
          className="overflow-hidden rounded-2xl"
          onFocusCapture={() => setInteracting(true)}
          onBlurCapture={onTrackBlur}
        >
          <div
            className="flex h-[442px] transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${active * 100}%)` }}
          >
            {SLIDES.map((slide, index) => {
              const theme = slide.category.theme;
              const isActive = index === active;

              return (
                <article
                  key={slide.category.name}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${SLIDES.length}: ${slide.title}`}
                  aria-hidden={!isActive}
                  className="relative h-full w-full shrink-0 overflow-hidden border border-white/[0.06] bg-[#0A1324]"
                >
                  <div
                    aria-hidden="true"
                    className={`absolute -right-16 -top-20 h-56 w-56 rounded-full ${theme.glow} blur-3xl`}
                  />
                  <div
                    aria-hidden="true"
                    className="hero-dots absolute inset-0 opacity-20"
                  />

                  <div className="relative flex h-full flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border ${theme.border} ${theme.bg} px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.13em] ${theme.text}`}
                      >
                        <Icon name={slide.category.icon} className="h-3 w-3" />
                        {slide.category.short}
                      </span>
                      <span className="text-[10px] font-medium tabular-nums text-slate-500">
                        {String(index + 1).padStart(2, "0")} /{" "}
                        {String(SLIDES.length).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="relative my-5 flex flex-1 items-center justify-center">
                      <span
                        aria-hidden="true"
                        className={`absolute h-52 w-52 rounded-full border ${theme.border} opacity-40`}
                      />
                      <span
                        aria-hidden="true"
                        className={`absolute h-40 w-40 rounded-full border ${theme.border} opacity-30`}
                      />
                      <span
                        aria-hidden="true"
                        className={`absolute h-28 w-28 rounded-full ${theme.glow} blur-2xl`}
                      />
                      <span
                        aria-hidden="true"
                        className={`relative flex h-24 w-24 items-center justify-center rounded-[28px] border ${theme.border} ${theme.bg} shadow-2xl shadow-black/40`}
                      >
                        <Icon
                          name={slide.artwork}
                          className={`h-12 w-12 ${theme.text}`}
                          strokeWidth={1.4}
                        />
                      </span>
                      <span className="absolute -left-1 top-0 rounded-full border border-white/10 bg-[#0B1220]/90 px-2.5 py-1 text-[9.5px] font-semibold text-slate-300 shadow-lg shadow-black/25">
                        {slide.floats[0]}
                      </span>
                      <span className="absolute -right-1 bottom-2 rounded-full border border-white/10 bg-[#0B1220]/90 px-2.5 py-1 text-[9.5px] font-semibold text-slate-300 shadow-lg shadow-black/25">
                        {slide.floats[1]}
                      </span>
                    </div>

                    <div>
                      <h2 className="text-balance text-[25px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
                        {slide.title}
                      </h2>
                      <p className="mt-2 text-[12px] leading-relaxed text-slate-400">
                        {slide.body}
                      </p>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {slide.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[9.5px] text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={browseHref(slide.category.name)}
                      tabIndex={isActive ? 0 : -1}
                      className="mt-4 flex h-10 items-center justify-center gap-2 rounded-xl bg-nca-red px-4 text-[12px] font-bold text-white shadow-[0_2px_14px_rgba(217,35,35,0.25)] transition-colors hover:bg-nca-red-dark active:scale-[0.99]"
                    >
                      Browse {slide.category.short}
                      <Icon name="arrowRight" className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-1.5">
            {SLIDES.map((slide, index) => (
              <button
                key={slide.category.name}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Show ${slide.category.name} slide`}
                aria-current={index === active ? "true" : undefined}
                className={`h-1.5 rounded-full transition-all ${
                  index === active
                    ? "w-6 bg-nca-red"
                    : "w-1.5 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            {!reducedMotion && (
              <button
                type="button"
                onClick={() => setUserPaused((value) => !value)}
                aria-label={userPaused ? "Play category carousel" : "Pause category carousel"}
                aria-pressed={userPaused}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
              >
                <PlayPauseIcon paused={userPaused} />
              </button>
            )}
            <ArrowButton
              label="Previous category"
              direction="previous"
              onClick={() => step(-1)}
            />
            <ArrowButton
              label="Next category"
              direction="next"
              onClick={() => step(1)}
            />
          </div>
        </div>

        <div className="mt-2.5 flex items-center gap-2.5 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.05] p-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300">
            <Icon name="shield" className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-[12px] font-semibold text-white">
              Buy nearby. Meet on campus.
            </p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-slate-400">
              Inspect items before paying. No delivery needed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
