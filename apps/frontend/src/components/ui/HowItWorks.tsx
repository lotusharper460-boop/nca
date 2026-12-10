"use client";

import Link from "next/link";
import Icon, { type IconName } from "@/components/ui/Icon";
import { ALL_CAMPUSES } from "@/lib/campuses";
import { useCampus } from "@/lib/use-campus";

const STEPS: { title: string; description: string; icon: IconName; iconClass: string }[] = [
  {
    title: "Choose your campus",
    description: "Select your university to discover listings from your campus community.",
    icon: "cap",
    iconClass: "bg-sky-400/10 text-sky-300 ring-sky-400/20",
  },
  {
    title: "Find or list an item",
    description: "Browse what you need, or post an advert with clear photos and a price.",
    icon: "search",
    iconClass: "bg-red-400/10 text-red-300 ring-red-400/20",
  },
  {
    title: "Arrange a meet-up",
    description: "Ask questions and agree to meet in a busy, public place on campus.",
    icon: "chat",
    iconClass: "bg-amber-400/10 text-amber-300 ring-amber-400/20",
  },
  {
    title: "Inspect, then pay",
    description: "Check the item in person and only pay when you’re happy with it.",
    icon: "shield",
    iconClass: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/20",
  },
];

export default function HowItWorks() {
  const { campus } = useCampus();
  const browseHref = campus === ALL_CAMPUSES
    ? "/browse"
    : `/browse?${new URLSearchParams({ campus })}`;

  return (
    <section id="how-it-works" aria-labelledby="how-it-works-title" className="scroll-mt-24 py-12 sm:py-16">
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-300">How it works</p>
          <h2 id="how-it-works-title" className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">Campus trade, made simple.</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">From finding a great deal to meeting up safely, here’s how to get started.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={browseHref} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-nca-red px-5 text-sm font-bold text-white transition-colors hover:bg-nca-red-dark">
            Start browsing <span aria-hidden="true">→</span>
          </Link>
          <Link href="/seller" className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/20 px-5 text-sm font-bold text-slate-100 transition-colors hover:border-white/40 hover:bg-white/5">
            Post an ad
          </Link>
        </div>
      </div>

      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, index) => (
          <li key={step.title} className="relative overflow-hidden rounded-2xl border border-white/10 bg-nca-card p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <span aria-hidden="true" className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${step.iconClass}`}>
                <Icon name={step.icon} className="h-6 w-6" />
              </span>
              <span className="text-xs font-bold tracking-[0.12em] text-slate-400">STEP {String(index + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="mt-6 text-base font-bold text-white">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.description}</p>
          </li>
        ))}
      </ol>

      <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.06] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="flex items-start gap-3">
          <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
          <p className="text-sm leading-relaxed text-slate-200"><strong className="font-semibold text-white">Your safety comes first.</strong> Meet in public and inspect the item before paying.</p>
        </div>
        <Link href="/help#safety" className="ml-8 inline-flex min-h-11 shrink-0 items-center text-sm font-semibold text-emerald-300 hover:text-emerald-200 sm:ml-0">
          Read safety tips <span aria-hidden="true" className="ml-2">→</span>
        </Link>
      </div>
    </section>
  );
}
