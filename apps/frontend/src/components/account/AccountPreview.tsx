"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function AccountPreview() {
  const [step, setStep] = useState<"start" | "otp" | "done">("start");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [prompt, setPrompt] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try { if (sessionStorage.getItem("nca-demo-account") === "active") setStep("done"); } catch { /* The preview remains usable in memory. */ }
  }, []);
  useEffect(() => {
    if (!prompt) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") { setPrompt(false); return; }
      if (event.key !== "Tab") return;
      const controls = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);
      if (!controls.length) return;
      if (event.shiftKey && document.activeElement === controls[0]) { event.preventDefault(); controls[controls.length - 1].focus(); }
      else if (!event.shiftKey && document.activeElement === controls[controls.length - 1]) { event.preventDefault(); controls[0].focus(); }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => { document.removeEventListener("keydown", onKeyDown); document.body.style.overflow = overflow; previous?.focus(); };
  }, [prompt]);

  function verify() {
    if (code !== "123456") { setError("Use the example code 123456."); return; }
    try {
      sessionStorage.setItem("nca-demo-account", "active");
      const saved = Number(sessionStorage.getItem("nca-demo-verification") || 0);
      if (!Number.isInteger(saved) || saved < 1 || saved > 5) sessionStorage.setItem("nca-demo-verification", "1");
    } catch { /* Preview remains usable without storage. */ }
    setError(""); setStep("done"); setPrompt(true);
  }
  function reset() { try { sessionStorage.removeItem("nca-demo-account"); } catch {} setCode(""); setStep("start"); }

  return <>
    <section aria-labelledby="account-access-title" className="rounded-2xl border border-white/10 bg-nca-card p-5 sm:p-7">
      {step !== "done" && <div className="mb-6 grid grid-cols-2 rounded-xl bg-black/20 p-1" role="group" aria-label="Account access"><button type="button" aria-pressed={mode === "signin"} onClick={() => { setMode("signin"); setStep("start"); setError(""); }} className={`min-h-11 rounded-lg text-sm font-semibold transition-colors ${mode === "signin" ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"}`}>Sign in</button><button type="button" aria-pressed={mode === "signup"} onClick={() => { setMode("signup"); setStep("start"); setError(""); }} className={`min-h-11 rounded-lg text-sm font-semibold transition-colors ${mode === "signup" ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"}`}>Create account</button></div>}
      <h1 id="account-access-title" className="text-2xl font-bold tracking-tight text-white">{step === "done" ? "Your account" : step === "otp" ? "Confirm access" : mode === "signin" ? "Welcome back" : "Create your account"}</h1>
      <p className="mt-2 text-sm leading-6 text-slate-300">{step === "done" ? "Continue to the marketplace or review your verification progress." : step === "otp" ? "Enter the access code to continue." : mode === "signin" ? "Sign in to continue to NCA Campus Market." : "Get started with your campus marketplace account."}</p>
      {step !== "done" && <p role="note" className="mt-4 rounded-lg bg-white/[0.04] px-3 py-2 text-xs leading-5 text-slate-300">Preview access only: Google sign-in and SMS are not connected. Do not enter real credentials.</p>}
      {step === "start" && <button type="button" onClick={() => setStep("otp")} className="mt-5 flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-nca-red px-4 text-sm font-bold text-white transition-colors hover:bg-nca-red-dark motion-reduce:transition-none"><span aria-hidden="true" className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-sm font-bold text-blue-600">G</span>Continue with Google</button>}
      {step === "otp" && <form onSubmit={e => { e.preventDefault(); verify(); }} className="mt-5 space-y-3"><p className="text-sm text-slate-300">Preview access code: enter <strong className="text-white">123456</strong>. No message is sent.</p><label className="block text-sm font-semibold text-slate-200">Access code<input value={code} onChange={e => { setCode(e.target.value); setError(""); }} inputMode="numeric" autoComplete="off" maxLength={6} className="mt-2 w-full rounded-xl border border-white/15 bg-[#0a1423] px-3 py-3 text-sm text-white" /></label>{error && <p role="alert" className="text-sm text-red-300">{error}</p>}<button className="min-h-11 w-full rounded-xl bg-nca-red px-4 text-sm font-bold text-white hover:bg-nca-red-dark">Continue</button><button type="button" onClick={() => setStep("start")} className="min-h-11 text-sm font-semibold text-blue-300 hover:text-blue-200">Back</button></form>}
      {step === "done" && <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300"><p className="font-semibold text-white">Ada Student</p><p className="mt-1">Preview access is active in this browser tab only; no real account was created.</p><div className="mt-2 flex flex-wrap gap-x-4"><Link href="/verification" className="inline-flex min-h-11 items-center font-semibold text-blue-300 hover:text-blue-200">Continue verification →</Link><button type="button" onClick={reset} className="min-h-11 font-semibold text-slate-300 hover:text-white">Sign out</button></div></div>}
      <div className="mt-5 border-t border-white/10 pt-4 text-sm"><Link href="/safety" className="inline-flex min-h-10 items-center font-semibold text-blue-300 hover:text-blue-200">Trust &amp; safety</Link><span className="mx-3 text-slate-600" aria-hidden="true">·</span><Link href="/browse" className="inline-flex min-h-10 items-center font-semibold text-slate-300 hover:text-white">Browse listings</Link></div>
    </section>
    {prompt && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4" onMouseDown={event => { if (event.target === event.currentTarget) setPrompt(false); }}><div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="verify-modal-title" aria-describedby="verify-modal-description" className="w-full max-w-md rounded-2xl border border-white/15 bg-nca-card p-6 shadow-2xl shadow-black/50"><p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-300">Next step</p><h2 id="verify-modal-title" className="mt-2 text-xl font-bold text-white">Continue to verification?</h2><p id="verify-modal-description" className="mt-2 text-sm leading-6 text-slate-300">Continue to verification now, or skip and return whenever you’re ready. Preview only: no identity checks are performed.</p><div className="mt-5 flex flex-col gap-2 sm:flex-row"><Link href="/verification" onClick={() => setPrompt(false)} className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-nca-red px-4 text-sm font-bold text-white hover:bg-nca-red-dark">Continue verification</Link><Link href="/browse" onClick={() => setPrompt(false)} className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/15 px-4 text-sm font-semibold text-slate-200 hover:bg-white/5">Skip for now</Link></div><button type="button" onClick={() => setPrompt(false)} className="mt-2 min-h-10 text-sm font-semibold text-slate-400 hover:text-white">Stay on account</button></div></div>}
  </>;
}
