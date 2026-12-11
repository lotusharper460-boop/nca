import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Policies | NCA Campus Market",
  description: "Marketplace rules, privacy notes, and data controls for NCA Campus Market.",
};

const CONTENTS = [
  { id: "terms", label: "Terms of use" },
  { id: "privacy", label: "Privacy" },
  { id: "cookies", label: "Cookies & local storage" },
  { id: "prohibited", label: "Prohibited listings" },
];

const PROHIBITED = [
  "Weapons, explosives, and other dangerous items.",
  "Stolen goods or items the seller cannot legally transfer.",
  "Counterfeit products and fake academic credentials.",
  "Drugs, controlled substances, and age-restricted products.",
  "Financial services, loans, and investment schemes.",
];

export default function LegalPage() {
  return (
    <div className="policy-page bg-nca-canvas">
      <section className="border-b border-white/[0.06]">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-400"><Link href="/" className="hover:text-white">Home</Link><span aria-hidden="true" className="mx-2">/</span><span aria-current="page" className="text-slate-300">Policies</span></nav>
          <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-blue-300">Marketplace rules</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Policies &amp; terms</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">Guidance on using the marketplace and keeping campus trading safe.</p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-400"><span>Last updated: <time dateTime="2026-12-09">9 December 2026</time></span><span>Version: Preview · unversioned</span></div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl items-start gap-5 px-4 py-6 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8 lg:px-8">
        <nav aria-label="Policy contents" className="rounded-2xl border border-white/10 bg-nca-card p-4 lg:sticky lg:top-24">
          <h2 className="text-sm font-bold text-white">Contents</h2>
          <ul className="mt-2 grid grid-cols-1 gap-1 min-[480px]:grid-cols-2 lg:grid-cols-1">
            {CONTENTS.map((item) => <li key={item.id}><a href={`#${item.id}`} className="flex min-h-10 items-center rounded-lg px-3 text-sm text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white">{item.label}</a></li>)}
          </ul>
        </nav>

        <div className="min-w-0 space-y-4">
          <div className="rounded-xl border border-blue-300/20 bg-blue-400/[0.06] px-4 py-3 text-sm leading-relaxed text-slate-200"><strong className="text-white">Preview notice:</strong> These notes describe the preview. Full legal terms will be published before public launch.</div>

          <section id="terms" className="scroll-mt-24 rounded-2xl border border-white/10 bg-nca-card p-5 sm:p-6" aria-labelledby="terms-title">
            <div className="flex items-center gap-2"><Icon name="book" className="h-5 w-5 text-blue-300" /><h2 id="terms-title" className="text-lg font-bold text-white">Terms of use</h2></div>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">NCA Campus Market connects campus buyers and sellers.</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-300 marker:text-blue-300">
              <li>Sellers are responsible for the accuracy of their listings; buyers should inspect items before paying.</li>
              <li>Version 1 does not provide checkout, escrow, delivery, or wallet services. Payments happen directly between users.</li>
              <li>Fraudulent, misleading, unsafe, or prohibited listings may be removed. Accounts that repeatedly break these rules may be suspended.</li>
            </ul>
          </section>

          <section id="privacy" className="scroll-mt-24 rounded-2xl border border-white/10 bg-nca-card p-5 sm:p-6" aria-labelledby="privacy-title">
            <div className="flex items-center gap-2"><Icon name="shield" className="h-5 w-5 text-blue-300" /><h2 id="privacy-title" className="text-lg font-bold text-white">Privacy</h2></div>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-300">
              <p>This preview stores your selected campus, saved listings, and notification read state in your browser’s local storage. Demo account, verification and seller listing progress may also be kept in your browser tab’s session storage. These stay on your device.</p>
              <p>When external contact options are available, information shared through them is handled by those services. Do not send sensitive documents or passwords to another user.</p>
              <p>For a data question or deletion request, email <a href="mailto:support@ncacampus.com.ng" className="font-semibold text-blue-300 underline underline-offset-2 hover:text-blue-200">support@ncacampus.com.ng</a>.</p>
            </div>
          </section>

          <section id="cookies" className="scroll-mt-24 rounded-2xl border border-white/10 bg-nca-card p-5 sm:p-6" aria-labelledby="cookies-title">
            <div className="flex items-center gap-2"><Icon name="settings" className="h-5 w-5 text-blue-300" /><h2 id="cookies-title" className="text-lg font-bold text-white">Cookies &amp; local storage</h2></div>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">The preview uses browser local storage for preferences. It does not use advertising cookies. If analytics or other cookies are added later, this page will describe them and any choices available to you.</p>
          </section>

          <section id="prohibited" className="scroll-mt-24 rounded-2xl border border-red-400/25 bg-red-400/[0.04] p-5 sm:p-6" aria-labelledby="prohibited-title">
            <div className="flex items-center gap-2"><span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-red-300/40 text-sm font-bold text-red-200">!</span><h2 id="prohibited-title" className="text-lg font-bold text-white">Prohibited listings</h2></div>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">The following items and services are not permitted:</p>
            <ul className="mt-3 space-y-2">{PROHIBITED.map((item) => <li key={item} className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-nca-card/70 px-4 py-3 text-sm leading-relaxed text-slate-200"><span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-300" />{item}</li>)}</ul>
          </section>

          <section aria-labelledby="support-title" className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div><h2 id="support-title" className="text-base font-bold text-white">Need help with a policy?</h2><p className="mt-1 max-w-lg text-sm leading-relaxed text-slate-300">Contact support for policy questions, data requests or help with a listing.</p></div>
            <div className="flex flex-wrap gap-2"><a href="mailto:support@ncacampus.com.ng" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-nca-red px-4 text-sm font-bold text-white hover:bg-nca-red-dark">Contact support</a><Link href="/help" className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/15 px-4 text-sm font-semibold text-slate-200 hover:bg-white/5">Help centre →</Link></div>
          </section>
        </div>
      </div>
    </div>
  );
}
