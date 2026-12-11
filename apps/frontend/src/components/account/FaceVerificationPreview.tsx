"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";

export default function FaceVerificationPreview({ onComplete }: { onComplete: () => void }) {
  const [screen, setScreen] = useState<"intro" | "capture">("intro");
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (screen === "capture") heading.current?.focus(); }, [screen]);

  return <section className="mt-6 border-t border-white/10 pt-5" aria-labelledby="ownership-title">
    <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-300">Step 4 of 4</p>
    <h3 id="ownership-title" className="mt-2 text-lg font-bold text-white">Face verification</h3>
    <p className="mt-2 text-sm leading-6 text-slate-300">An identity verification provider may use a face and liveness check to help confirm that you are the person registering.</p>
    <div className="mt-5 rounded-2xl border border-white/10 bg-nca-card p-5 sm:p-6">
      <div className="flex items-start gap-3"><span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300"><Icon name="shield" className="h-5 w-5" /></span><div><p className="text-sm font-bold text-white">Identity verification provider</p><p className="mt-1 text-xs leading-5 text-slate-400">Provider not selected · Interface preview</p></div></div>
      {screen === "intro" ? <div className="mt-5"><h4 className="text-base font-bold text-white">Before you continue</h4><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300 marker:text-blue-300"><li>Find a well-lit place and face the camera.</li><li>Remove anything covering your face and follow the provider’s instructions.</li><li>Review the provider’s privacy information and permissions before continuing.</li></ul><p className="mt-4 text-xs leading-5 text-slate-400">Preview only: no provider is connected. Your camera will not open, and no image or biometric data will be collected.</p><button type="button" onClick={() => setScreen("capture")} className="mt-5 min-h-11 w-full rounded-xl bg-nca-red px-5 text-sm font-bold text-white hover:bg-nca-red-dark sm:w-auto">Continue to face check</button></div> : <div className="mt-5"><h4 ref={heading} tabIndex={-1} className="text-base font-bold text-white">Position your face</h4><p className="mt-1 text-sm leading-6 text-slate-300">Centre your face in the frame and follow the on-screen instructions when the service becomes available.</p><div aria-label="Camera frame placeholder; camera is off" className="mt-4 flex min-h-48 items-center justify-center rounded-xl border border-dashed border-white/20 bg-[#08111f]"><div aria-hidden="true" className="flex h-36 w-28 items-center justify-center rounded-[50%] border-2 border-dashed border-blue-300/35"><Icon name="user" className="h-10 w-10 text-slate-500" /></div></div><p role="note" className="mt-3 text-xs leading-5 text-slate-400">Camera is off. This is a visual preview only; no face or liveness check will be performed.</p><div className="mt-4 flex flex-wrap gap-2"><button type="button" onClick={onComplete} className="min-h-11 rounded-xl bg-nca-red px-5 text-sm font-bold text-white hover:bg-nca-red-dark">Complete preview</button><button type="button" onClick={() => setScreen("intro")} className="min-h-11 rounded-xl border border-white/15 px-4 text-sm font-semibold text-slate-200 hover:bg-white/5">Back</button></div></div>}
    </div>
  </section>;
}
