"use client";

import { useState } from "react";

type Method = "Message seller" | "WhatsApp" | "Social media";

export default function DemoContactActions({ title }: { title: string }) {
  const [selected, setSelected] = useState<Method | null>(null);
  const methods: Method[] = ["Message seller", "WhatsApp", "Social media"];
  return (
    <div className="mt-4 space-y-2">
      {methods.map((method, index) => <button key={method} type="button" onClick={() => setSelected(method)} className={`flex min-h-11 w-full items-center justify-center rounded-xl px-4 text-sm font-bold transition-colors ${index === 0 ? "bg-nca-red text-white hover:bg-nca-red-dark" : "border border-white/15 bg-white/[0.04] text-slate-100 hover:bg-white/[0.08]"}`}>{method}</button>)}
      <p className="text-center text-xs text-slate-400">Demo actions — no real messages are sent.</p>
      {selected && <div role="status" className="rounded-xl border border-blue-300/20 bg-blue-400/[0.08] px-4 py-3 text-sm text-slate-200"><div className="flex items-start justify-between gap-3"><p><strong>{selected} preview</strong><br />This would start a conversation about “{title}” with the seller.</p><button type="button" onClick={() => setSelected(null)} aria-label="Close contact preview" className="min-h-11 min-w-11 rounded-lg text-lg hover:bg-white/5">×</button></div></div>}
    </div>
  );
}
