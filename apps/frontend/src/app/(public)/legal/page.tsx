import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Policies | NCA Campus Market",
  description:
    "Marketplace rules, privacy notes, and data controls for NCA Campus Market.",
};

export default function LegalPage() {
  return (
    <div className="min-h-screen bg-nca-canvas">
      <section className="border-b border-white/[0.06]">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
          <nav aria-label="Breadcrumb" className="text-[11px] text-slate-400">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-1.5 text-slate-600">/</span>
            <span className="text-slate-300">Policies</span>
          </nav>
          <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.18em] text-blue-300">
            Marketplace rules
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Policies &amp; terms
          </h1>
          <p className="mt-2 text-[13px] leading-relaxed text-slate-400">
            Last updated 9 December 2026. These notes describe how this preview
            operates. Full legal terms will be published before public launch.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl space-y-4 px-4 py-8 sm:px-6">
        <section id="terms" className="scroll-mt-24 rounded-2xl border border-white/10 bg-nca-card p-5">
          <h2 className="text-lg font-bold text-white">Terms of use</h2>
          <div className="mt-3 space-y-2 text-[12.5px] leading-relaxed text-slate-300">
            <p>
              NCA Campus Market connects campus buyers and sellers. Sellers are
              responsible for the accuracy of their listings, and buyers are
              responsible for inspecting items before paying.
            </p>
            <p>
              Version 1 does not provide checkout, escrow, delivery, or wallet
              services. Payments happen directly between users.
            </p>
            <p>
              Listings that are fraudulent, misleading, unsafe, or prohibited may be
              removed. Accounts that repeatedly break these rules may be suspended.
            </p>
          </div>
        </section>

        <section id="privacy" className="scroll-mt-24 rounded-2xl border border-white/10 bg-nca-card p-5">
          <h2 className="text-lg font-bold text-white">Privacy</h2>
          <div className="mt-3 space-y-2 text-[12.5px] leading-relaxed text-slate-300">
            <p>
              This preview stores your selected campus, saved listings, and
              notification read state in your browser&apos;s local storage. Those
              preferences stay on your device.
            </p>
            <p>
              Contact actions open WhatsApp or your phone app. Information you share
              there is handled by those services. Do not send sensitive documents or
              passwords to another user.
            </p>
            <p>
              For a data question or deletion request, email{" "}
              <a
                href="mailto:support@ncacampus.com.ng"
                className="font-semibold text-blue-300 hover:text-blue-200"
              >
                support@ncacampus.com.ng
              </a>
              .
            </p>
          </div>
        </section>

        <section id="cookies" className="scroll-mt-24 rounded-2xl border border-white/10 bg-nca-card p-5">
          <h2 className="text-lg font-bold text-white">Cookies &amp; local storage</h2>
          <p className="mt-3 text-[12.5px] leading-relaxed text-slate-300">
            The preview uses browser local storage for preferences. It does not use
            advertising cookies. If analytics or other cookies are added later, this
            page will describe them and any choices available to you.
          </p>
        </section>

        <section id="prohibited" className="scroll-mt-24 rounded-2xl border border-white/10 bg-nca-card p-5">
          <h2 className="text-lg font-bold text-white">Prohibited listings</h2>
          <ul className="mt-3 space-y-2 text-[12.5px] leading-relaxed text-slate-300">
            <li>• Weapons, explosives, and other dangerous items.</li>
            <li>• Stolen goods or items the seller cannot legally transfer.</li>
            <li>• Counterfeit products and fake academic credentials.</li>
            <li>• Drugs, controlled substances, and age-restricted products.</li>
            <li>• Financial services, loans, and investment schemes.</li>
          </ul>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
          <p className="text-[11.5px] text-slate-400">
            Questions about a policy?{" "}
            <a
              href="mailto:support@ncacampus.com.ng"
              className="font-semibold text-blue-300 hover:text-blue-200"
            >
              Contact support
            </a>
          </p>
          <Link href="/help" className="text-[11.5px] font-semibold text-slate-300 hover:text-white">
            Help centre →
          </Link>
        </div>
      </div>
    </div>
  );
}
