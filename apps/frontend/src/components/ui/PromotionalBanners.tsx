import Link from "next/link";
import Icon, { type IconName } from "./Icon";

const STEPS: {
  number: string;
  title: string;
  description: string;
  icon: IconName;
}[] = [
  {
    number: "01",
    title: "Find something nearby",
    description:
      "Search by category or campus and compare listings from students around you.",
    icon: "search",
  },
  {
    number: "02",
    title: "Agree on a meet-up",
    description:
      "Contact the seller, ask questions, and choose a busy spot on campus.",
    icon: "pin",
  },
  {
    number: "03",
    title: "Inspect before paying",
    description:
      "Check the item in person and only pay when you are satisfied.",
    icon: "shield",
  },
];

export function PromotionalBanners() {
  return (
    <section className="py-12">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-300">
            Simple and local
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
            How campus trading works
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/browse"
            className="rounded-xl bg-nca-red px-3.5 py-2 text-[12px] font-bold text-white transition-colors hover:bg-nca-red-dark"
          >
            Start browsing
          </Link>
          <Link
            href="/requests"
            className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[12px] font-semibold text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            Post a request
          </Link>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {STEPS.map((step) => (
          <div
            key={step.number}
            className="rounded-2xl border border-white/10 bg-nca-card p-5"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300 ring-1 ring-blue-400/15">
                <Icon name={step.icon} className="h-5 w-5" />
              </span>
              <span className="text-[11px] font-bold tracking-[0.18em] text-slate-500">
                {step.number}
              </span>
            </div>
            <h3 className="mt-4 text-[14px] font-semibold text-white">{step.title}</h3>
            <p className="mt-1.5 text-[12px] leading-relaxed text-slate-400">
              {step.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
        <p className="flex items-center gap-2 text-[11.5px] text-slate-400">
          <Icon name="shield" className="h-4 w-4 shrink-0 text-emerald-400" />
          Meet in public campus areas. Never send money to someone you have not met.
        </p>
        <Link
          href="/help#safety"
          className="text-[11.5px] font-semibold text-blue-300 hover:text-blue-200"
        >
          Read safety tips →
        </Link>
      </div>
    </section>
  );
}
