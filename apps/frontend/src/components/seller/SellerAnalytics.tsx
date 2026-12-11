"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useSellerListings } from "@/lib/use-seller-listings";

const periods = [7, 30, 90] as const;
const distributions: Record<number, number[]> = {
  7: [10, 12, 9, 17, 13, 18, 21],
  30: [8, 12, 13, 16, 14, 18, 19],
  90: [7, 9, 13, 14, 16, 19, 22],
};

export default function SellerAnalytics({ compact = false }: { compact?: boolean }) {
  const [period, setPeriod] = useState<7 | 30 | 90>(7);
  const [comparison, setComparison] = useState<"views" | "clicks">("views");
  const reduceMotion = useReducedMotion();
  const gradientId = `seller-graph-${useId().replace(/:/g, "")}`;
  const clipId = `${gradientId}-reveal`;
  const { items, ready } = useSellerListings();
  const totalViews = items.reduce((n, item) => n + (Number(item.views) || 0), 0);
  const totalClicks = items.reduce((n, item) => n + (Number(item.clicks) || 0), 0);
  const weights = distributions[period];
  const values = weights.map(w => Math.round(totalViews * w / 100));
  const clickValues = weights.map(w => Math.round(totalClicks * w / 100));
  const highest = Math.max(1, ...values, ...clickValues);
  const magnitude = 10 ** Math.floor(Math.log10(highest / 2));
  const step = Math.max(1, Math.ceil((highest / 2) / magnitude) * magnitude);
  const max = step * 2;
  const coordinates = (data: number[]) => data.map((v, i) => ({ x: i * (300 / (data.length - 1)), y: 112 - (v / max) * 88 }));
  const viewPoints = coordinates(values);
  const clickPoints = coordinates(clickValues);
  const linePath = (data: { x: number; y: number }[]) => data.map((point, i) => {
    if (i === 0) return `M${point.x} ${point.y}`;
    const previous = data[i - 1];
    const middle = (previous.x + point.x) / 2;
    return `C${middle} ${previous.y} ${middle} ${point.y} ${point.x} ${point.y}`;
  }).join(" ");
  const viewsPath = linePath(viewPoints);
  const clicksPath = linePath(clickPoints);
  const areaPath = `${viewsPath} L300 112 L0 112 Z`;
  const best = [...items].sort((a, b) => b[comparison] - a[comparison]).slice(0, 4);
  const duration = reduceMotion ? 0 : 0.55;
  const lineDuration = reduceMotion ? 0 : 2.4;
  const switchClass = (active: boolean) => `min-h-9 rounded-lg px-3 text-xs font-semibold transition-colors motion-reduce:transition-none ${active ? "seller-neo-selected text-white" : "text-slate-400 hover:text-white"}`;

  return <section className="seller-neo-surface rounded-2xl p-5 sm:p-6" aria-labelledby={compact ? "overview-analytics" : "analytics-chart"}>
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div><h2 id={compact ? "overview-analytics" : "analytics-chart"} className="text-base font-bold text-white">Listing activity</h2><p className="mt-1 text-xs leading-5 text-slate-400">Illustrative data · not real activity</p></div>
      <div className="seller-neo-inset flex rounded-xl p-1" role="group" aria-label="Chart date range">{periods.map(n => <button key={n} type="button" onClick={() => setPeriod(n)} aria-pressed={period === n} className={switchClass(period === n)}>{n}d</button>)}</div>
    </div>
    <div className="mt-4 flex flex-wrap gap-5 text-xs text-slate-300"><span className="flex items-center gap-2"><span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-blue-400" />Views</span><span className="flex items-center gap-2"><span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-red-400" />Contact clicks</span></div>
    {ready && (totalViews > 0 || totalClicks > 0) ? <>
      <div className="seller-neo-chart mt-4 rounded-xl px-3 pb-3 pt-4 sm:px-4">
        <div className="flex gap-2 sm:gap-3">
          <div aria-hidden="true" className="relative h-40 w-11 shrink-0 text-right text-xs font-semibold tabular-nums text-slate-200 sm:w-14 sm:text-sm">
            {[max, step, 0].map((tick, index) => <span key={tick} className="absolute right-0 -translate-y-1/2" style={{ top: `${[19.2, 54.4, 89.6][index]}%` }}>{tick.toLocaleString("en-NG")}</span>)}
          </div>
          <div className="min-w-0 flex-1"><svg viewBox="0 0 300 125" preserveAspectRatio="none" role="img" aria-label={`Illustrative ${period}-day activity chart for views and contact clicks. Data points are listed below.`} className="h-40 w-full overflow-visible">
          <defs>
            <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#60a5fa" stopOpacity="0.22"/><stop offset="100%" stopColor="#60a5fa" stopOpacity="0"/></linearGradient>
            <clipPath id={clipId} clipPathUnits="userSpaceOnUse"><motion.rect x={-3} y={-3} width={306} height={131} initial={reduceMotion ? false : { width: 0 }} animate={{ width: 306 }} transition={{ duration: lineDuration, ease: "linear" }} /></clipPath>
          </defs>
          <path d="M0 24H300M0 68H300M0 112H300" stroke="currentColor" className="text-white/10" strokeDasharray="3 4" />
          <g clipPath={`url(#${clipId})`}>
            <motion.path initial={false} animate={{ d: areaPath }} transition={{ duration, ease: "easeInOut" }} fill={`url(#${gradientId})`} />
            <motion.path initial={false} animate={{ d: viewsPath }} transition={{ duration, ease: "easeInOut" }} fill="none" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            <motion.path initial={false} animate={{ d: clicksPath }} transition={{ duration, ease: "easeInOut" }} fill="none" stroke="#f87171" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </g>
        </svg>
          <div className="mt-2 flex justify-between text-xs text-slate-400"><span>{period} days ago</span><span>Today</span></div></div>
        </div>
      </div>
      <details className="mt-3 text-xs text-slate-400"><summary className="cursor-pointer font-semibold text-blue-300 hover:text-blue-200">View chart data</summary><p className="mt-2 leading-5">These seven example points show a possible pattern across the selected range, not recorded daily activity.</p><table className="mt-2 w-full text-left"><caption className="sr-only">Illustrative activity values by interval</caption><thead><tr><th scope="col">Point (oldest first)</th><th scope="col">Views</th><th scope="col">Clicks</th></tr></thead><tbody>{values.map((v,i) => <tr key={i}><th scope="row" className="py-1 font-normal">{i + 1}</th><td>{v}</td><td>{clickValues[i]}</td></tr>)}</tbody></table></details>
    </> : <p className="py-12 text-sm text-slate-400">{ready ? "No example activity yet." : "Loading activity…"}</p>}
    {compact ? <Link href="/seller/analytics" className="mt-4 inline-flex min-h-10 items-center text-sm font-semibold text-blue-300 hover:text-blue-200">View analytics →</Link> : <div className="mt-7 border-t border-white/10 pt-5">
      <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-base font-bold text-white">Performance by listing</h3><div role="group" aria-label="Comparison metric" className="seller-neo-inset flex rounded-xl p-1">{(["views", "clicks"] as const).map(metric => <button key={metric} type="button" onClick={() => setComparison(metric)} aria-pressed={comparison === metric} className={switchClass(comparison === metric)}>{metric === "views" ? "Views" : "Contact clicks"}</button>)}</div></div>
      <p className="mt-1 text-xs leading-5 text-slate-400">Compare example totals across your listings. New listings start at zero; these totals don’t change with the chart’s date range.</p>
      {best.length ? <ul className="mt-4 space-y-4">{best.map(item => <li key={item.id}><div className="flex justify-between gap-3 text-sm"><span className="min-w-0 truncate text-slate-200" title={item.title}>{item.title}</span><span className="shrink-0 text-slate-400">{item[comparison]} {comparison === "views" ? "views" : "clicks"}</span></div><div className="seller-neo-track mt-2 h-2.5 overflow-hidden rounded-full"><motion.div className="h-full rounded-full bg-gradient-to-r from-blue-600 to-blue-300" initial={reduceMotion ? false : { width: 0 }} animate={{ width: `${Math.max(0, item[comparison] / Math.max(1, best[0][comparison]) * 100)}%` }} transition={{ duration, ease: "easeOut" }} /></div></li>)}</ul> : <p className="mt-4 text-sm text-slate-400">No listings to compare yet.</p>}
    </div>}
    {!compact && <div className="mt-6 seller-neo-inset rounded-xl p-4 sm:p-5">
      <h3 className="text-sm font-bold text-white">Make your listing easier to discover</h3>
      <p className="mt-2 text-sm leading-6 text-slate-300">Clear photos, a descriptive title and an honest price can help buyers understand what you’re offering. Keep your listing up to date and respond thoughtfully when someone gets in touch.</p>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold"><Link href="/seller/listings" className="inline-flex min-h-10 items-center text-blue-300 hover:text-blue-200">Review your listings →</Link><Link href="/help#selling" className="inline-flex min-h-10 items-center text-blue-300 hover:text-blue-200">Selling help →</Link></div>
    </div>}
  </section>;
}
