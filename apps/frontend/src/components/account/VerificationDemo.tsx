"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const stages = [
  { title: "Account details", description: "Confirm account access and your phone number." },
  { title: "Government identity", description: "Confirm your identity through an approved provider." },
  { title: "Student details", description: "Confirm your institution, campus and student status." },
  { title: "Account ownership", description: "Complete an ownership check if required." },
];

export default function VerificationDemo() {
  const [step, setStep] = useState(0);
  const [started, setStarted] = useState(false);
  const progressHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    try {
      const saved = Number(sessionStorage.getItem("nca-demo-verification") || 0);
      if (Number.isInteger(saved) && saved >= 0 && saved <= 5) setStep(Math.min(saved, stages.length));
    } catch { /* The preview remains usable in memory. */ }
  }, []);
  useEffect(() => { if (started) progressHeading.current?.focus(); }, [started]);
  function setDemoStep(next: number) {
    setStep(next);
    try { sessionStorage.setItem("nca-demo-verification", String(next)); } catch { /* In-memory preview only. */ }
  }

  return <>
    <div className="mt-6 max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-[0.15em] text-blue-300">Your account</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Get verified</h1>
      <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">Verification is intended to help confirm who you are and your connection to campus, building trust between buyers and sellers.</p>
      <h2 className="mt-6 text-lg font-bold text-white">What you may need</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300 marker:text-blue-300">
        <li>Access to your email and phone number.</li>
        <li>Your NIN for an approved identity confirmation process.</li>
        <li>Your institution, campus, institutional email and student ID for student review.</li>
        <li>Access to a camera if an approved provider requires an ownership check.</li>
      </ul>
      <p className="mt-4 text-sm leading-6 text-slate-300">Requirements and review procedures are still being established. Verification can help build trust, but it does not guarantee a safe transaction.</p>
      <p role="note" className="mt-4 text-xs leading-5 text-slate-400">Preview only: no checks are connected. Do not enter or send real identity details, documents, biometric information or one-time codes.</p>
      {!started && <button type="button" onClick={() => setStarted(true)} className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-nca-red px-5 text-sm font-bold text-white hover:bg-nca-red-dark">{step > 0 && step < stages.length ? "Continue verification" : "Proceed to verification"}</button>}
    </div>
    {started && <section aria-labelledby="progress-title" className="mt-8 max-w-2xl border-t border-white/10 pt-6">
      <p className="text-xs font-bold uppercase tracking-[0.15em] text-blue-300">Your progress</p>
      <h2 ref={progressHeading} tabIndex={-1} id="progress-title" className="mt-2 text-xl font-bold text-white">Verification steps</h2>
      <p className="mt-2 text-sm leading-6 text-slate-300">{step} of {stages.length} steps complete in this preview. No identity has actually been verified.</p>
      <div role="progressbar" aria-label="Preview verification progress" aria-valuemin={0} aria-valuemax={stages.length} aria-valuenow={step} className="mt-4 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-blue-400" style={{ width: `${(step / stages.length) * 100}%` }} /></div>
      <ol className="mt-4 divide-y divide-white/10">{stages.map((stage, index) => <li key={stage.title} className="flex items-start gap-3 py-4"><span aria-hidden="true" className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${index < step ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200" : "border-white/15 text-slate-300"}`}>{index + 1}</span><div className="min-w-0 flex-1"><h3 className="text-sm font-bold text-white">{stage.title}</h3><p className="mt-1 text-sm leading-6 text-slate-400">{stage.description}</p></div><span className={`shrink-0 text-xs font-semibold ${index < step ? "text-emerald-300" : "text-slate-400"}`}>{index < step ? "Complete (preview)" : index === step ? "Next" : "Remaining"}</span></li>)}</ol>
      <p className="mt-3 text-sm leading-6 text-slate-300">Review times are not yet established and may vary. Behavioural trust is an ongoing safety process, not a step you complete here.</p>
      <button type="button" onClick={() => setDemoStep(step === stages.length ? 0 : step + 1)} className="mt-5 min-h-11 w-full rounded-xl bg-nca-red px-4 text-sm font-bold text-white hover:bg-nca-red-dark sm:w-auto sm:min-w-52">{step === stages.length ? "Start over" : `Continue: ${stages[step].title}`}</button>
      <p role="status" className="mt-3 text-xs leading-5 text-slate-400">{step === stages.length ? "Preview complete; no checks were performed." : `Next preview step: ${stages[step].title}.`} Progress stays in this browser tab.</p>
    </section>}
    <Link href="/safety" className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-blue-300 hover:text-blue-200">Read trust &amp; safety guidance →</Link>
  </>;
}
