"use client";

import { useState } from "react";

export default function DemoMessageComposer({ title }: { title: string }) {
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  return <div className="border-t border-white/[0.06] p-3">
    {messages.length > 0 && <div aria-live="polite" className="mb-3 space-y-2">{messages.map((message, index) => <p key={index} className="ml-auto w-fit max-w-[85%] break-words rounded-2xl bg-nca-blue px-4 py-2 text-sm text-white">{message}</p>)}</div>}
    <p className="mb-2 text-xs text-amber-200">Demo conversation about {title}. Messages are not sent or saved.</p>
    <form onSubmit={(event) => { event.preventDefault(); if (!draft.trim()) return; setMessages((current) => [...current, draft.trim()]); setDraft(""); }} className="flex gap-2">
      <label htmlFor="demo-inbox-message" className="sr-only">Your demo message</label>
      <input id="demo-inbox-message" value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={500} placeholder="Type a message…" className="min-h-11 min-w-0 flex-1 rounded-xl border border-white/15 bg-nca-canvas px-3 text-sm text-white placeholder:text-slate-400" />
      <button type="submit" className="min-h-11 rounded-xl bg-nca-red px-4 text-sm font-bold text-white hover:bg-nca-red-dark">Send demo</button>
    </form>
  </div>;
}
