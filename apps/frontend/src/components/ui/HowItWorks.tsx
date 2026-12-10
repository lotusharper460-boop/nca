"use client";

import Link from "next/link";
import { useEffect, useState, type FocusEvent } from "react";
import Icon, { type IconName } from "@/components/ui/Icon";

interface Step {
  number: string;
  title: string;
  short: string;
  description: string;
  detail: string;
  icon: IconName;
  iconClass: string;
}

const STEPS: Step[] = [
  {
    number: "01",
    title: "Choose your campus",
    short: "Make the marketplace local",
    description:
      "Set your university once so listings, categories and meet-up details stay relevant to where you are.",
    detail: "You can switch campus at any time from the header.",
    icon: "cap",
    iconClass: "bg-sky-400/10 text-sky-300 ring-sky-400/20",
  },
  {
    number: "02",
    title: "Find or list an item",
    short: "Search, compare, post",
    description:
      "Browse a category or post an advert in minutes. Add a clear title, price, photo and a short description.",
    detail: "Every listing shows the campus and category up front.",
    icon: "search",
    iconClass: "bg-nca-red/10 text-red-300 ring-nca-red/20",
  },
  {
    number: "03",
    title: "Agree on a meet-up",
    short: "Keep it public and local",
    description:
      "Contact the seller, ask questions and choose a busy, public spot on campus where you both feel comfortable.",
    detail: "Keep conversations on the platform until you meet.",
    icon: "chat",
    iconClass: "bg-amber-400/10 text-amber-300 ring-amber-400/20",
  },
  {
    number: "04",
    title: "Inspect, then pay",
    short: "Check before money moves",
    description:
      "Inspect the item in person and only pay once you are satisfied. A campus meet-up means no delivery is needed.",
    detail: "If something feels off, walk away. Safety comes first.",
    icon: "shield",
    iconClass: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/20",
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

export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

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
      setActive((current) => (current + 1) % STEPS.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [autoPaused]);

  const goTo = (index: number) => {
    setActive(index);
    setUserPaused(true);
  };

  const step = (offset: number) => {
    setActive((current) => (current + offset + STEPS.length) % STEPS.length);
    setUserPaused(true);
  };

  const onTrackBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setInteracting(false);
    }
  };

  return (
    <section id="how-it-works" className="scroll-mt-24 py-10">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-300">
            How it works
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
            Campus trade, step by step.
          </h2>
          <p className="mt-2 max-w-xl text-[12.5px] leading-relaxed text-slate-400">
            A simple, local flow built around the way students actually buy and
            sell on campus.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/browse"
            className="rounded-xl bg-nca-red px-3.5 py-2 text-[12px] font-bold text-white shadow-[0_2px_14px_rgba(217,35,35,0.25)] transition-colors hover:bg-nca-red-dark"
          >
            Start browsing
          </Link>
          <Link
            href="/seller"
            className="rounded-xl border border-nca-red/40 bg-nca-red/10 px-3.5 py-2 text-[12px] font-bold text-red-200 transition-colors hover:border-nca-red/60 hover:bg-nca-red/15 hover:text-white"
          >
            Post an ad
          </Link>
        </div>
      </div>

      <div
        className="overflow-hidden rounded-3xl border border-white/10 bg-nca-card"
        onMouseEnter={() => setInteracting(true)}
        onMouseLeave={() => setInteracting(false)}
      >
        <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="border-b border-white/10 p-4 sm:p-5 lg:border-b-0 lg:border-r">
            <ol
              className="space-y-2"
              onFocusCapture={() => setInteracting(true)}
              onBlurCapture={onTrackBlur}
            >
              {STEPS.map((item, index) => {
                const isActive = index === active;

                return (
                  <li key={item.title}>
                    <button
                      type="button"
                      onClick={() => goTo(index)}
                      aria-current={isActive ? "step" : undefined}
                      className={`group flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition-colors ${
                        isActive
                          ? "border-nca-red/40 bg-nca-red/[0.06]"
                          : "border-white/[0.06] bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]"
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[11px] font-bold tabular-nums ring-1 transition-colors ${
                          isActive
                            ? "bg-nca-red text-white ring-nca-red/30"
                            : "bg-white/[0.04] text-slate-400 ring-white/10"
                        }`}
                      >
                        {item.number}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block text-[12.5px] font-semibold leading-snug ${
                            isActive ? "text-white" : "text-slate-200"
                          }`}
                        >
                          {item.title}
                        </span>
                        <span className="mt-0.5 block truncate text-[10.5px] text-slate-500">
                          {item.short}
                        </span>
                      </span>
                      <Icon
                        name="chevronRight"
                        className={`h-4 w-4 shrink-0 transition-colors ${
                          isActive
                            ? "text-red-300"
                            : "text-slate-600 group-hover:text-slate-400"
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="mt-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                {STEPS.map((item, index) => (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Show step ${item.number}: ${item.title}`}
                    aria-current={index === active ? "true" : undefined}
                    className={`h-1.5 rounded-full transition-all ${
                      index === active
                        ? "w-6 bg-nca-red"
                        : "w-1.5 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>

              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() => setUserPaused((value) => !value)}
                  aria-label={userPaused ? "Play the steps" : "Pause the steps"}
                  aria-pressed={userPaused}
                  className="flex h-8 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 text-[10.5px] font-semibold text-slate-400 transition-colors hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
                >
                  <PlayPauseIcon paused={userPaused} />
                  {userPaused ? "Play" : "Pause"}
                </button>
              )}
            </div>
          </div>

          <div
            className="relative overflow-hidden bg-[radial-gradient(circle_at_75%_20%,rgba(37,99,235,0.14),transparent_58%)]"
            onFocusCapture={() => setInteracting(true)}
            onBlurCapture={onTrackBlur}
          >
            <div
              className="flex min-h-[320px] transition-transform duration-500 ease-out sm:min-h-[300px]"
              style={{ transform: `translateX(-${active * 100}%)` }}
            >
              {STEPS.map((item, index) => {
                const isActive = index === active;

                return (
                  <article
                    key={item.title}
                    aria-hidden={!isActive}
                    className="relative w-full shrink-0 p-5 sm:p-7"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 top-3 text-[76px] font-extrabold leading-none tracking-[-0.08em] text-white/[0.035] sm:right-6 sm:text-[96px]"
                    >
                      {item.number}
                    </span>

                    <div className="relative">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${item.iconClass}`}
                      >
                        <Icon name={item.icon} className="h-6 w-6" />
                      </span>

                      <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                        Step {item.number}
                      </p>
                      <h3 className="mt-1 text-[22px] font-bold leading-tight tracking-[-0.02em] text-white sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 max-w-md text-[13px] leading-relaxed text-slate-400">
                        {item.description}
                      </p>
                      <p className="mt-4 flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                        <Icon name="check" className="h-3.5 w-3.5 text-emerald-400" />
                        {item.detail}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-[11.5px] text-slate-400">
            <Icon name="shield" className="h-4 w-4 shrink-0 text-emerald-400" />
            Meet in public campus areas. Never send money before you have seen
            the item.
          </p>
          <div className="flex items-center gap-2">
            <Link
              href="/help#safety"
              className="mr-1 text-[11.5px] font-semibold text-red-300 transition-colors hover:text-red-200"
            >
              Safety tips →
            </Link>
            <ArrowButton
              label="Previous step"
              direction="previous"
              onClick={() => step(-1)}
            />
            <ArrowButton
              label="Next step"
              direction="next"
              onClick={() => step(1)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
