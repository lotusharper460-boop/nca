"use client";

import { useState } from "react";
import Link from "next/link";
import { useSellerListings } from "@/lib/use-seller-listings";

const periods = [7, 30, 90] as const;
const distributions: Record<number, number[]> = { 7: [10, 12, 9, 17, 13, 18, 21], 30: [8, 12, 13, 16, 14, 18, 19], 90: [7, 9, 13, 14, 16, 19, 22] };

export default function SellerAnalytics({ compact = false }: { compact?: boolean }) {
  const [period, setPeriod] = useState<7 | 30 | 90>(7);
  const [comparison, setComparison] = useState<"views" | "clicks">("views");
  const { items, ready } = useSellerListings();
  const totalViews = items.reduce((n, item) => n + (Number(item.views) || 0), 0);
  const totalClicks = items.reduce((n, item) => n + (Number(item.clicks) || 0), 0);
  const weights = distributions[period];
  const values = weights.map(w => Math.round(totalViews * w / 100));
  const clickValues = weights.map(w => Math.round(totalClicks * w / 100));
  const max = Math.max(1, ...values);
  const points = values.map((v, i) => `${8 + i * 47},${112 - (v / max) * 88}`).join(" ");
  const clicks = clickValues.map((v, i) => `${8 + i * 47},${112 - (v / max) * 88}`).join(" ");
  const best = [...items].sort((a, b) => b[comparison] - a[comparison]).slice(0, 4);
  return <section className="rounded-2xl border border-white/10 bg-nca-card p-5 sm:p-6" aria-labelledby={compact ? "overview-analytics" : "analytics-chart"}>
    <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 id={compact ? "overview-analytics" : "analytics-chart"} className="text-base font-bold text-white">Listing activity</h2><p className="mt-1 text-xs leading-5 text-slate-400">Illustrative data · not real activity</p></div><div className="flex rounded-lg bg-black/20 p-1" role="group" aria-label="Chart date range">{periods.map(n => <button key={n} type="button" onClick={() => setPeriod(n)} aria-pressed={period === n} className={`min-h-9 rounded-md px-3 text-xs font-semibold ${period === n ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"}`}>{n}d</button>)}</div></div>
    <div className="mt-4 flex flex-wrap gap-5 text-xs text-slate-300"><span className="flex items-center gap-2"><span aria-hidden="true" className="h-2 w-2 rounded-full bg-blue-400" />Views</span><span className="flex items-center gap-2"><span aria-hidden="true" className="h-2 w-2 rounded-full bg-red-400" />Contact clicks</span></div>
    {ready && totalViews > 0 ? <><svg viewBox="0 0 300 125" preserveAspectRatio="none" role="img" aria-label={`Illustrative ${period}-day activity chart for views and contact clicks. Data points are listed below.`} className="mt-3 h-40 w-full overflow-visible"><path d="M8 24H290M8 68H290M8 112H290" stroke="currentColor" className="text-white/10" strokeDasharray="3 4" /><polyline fill="none" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" points={points}/><polyline fill="none" stroke="#f87171" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" points={clicks}/></svg><div className="mt-2 flex justify-between text-xs text-slate-400"><span>{period} days ago</span><span>Today</span></div><details className="mt-3 text-xs text-slate-400"><summary className="cursor-pointer font-semibold text-blue-300">View chart data</summary><table className="mt-2 w-full text-left"><caption className="sr-only">Illustrative activity values by interval</caption><thead><tr><th scope="col">Interval</th><th scope="col">Views</th><th scope="col">Clicks</th></tr></thead><tbody>{values.map((v,i) => <tr key={i}><th scope="row" className="py-1 font-normal">{i + 1}</th><td>{v}</td><td>{clickValues[i]}</td></tr>)}</tbody></table></details></> : <p className="py-12 text-sm text-slate-400">{ready ? "No example activity yet." : "Loading activity…"}</p>}
    {compact ? <Link href="/seller/analytics" className="mt-4 inline-flex min-h-10 items-center text-sm font-semibold text-blue-300 hover:text-blue-200">View analytics →</Link> : <div className="mt-7 border-t border-white/10 pt-5"><div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-base font-bold text-white">Performance by listing</h3><div role="group" aria-label="Comparison metric" className="flex rounded-lg bg-black/20 p-1">{(["views", "clicks"] as const).map(metric => <button key={metric} type="button" onClick={() => setComparison(metric)} aria-pressed={comparison === metric} className={`min-h-9 rounded-md px-3 text-xs font-semibold ${comparison === metric ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"}`}>{metric === "views" ? "Views" : "Contact clicks"}</button>)}</div></div><p className="mt-1 text-xs text-slate-400">Example totals; newly created listings start at zero.</p>{best.length ? <ul className="mt-4 space-y-4">{best.map(item => <li key={item.id}><div className="flex justify-between gap-3 text-sm"><span className="min-w-0 truncate text-slate-200">{item.title}</span><span className="shrink-0 text-slate-400">{item[comparison]} {comparison === "views" ? "views" : "clicks"}</span></div><div className="mt-2 h-2 rounded-full bg-white/10"><div className="h-2 rounded-full bg-blue-400" style={{width:`${Math.max(0, item[comparison] / Math.max(1, best[0][comparison]) * 100)}%`}} /></div></li>)}</ul> : <p className="mt-4 text-sm text-slate-400">No listings to compare yet.</p>}</div>}
  </section>;
}
