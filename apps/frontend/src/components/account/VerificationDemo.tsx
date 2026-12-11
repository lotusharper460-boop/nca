"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const stages = ["Account identity", "Government identity", "Student identity", "Account ownership", "Behavioural trust"];
export default function VerificationDemo() {
  const [step, setStep] = useState(0);
  useEffect(() => { try { const saved = Number(sessionStorage.getItem("nca-demo-verification") || 0); if (Number.isInteger(saved) && saved >= 0 && saved <= stages.length) setStep(saved); } catch {} }, []);
  function setDemoStep(next: number) { setStep(next); try { sessionStorage.setItem("nca-demo-verification", String(next)); } catch {} }
  return <aside className="rounded-2xl border border-white/10 bg-nca-card p-5 sm:p-6 lg:sticky lg:top-24"><p className="text-xs font-bold uppercase tracking-[0.12em] text-blue-300">Interactive demo</p><h2 className="mt-2 text-lg font-bold text-white">{step === stages.length ? "Example journey complete" : `Step ${step + 1} of ${stages.length}`}</h2><p className="mt-2 text-sm leading-6 text-slate-300">{step === stages.length ? "All stages have been simulated, not verified." : `Preview: ${stages[step]}. Continue using sample outcomes only.`}</p><p className="mt-3 text-xs leading-5 text-slate-400">No NIN, documents, face data, real OTP or other personal data are collected. Nothing is submitted or checked.</p><button type="button" onClick={() => setDemoStep(step === stages.length ? 0 : step + 1)} className="mt-5 min-h-11 w-full rounded-xl bg-nca-red px-4 text-sm font-bold text-white hover:bg-nca-red-dark">{step === stages.length ? "Restart demo" : "Simulate next step"}</button><p role="status" className="mt-3 text-xs text-slate-400">Demo progress: {step} of {stages.length} · this browser tab only</p><Link href="/account" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-blue-300 hover:text-blue-200">Account access →</Link></aside>;
}
