import Link from "next/link";
import Icon from "./Icon";

interface StatsSectionProps {
  listingCount: number;
  campusCount: number;
  freeListingLimit: number;
}

/**
 * Honest marketplace signals derived from the live response and configuration.
 * No fabricated community numbers are shown.
 */
export default function StatsSection({
  listingCount,
  campusCount,
  freeListingLimit,
}: StatsSectionProps) {
  const signals = [
    {
      label: "Live listings",
      value: listingCount.toLocaleString("en-NG"),
      note: "Visible campus adverts",
      icon: "tag" as const,
    },
    {
      label: "Pilot campuses",
      value: campusCount.toLocaleString("en-NG"),
      note: "Nigerian institutions",
      icon: "cap" as const,
    },
    {
      label: "Free listings",
      value: String(freeListingLimit),
      note: "Per seller to start",
      icon: "plus" as const,
    },
    {
      label: "Campus meet-ups",
      value: "Local",
      note: "Inspect before paying",
      icon: "pin" as const,
    },
  ];

  return (
    <section className="py-12">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-300">
            Built for campus trade
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
            Marketplace at a glance
          </h2>
        </div>
        <Link
          href="/help"
          className="text-[12px] font-semibold text-blue-300 hover:text-blue-200"
        >
          How NCA works →
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {signals.map((signal) => (
          <div
            key={signal.label}
            className="rounded-2xl border border-white/10 bg-nca-card p-4"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.05] text-slate-400">
                <Icon name={signal.icon} className="h-4 w-4" />
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                {signal.label}
              </span>
            </div>
            <p className="mt-3 text-2xl font-bold tracking-tight text-white">
              {signal.value}
            </p>
            <p className="mt-1 text-[11px] text-slate-400">{signal.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
