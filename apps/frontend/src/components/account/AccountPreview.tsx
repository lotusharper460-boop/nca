"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function AccountPreview() {
  const [step, setStep] = useState<"start" | "otp" | "done">("start");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  useEffect(() => { try { if (sessionStorage.getItem("nca-demo-account") === "active") setStep("done"); } catch { /* Preview still works for this page. */ } }, []);
  function verify() {
    if (code !== "123456") { setError("Use the example code 123456."); return; }
    try { sessionStorage.setItem("nca-demo-account", "active"); } catch { /* Keep state in memory. */ }
    setError(""); setStep("done");
  }
  function reset() { try { sessionStorage.removeItem("nca-demo-account"); } catch {} setCode(""); setStep("start"); }
  return <section aria-labelledby="account-access-title" className="rounded-2xl border border-white/10 bg-nca-card p-5 sm:p-7">
    <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-300">Buyer &amp; seller · Demo</p>
    <h2 id="account-access-title" className="mt-2 text-xl font-bold text-white sm:text-2xl">{step === "done" ? "Welcome to your demo account" : "Sign in or create an account"}</h2>
    <p className="mt-2 text-sm leading-6 text-slate-300">This is a local simulation. No Google sign-in, SMS, real account or identity checks are performed.</p>
    {step === "start" && <><button type="button" onClick={() => setStep("otp")} className="mt-5 min-h-12 w-full rounded-xl bg-nca-red px-4 text-sm font-bold text-white hover:bg-nca-red-dark">Continue with Google · demo</button><p className="mt-2 text-xs text-slate-400">Uses an example account; Google will not open.</p></>}
    {step === "otp" && <form onSubmit={e => { e.preventDefault(); verify(); }} className="mt-5 space-y-3"><p className="text-sm text-slate-300">Example phone verification: enter <strong className="text-white">123456</strong>. No message is sent.</p><label className="block text-sm font-semibold text-slate-200">Example code<input value={code} onChange={e => { setCode(e.target.value); setError(""); }} inputMode="numeric" autoComplete="off" maxLength={6} className="mt-2 w-full rounded-xl border border-white/15 bg-[#0a1423] px-3 py-3 text-sm text-white" /></label>{error && <p role="alert" className="text-sm text-red-300">{error}</p>}<button className="min-h-11 w-full rounded-xl bg-nca-red px-4 text-sm font-bold text-white hover:bg-nca-red-dark">Verify example code</button><button type="button" onClick={() => setStep("start")} className="min-h-11 text-sm font-semibold text-blue-300 hover:text-blue-200">Back</button></form>}
    {step === "done" && <div role="status" className="mt-5 rounded-xl border border-blue-300/20 bg-blue-400/[0.06] p-4 text-sm leading-6 text-slate-200"><p className="font-bold text-white">Example account · Ada Student</p><p className="mt-1">Demo access is active in this browser tab only. It does not sign you in or verify your identity.</p><div className="mt-3 flex flex-wrap gap-x-4"><Link href="/verification" className="inline-flex min-h-11 items-center font-semibold text-blue-300 hover:text-blue-200">Try verification →</Link><Link href="/seller" className="inline-flex min-h-11 items-center font-semibold text-blue-300 hover:text-blue-200">Seller dashboard →</Link><button type="button" onClick={reset} className="min-h-11 font-semibold text-slate-300 hover:text-white">Reset demo</button></div></div>}
    <div className="mt-6 border-t border-white/10 pt-4 text-sm leading-6 text-slate-300"><Link href="/verification" className="font-semibold text-blue-300 hover:text-blue-200">Explore verification</Link> or <Link href="/browse" className="font-semibold text-blue-300 hover:text-blue-200">browse example listings</Link>. Never enter real passwords, OTPs or identity details in this preview.</div>
  </section>;
}
