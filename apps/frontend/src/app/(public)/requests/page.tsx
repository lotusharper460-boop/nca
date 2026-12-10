import { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import RequestBoard from "@/components/requests/RequestBoard";

export const metadata: Metadata = {
  title: "Requests & ISO | NCA Campus Market",
  description:
    "Post a campus request and let students around you help. Looking for a textbook, hostel gear, or a service? The NCA ISO board has you covered.",
};

export default function RequestsPage() {
  return (
    <div className="min-h-screen bg-nca-canvas">
      <section className="relative overflow-hidden border-b border-white/[0.06] bg-nca-canvas">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(29,78,216,0.16),transparent_65%)]"
        />
        <div className="hero-dots pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-6xl px-4 pb-9 pt-10 sm:px-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-300">
              <Icon name="chat" className="h-3.5 w-3.5 text-nca-red" />
              Campus ISO board · Preview
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Need something?{" "}
              <span className="text-blue-300">Just ask.</span>
            </h1>
            <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-slate-400">
              Post an ISO (in search of) request and let students on your campus
              respond. Textbooks, tech, hostel gear and services — someone nearby
              may have exactly what you need.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11.5px] text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Requests are saved on this device
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-700" />
              <span>Campus-filtered</span>
              <span className="h-1 w-1 rounded-full bg-slate-700" />
              <span>No account needed</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <a
              href="#post-request"
              className="flex items-center gap-1.5 rounded-xl bg-nca-red px-3.5 py-2 text-[12px] font-bold text-white shadow-lg shadow-nca-red/20 transition-colors hover:bg-nca-red-dark"
            >
              <Icon name="plus" className="h-3.5 w-3.5" strokeWidth={2.2} />
              Post a request
            </a>
            <Link
              href="/browse"
              className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-2 text-[12px] font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Icon name="grid" className="h-3.5 w-3.5" />
              Browse listings instead
            </Link>
            <Link
              href="/help#selling"
              className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-2 text-[12px] font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Icon name="tag" className="h-3.5 w-3.5" />
              How selling works
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <RequestBoard />
      </div>
    </div>
  );
}
