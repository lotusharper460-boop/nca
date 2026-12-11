"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CAMPUSES } from "@/lib/campuses";

const inputClass = "mt-2 w-full rounded-xl border border-white/15 bg-[#0a1423] px-3.5 py-3 text-sm text-white placeholder:text-slate-500 disabled:cursor-not-allowed disabled:opacity-60";

export default function AccountPreview() {
  const [mode, setMode] = useState<"signin" | "create">("signin");
  const [showProfile, setShowProfile] = useState(false);
  const [name, setName] = useState("");
  const [campus, setCampus] = useState("");
  function preview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setShowProfile(true);
  }
  function selectMode(next: "signin" | "create") { setMode(next); setShowProfile(false); }

  return <div className="rounded-2xl border border-white/10 bg-nca-card p-5 sm:p-7">
    <div className="grid grid-cols-2 gap-1 rounded-xl bg-black/20 p-1" aria-label="Account options">
      <button type="button" aria-pressed={mode === "signin"} onClick={() => selectMode("signin")} className={`min-h-11 rounded-lg text-sm font-bold ${mode === "signin" ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"}`}>Sign in</button>
      <button type="button" aria-pressed={mode === "create"} onClick={() => selectMode("create")} className={`min-h-11 rounded-lg text-sm font-bold ${mode === "create" ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"}`}>Create account</button>
    </div>
    {mode === "signin" ? <div className="mt-6"><h2 className="text-xl font-bold text-white">Welcome back</h2><p className="mt-2 text-sm leading-relaxed text-slate-300">Sign-in is not connected in this preview. You can still browse listings without an account.</p><div className="mt-5 space-y-4"><label className="block text-sm font-semibold text-slate-200">Email address<input className={inputClass} type="email" disabled placeholder="Email address" autoComplete="email" /></label><label className="block text-sm font-semibold text-slate-200">Password<input className={inputClass} type="password" disabled placeholder="Password" autoComplete="current-password" /></label><button disabled type="button" className="min-h-11 w-full cursor-not-allowed rounded-xl bg-nca-red px-4 text-sm font-bold text-white opacity-50">Sign in unavailable</button></div><Link href="/browse" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-blue-300 hover:text-blue-200">Browse without an account →</Link></div> : <div className="mt-6"><h2 className="text-xl font-bold text-white">Set up your profile</h2><p className="mt-2 text-sm leading-relaxed text-slate-300">Account creation is not available yet. Try this profile preview with sample details only; nothing is saved or submitted.</p><form onSubmit={preview} className="mt-5 space-y-4"><label className="block text-sm font-semibold text-slate-200">Display name<input value={name} onChange={e => { setName(e.target.value); setShowProfile(false); }} required maxLength={50} className={inputClass} placeholder="Example: Campus Buyer" autoComplete="off" /></label><label className="block text-sm font-semibold text-slate-200">Campus<select value={campus} onChange={e => { setCampus(e.target.value); setShowProfile(false); }} required className={inputClass}><option value="">Choose a campus</option>{CAMPUSES.slice(1).map(c => <option key={c.name} value={c.name}>{c.name} ({c.short})</option>)}</select></label><button type="submit" className="min-h-11 w-full rounded-xl bg-nca-red px-4 text-sm font-bold text-white hover:bg-nca-red-dark">Preview profile</button></form><div role="status" aria-live="polite">{showProfile && <div className="mt-4 rounded-xl border border-blue-300/20 bg-blue-400/[0.06] p-4 text-sm leading-relaxed text-slate-200"><p className="font-bold text-white">Profile preview only</p><p className="mt-1 break-words">{name} · {campus}</p><p className="mt-1 text-slate-300">No account was created. These details will disappear when you leave the page.</p></div>}</div></div>}
  </div>;
}
