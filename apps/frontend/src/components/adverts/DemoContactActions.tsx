"use client";

import { useState, type ReactNode } from "react";

type Method = "Message seller" | "WhatsApp" | "Instagram" | "Facebook" | "X";

const social: { name: Exclude<Method, "Message seller">; icon: ReactNode }[] = [
  { name: "WhatsApp", icon: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.8 9.8 0 0 0-8.5 14.7L2 22l5.43-1.42A9.8 9.8 0 1 0 12.04 2Zm0 17.8a8 8 0 0 1-4.08-1.12l-.29-.17-3.22.84.86-3.13-.19-.31a8 8 0 1 1 6.92 3.89Zm4.39-5.99c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.7-.62-1.18-1.39-1.32-1.63-.14-.24-.01-.37.11-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.46-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3s-.84.82-.84 2 .86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.5.58.18 1.1.15 1.51.09.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" /></svg> },
  { name: "Instagram", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg> },
  { name: "Facebook", icon: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.25-1.5 1.55-1.5h1.65V3.7a22 22 0 0 0-2.4-.12c-2.37 0-4 1.45-4 4.1V9.9H7.6V13h2.7v8h3.2Z" /></svg> },
  { name: "X", icon: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.9 3H22l-6.8 7.8L23.2 21h-6.3L12 14.5 6.3 21H3.2l7.3-8.4L2.8 3h6.5l4.5 6 5.1-6Zm-1.1 16.2h1.7L8.4 4.7H6.6l11.2 14.5Z" /></svg> },
];

export default function DemoContactActions({ title }: { title: string }) {
  const [selected, setSelected] = useState<Method | null>(null);
  const [draft, setDraft] = useState("");
  const [demoMessages, setDemoMessages] = useState<string[]>([]);
  return (
    <div className="mt-4 space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setSelected("Message seller")} className="inline-flex min-h-11 items-center justify-center rounded-xl bg-nca-red px-4 text-sm font-bold text-white transition-colors hover:bg-nca-red-dark">Message seller</button>
        <div className="flex flex-wrap items-center gap-1.5" aria-label="Social contact previews">
          {social.map(({ name, icon }) => <button key={name} type="button" aria-label={`${name} contact preview`} title={name} onClick={() => setSelected(name)} className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-200 transition-colors hover:border-white/30 hover:bg-white/[0.08] hover:text-white"><span className="h-5 w-5">{icon}</span></button>)}
        </div>
      </div>
      <p className="text-xs text-slate-400">Demo actions — no real messages are sent.</p>
      {selected && <section aria-label={`${selected} preview`} className="rounded-xl border border-blue-300/20 bg-blue-400/[0.08] px-4 py-3 text-sm text-slate-200">
        <div className="flex items-start justify-between gap-3"><div><p className="font-bold">{selected} preview</p><p className="mt-1 text-xs text-slate-400">About: {title}</p></div><button type="button" onClick={() => setSelected(null)} aria-label="Close contact preview" className="min-h-11 min-w-11 rounded-lg text-lg hover:bg-white/5">×</button></div>
        {selected === "Message seller" ? <>
          {demoMessages.length > 0 && <div aria-live="polite" className="mt-3 space-y-2">{demoMessages.map((message, index) => <p key={index} className="ml-auto w-fit max-w-full break-words rounded-xl bg-red-400/10 px-3 py-2 text-sm text-slate-100">{message}</p>)}</div>}
          <form className="mt-3 flex flex-wrap gap-2" onSubmit={(event) => { event.preventDefault(); if (!draft.trim()) return; setDemoMessages((messages) => [...messages, draft.trim()]); setDraft(""); }}>
            <label className="sr-only" htmlFor="demo-message">Your demo message</label><input id="demo-message" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask about this listing…" maxLength={500} className="min-h-11 min-w-0 flex-1 rounded-xl border border-white/15 bg-nca-canvas px-3 text-sm text-white placeholder:text-slate-400" /><button type="submit" className="min-h-11 rounded-xl bg-nca-red px-4 text-sm font-bold text-white hover:bg-nca-red-dark">Send demo</button>
          </form>
          <p className="mt-2 text-xs text-slate-400">Preview only. Messages are not sent or saved.</p>
        </> : <p className="mt-2 text-sm text-slate-300">A seller’s {selected} profile would open here once they connect and enable it.</p>}
      </section>}
    </div>
  );
}
