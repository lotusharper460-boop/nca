"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const stages = ["Account identity", "Government identity", "Student identity", "Account ownership", "Behavioural trust"];
export default function VerificationDemo() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    try { const saved = Number(sessionStorage.getItem("nca-demo-verification") || 0); if (Number.isInteger(saved) && saved >= 0 && saved <= stages.length) setStep(saved); } catch { /* In-memory preview only. */ }
  }, []);
  function setDemoStep(next: number) { setStep(next); try { sessionStorage.setItem("nca-demo-verification", String(next)); } catch { /* In-memory preview only. */ } }
  return <section aria-labelledby="progress-title" className="rounded-2xl border border-white/10 bg-nca-card p-5 sm:p-6 lg:sticky lg:top-24">
    <p className="text-xs font-bold uppercase tracking-[0.12em] text-blue-300">Your progress</p>
    <h2 id="progress-title" className="mt-2 text-lg font-bold text-white">Verification progress</h2>
    <p className="mt-2 text-sm leading-6 text-slate-300">{step} of {stages.length} steps complete in this preview. No identity has actually been verified.</p>
    <div role="progressbar" aria-label="Preview verification progress" aria-valuemin={0} aria-valuemax={stages.length} aria-valuenow={step} className="mt-4 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-blue-400" style={{ width: `${(step / stages.length) * 100}%` }} /></div>
    <ol className="mt-4 divide-y divide-white/10">{stages.map((stage, index) => <li key={stage} className="flex items-center justify-between gap-3 py-3 text-sm"><span className="font-medium text-slate-200">{stage}</span><span className={`shrink-0 text-xs font-semibold ${index < step ? "text-emerald-300" : "text-slate-400"}`}>{index < step ? "Complete (preview)" : index === step ? "Next" : "Remaining"}</span></li>)}</ol>
    <p className="mt-3 text-xs leading-5 text-slate-400">Progress stays in this browser tab. Do not enter real NINs, documents, biometrics or codes; nothing is submitted or checked.</p>
    <button type="button" onClick={() => setDemoStep(step === stages.length ? 0 : step + 1)} className="mt-4 min-h-11 w-full rounded-xl bg-nca-red px-4 text-sm font-bold text-white hover:bg-nca-red-dark">{step === stages.length ? "Start over" : `Continue: ${stages[step]}`}</button>
    <p role="status" className="mt-3 text-xs text-slate-400">{step === stages.length ? "Preview complete; no checks were performed." : `Next step: ${stages[step]}.`}</p>
    <Link href="/account" className="mt-2 inline-flex min-h-10 items-center text-sm font-semibold text-blue-300 hover:text-blue-200">Account access →</Link>
  </section>;
}
