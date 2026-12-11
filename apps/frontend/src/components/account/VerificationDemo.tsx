"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CAMPUSES } from "@/lib/campuses";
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
  const [nin, setNin] = useState("");
  const [institution, setInstitution] = useState("");
  const [campus, setCampus] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [studentId, setStudentId] = useState("");
  const [error, setError] = useState("");
  const progressHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    try {
      const active = sessionStorage.getItem("nca-demo-account") === "active";
      const saved = Number(sessionStorage.getItem("nca-demo-verification-v2") || 0);
      if (active) setStep(Number.isInteger(saved) && saved >= 1 && saved <= stages.length ? saved : 1);
    } catch { /* The preview remains usable in memory. */ }
  }, []);
  useEffect(() => { if (started) progressHeading.current?.focus(); }, [started]);
  function setDemoStep(next: number) {
    setStep(next);
    try { sessionStorage.setItem("nca-demo-verification-v2", String(next)); } catch { /* In-memory preview only. */ }
  }

  function submitNin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (nin !== "00000000000") { setError("Enter the sample NIN 00000000000 to continue."); return; }
    setNin(""); setError(""); setDemoStep(2);
  }
  function submitStudent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!institution || !campus.trim() || studentEmail.toLowerCase().trim() !== "student@example.edu.ng" || studentId.trim().toUpperCase() !== "SAMPLE123") {
      setError("Choose an institution and campus, then use the sample email and student ID shown below."); return;
    }
    setInstitution(""); setCampus(""); setStudentEmail(""); setStudentId(""); setError(""); setDemoStep(3);
  }
  const field = "mt-2 min-h-12 w-full rounded-xl border border-white/15 bg-white/[0.03] px-3.5 text-sm text-white placeholder:text-slate-500";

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
      {step === 0 && <div className="mt-6 border-t border-white/10 pt-5"><h3 className="text-lg font-bold text-white">Start with your account</h3><p className="mt-2 text-sm leading-6 text-slate-300">Sign in through the account preview first. Once that step is complete, return here to continue.</p><Link href="/account" className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-nca-red px-5 text-sm font-bold text-white hover:bg-nca-red-dark">Go to account</Link></div>}
      {step === 1 && <form onSubmit={submitNin} className="mt-6 space-y-4 border-t border-white/10 pt-5"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-300">Step 2 of 4</p><h3 className="mt-2 text-lg font-bold text-white">Government identity</h3><p className="mt-2 text-sm leading-6 text-slate-300">Enter your NIN to see how identity confirmation would work with an approved provider.</p></div><p className="text-xs leading-5 text-slate-400">Preview only: use <strong className="text-slate-200">00000000000</strong>. Never enter your real NIN. Nothing is sent, stored or checked against official records.</p><label className="block text-sm font-semibold text-slate-200">National Identification Number (NIN)<input type="text" inputMode="numeric" autoComplete="off" maxLength={11} required value={nin} onChange={e => { const value = e.target.value; if (/^0{0,11}$/.test(value)) { setNin(value); setError(""); } else { setError("For your privacy, enter only the sample NIN 00000000000."); } }} placeholder="00000000000" aria-invalid={Boolean(error)} className={field} /></label>{error && <p role="alert" className="text-sm text-red-300">{error}</p>}<button type="submit" className="min-h-11 rounded-xl bg-nca-red px-5 text-sm font-bold text-white hover:bg-nca-red-dark">Continue</button></form>}
      {step === 2 && <form onSubmit={submitStudent} className="mt-6 space-y-4 border-t border-white/10 pt-5"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-300">Step 3 of 4</p><h3 className="mt-2 text-lg font-bold text-white">Student details</h3><p className="mt-2 text-sm leading-6 text-slate-300">Choose an institution and enter sample details to explore student verification.</p></div><p className="text-xs leading-5 text-slate-400">Use sample information only. No email is sent and no student ID is uploaded, stored or reviewed.</p><label className="block text-sm font-semibold text-slate-200">Institution<select required value={institution} onChange={e => { setInstitution(e.target.value); setError(""); }} className={field}><option value="">Choose an institution</option>{CAMPUSES.slice(1).map(item => <option key={item.name} value={item.name}>{item.name}</option>)}</select></label><label className="block text-sm font-semibold text-slate-200">Campus<input required maxLength={80} value={campus} onChange={e => setCampus(e.target.value)} placeholder="Example: Main campus" className={field} /></label><label className="block text-sm font-semibold text-slate-200">Institutional email<input required type="email" autoComplete="off" value={studentEmail} onChange={e => setStudentEmail(e.target.value)} placeholder="student@example.edu.ng" className={field} /><span className="mt-1 block text-xs font-normal text-slate-400">Use student@example.edu.ng for this preview.</span></label><label className="block text-sm font-semibold text-slate-200">Student ID reference<input required autoComplete="off" value={studentId} onChange={e => setStudentId(e.target.value)} placeholder="SAMPLE123" className={field} /><span className="mt-1 block text-xs font-normal text-slate-400">Use SAMPLE123 for this preview.</span></label>{error && <p role="alert" className="text-sm text-red-300">{error}</p>}<button type="submit" className="min-h-11 rounded-xl bg-nca-red px-5 text-sm font-bold text-white hover:bg-nca-red-dark">Continue</button></form>}
      {step === 3 && <section className="mt-6 border-t border-white/10 pt-5" aria-labelledby="ownership-title"><p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-300">Step 4 of 4</p><h3 id="ownership-title" className="mt-2 text-lg font-bold text-white">Account ownership</h3><p className="mt-2 text-sm leading-6 text-slate-300">When available, an approved provider may request a liveness or face-match check. This preview does not open your camera or check your identity.</p><button type="button" onClick={() => setDemoStep(4)} className="mt-4 min-h-11 rounded-xl bg-nca-red px-5 text-sm font-bold text-white hover:bg-nca-red-dark">Preview ownership check</button></section>}
      {step === stages.length && <div role="status" className="mt-6 border-t border-white/10 pt-5"><h3 className="text-lg font-bold text-white">Preview complete</h3><p className="mt-2 text-sm leading-6 text-slate-300">You have explored each step. No information was submitted and no identity was verified.</p><button type="button" onClick={() => { setDemoStep(1); setError(""); }} className="mt-3 min-h-11 text-sm font-semibold text-blue-300 hover:text-blue-200">Review verification steps</button></div>}
      <p className="mt-3 text-xs leading-5 text-slate-400">Progress stays in this browser tab; the entered details are not saved.</p>
    </section>}
    <Link href="/safety" className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-blue-300 hover:text-blue-200">Read trust &amp; safety guidance →</Link>
  </>;
}
