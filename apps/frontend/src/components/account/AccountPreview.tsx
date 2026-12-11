"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import NcaLogo from "@/components/ui/NcaLogo";
import { notifyDemoProfileChanged, useDemoProfile } from "@/lib/use-demo-profile";
import PreviewVerifiedBadge from "./PreviewVerifiedBadge";

export default function AccountPreview() {
  const { verifiedPreview } = useDemoProfile();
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
      const saved = Number(sessionStorage.getItem("nca-demo-verification-v2") || 0);
      if (!Number.isInteger(saved) || saved < 1 || saved > 4) sessionStorage.setItem("nca-demo-verification-v2", "1");
      notifyDemoProfileChanged();
    } catch { /* Preview remains usable without storage. */ }
    setError(""); setStep("done"); setPrompt(true);
  }
  function reset() { try { sessionStorage.removeItem("nca-demo-account"); notifyDemoProfileChanged(); } catch {} setCode(""); setStep("start"); }

  return <>
    <section aria-labelledby="account-access-title" className="flex w-full flex-col items-center text-center">
      <Link href="/" aria-label="NCA Campus Market home" className="inline-flex flex-col items-center gap-1"><NcaLogo alt="" width={104} height={80} className="h-20 w-[104px] object-contain" /><span className="text-sm font-semibold tracking-tight text-slate-200">NCA Campus <span className="text-nca-red">Market</span></span></Link>
      <h1 id="account-access-title" className="mt-6 text-[28px] font-bold leading-tight tracking-tight text-white sm:text-3xl">{step === "done" ? "Your account" : step === "otp" ? "Enter your verification code" : mode === "signin" ? "Welcome back!" : "Create your account"}</h1>
      <p className="mt-1.5 text-sm leading-6 text-slate-300">{step === "done" ? "Pick up where you left off." : step === "otp" ? "When you receive your six-digit code by SMS, enter it below to continue." : mode === "signin" ? "Sign in to continue to your account." : "Join your campus marketplace."}</p>
      {step === "start" && <p role="note" className="mt-4 max-w-xs text-xs leading-5 text-slate-400">Preview only: sign-in isn’t connected. Use sample details.</p>}
      {step === "start" && <form autoComplete="off" onSubmit={event => { event.preventDefault(); event.currentTarget.reset(); setError(""); setStep("otp"); }} className="mt-5 w-full space-y-4 text-left">
        <label className="block text-sm font-semibold text-slate-200">Email address<input required type="email" autoComplete="off" placeholder="name@example.com" className="mt-2 min-h-12 w-full rounded-xl border border-white/15 bg-white/[0.03] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-300" /></label>
        <label className="block text-sm font-semibold text-slate-200">Password<input required type="password" autoComplete="off" placeholder="Sample password" className="mt-2 min-h-12 w-full rounded-xl border border-white/15 bg-white/[0.03] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-300" /></label>
        <button type="submit" className="min-h-12 w-full rounded-xl bg-nca-red px-4 text-sm font-bold text-white transition-colors hover:bg-nca-red-dark motion-reduce:transition-none">{mode === "signin" ? "Sign in" : "Create account"}</button>
      </form>}
      {step === "start" && <div className="mt-5 flex w-full items-center gap-3 text-xs text-slate-500"><span className="h-px flex-1 bg-white/10" /><span>or continue with</span><span className="h-px flex-1 bg-white/10" /></div>}
      {step === "start" && <div className="mt-5 w-full space-y-3">
        <button type="button" onClick={() => { setStep("otp"); }} className="flex min-h-12 w-full items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-4 text-sm font-semibold text-white transition-colors hover:bg-white/10 active:bg-white/15 motion-reduce:transition-none"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 48 48"><path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.7-.4-4H24v7.6h11a9.4 9.4 0 0 1-4.1 6.2v5h6.6c3.9-3.6 6.1-8.8 6.1-14.8Z"/><path fill="#34A853" d="M24 44c5.5 0 10.2-1.8 13.5-4.9l-6.6-5c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.2A20 20 0 0 0 24 44Z"/><path fill="#FBBC05" d="M12.6 27.7a12 12 0 0 1 0-7.4v-5.2H5.8a20 20 0 0 0 0 17.8l6.8-5.2Z"/><path fill="#EA4335" d="M24 11.9c3 0 5.7 1 7.8 3.1l5.8-5.8A19.3 19.3 0 0 0 24 4 20 20 0 0 0 5.8 15.1l6.8 5.2C14.2 15.5 18.7 11.9 24 11.9Z"/></svg>Continue with Google</button>
        <button type="button" onClick={() => { setStep("otp"); }} className="flex min-h-12 w-full items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-4 text-sm font-semibold text-white transition-colors hover:bg-white/10 active:bg-white/15 motion-reduce:transition-none"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 12.57c.03 3.11 2.73 4.15 2.76 4.16-.02.07-.43 1.47-1.42 2.92-.86 1.25-1.75 2.49-3.15 2.52-1.37.02-1.81-.81-3.38-.81-1.56 0-2.05.78-3.35.84-1.35.05-2.38-1.35-3.25-2.6-1.78-2.57-3.14-7.26-1.31-10.44.91-1.58 2.54-2.58 4.31-2.61 1.33-.03 2.59.9 3.39.9.8 0 2.3-1.11 3.88-.95.66.03 2.51.27 3.69 2-.09.06-2.2 1.29-2.17 4.07ZM14.5 4.83c.72-.87 1.2-2.08 1.07-3.28-1.03.04-2.28.69-3.03 1.56-.67.76-1.25 2-1.1 3.18 1.15.09 2.33-.58 3.06-1.46Z"/></svg>Continue with Apple</button>
      </div>}
      {step === "otp" && <form onSubmit={e => { e.preventDefault(); verify(); }} className="mt-6 w-full space-y-4 text-left">
        <p role="note" id="code-preview" className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 text-xs leading-5 text-slate-300">Preview only: no SMS is sent. Use the sample code <strong className="text-white">123456</strong> to continue.</p>
        <label className="block text-sm font-semibold text-slate-200">Verification code<input value={code} onChange={e => { setCode(e.target.value.replace(/\D/g, "")); setError(""); }} inputMode="numeric" autoComplete="off" maxLength={6} required aria-describedby="code-preview code-safety" aria-invalid={Boolean(error)} className="mt-2 min-h-12 w-full rounded-xl border border-white/15 bg-[#0a1423] px-3.5 text-base tracking-[0.2em] text-white" /></label>
        {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
        <p id="code-safety" className="text-xs leading-5 text-slate-400">Keep your code private. Never share it with another user or anyone claiming to be support.</p>
        <button className="min-h-12 w-full rounded-xl bg-nca-red px-4 text-sm font-bold text-white hover:bg-nca-red-dark">Verify and continue</button>
        <button type="button" onClick={() => { setStep("start"); setCode(""); setError(""); }} className="min-h-11 text-sm font-semibold text-blue-300 hover:text-blue-200">Back to sign in</button>
      </form>}
      {step === "done" && <div className="mt-5 w-full rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left text-sm text-slate-300"><div className="flex flex-wrap items-center gap-2"><p className="font-semibold text-white">Ada Student</p>{verifiedPreview && <PreviewVerifiedBadge />}</div><p className="mt-1">Preview access is active in this browser tab only; no real account was created.</p><div className="mt-2 flex flex-wrap gap-x-4"><Link href="/verification" className="inline-flex min-h-11 items-center font-semibold text-blue-300 hover:text-blue-200">Continue verification →</Link><button type="button" onClick={reset} className="min-h-11 font-semibold text-slate-300 hover:text-white">Sign out</button></div></div>}
      {step === "start" && <p className="mt-6 text-sm text-slate-400">{mode === "signin" ? "New to NCA Campus Market?" : "Already have an account?"} <button type="button" onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setError(""); }} className="min-h-11 font-bold text-blue-300 hover:text-blue-200">{mode === "signin" ? "Create account" : "Sign in"}</button></p>}
      <div className="mt-3 flex flex-wrap justify-center gap-x-5 text-xs"><Link href="/safety" className="inline-flex min-h-11 items-center font-semibold text-slate-400 hover:text-white">Trust &amp; safety</Link><Link href="/browse" className="inline-flex min-h-11 items-center font-semibold text-slate-400 hover:text-white">Browse listings</Link></div>
    </section>
    {prompt && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4" onMouseDown={event => { if (event.target === event.currentTarget) setPrompt(false); }}><div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="verify-modal-title" aria-describedby="verify-modal-description" className="w-full max-w-md rounded-2xl border border-white/15 bg-nca-card p-6 shadow-2xl shadow-black/50"><p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-300">Next step</p><h2 id="verify-modal-title" className="mt-2 text-xl font-bold text-white">Continue to verification?</h2><p id="verify-modal-description" className="mt-2 text-sm leading-6 text-slate-300">Continue to verification now, or skip and return whenever you’re ready. Preview only: no identity checks are performed.</p><div className="mt-5 flex flex-col gap-2 sm:flex-row"><Link href="/verification" onClick={() => setPrompt(false)} className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-nca-red px-4 text-sm font-bold text-white hover:bg-nca-red-dark">Continue verification</Link><Link href="/browse" onClick={() => setPrompt(false)} className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/15 px-4 text-sm font-semibold text-slate-200 hover:bg-white/5">Skip for now</Link></div><button type="button" onClick={() => setPrompt(false)} className="mt-2 min-h-10 text-sm font-semibold text-slate-400 hover:text-white">Stay on account</button></div></div>}
  </>;
}
