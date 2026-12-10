import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Help & Safety | NCA Campus Market",
  description:
    "How to buy and sell safely on NCA Campus Market, how to report a listing, and how to contact support.",
};

const FAQS = [
  {
    question: "How do I contact a seller?",
    answer:
      "Open a listing and use the WhatsApp or call action in the seller card. Agree on a public campus meet-up before you travel.",
  },
  {
    question: "Can I pay through NCA?",
    answer:
      "No. Version 1 does not include checkout, escrow, or a wallet. Inspect the item in person and pay the seller directly when you are satisfied.",
  },
  {
    question: "How do I save a listing?",
    answer:
      "Tap the bookmark on any advert card or detail page. Saved items are stored on your device and can be viewed in the Saved section.",
  },
  {
    question: "What should I do if a listing looks suspicious?",
    answer:
      "Use “Report this advert” on the listing page. Choose the closest reason and add any details that will help the moderation team.",
  },
];

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-nca-canvas">
      <section className="border-b border-white/[0.06]">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
          <nav aria-label="Breadcrumb" className="text-[11px] text-slate-400">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-1.5 text-slate-600">/</span>
            <span className="text-slate-300">Help & safety</span>
          </nav>
          <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.18em] text-blue-300">
            Support centre
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Help &amp; safety
          </h1>
          <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-slate-400">
            Clear guidance for buying, selling, and meeting safely on campus.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href="/browse"
              className="rounded-xl bg-nca-red px-4 py-2 text-[12px] font-bold text-white transition-colors hover:bg-nca-red-dark"
            >
              Browse listings
            </Link>
            <a
              href="mailto:support@ncacampus.com.ng"
              className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-[12px] font-semibold text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white"
            >
              Email support
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl space-y-4 px-4 py-8 sm:px-6">
        <section id="safety" className="scroll-mt-24 rounded-2xl border border-white/10 bg-nca-card p-5">
          <div className="flex items-center gap-2">
            <Icon name="shield" className="h-5 w-5 text-emerald-400" />
            <h2 className="text-lg font-bold text-white">Buying safely</h2>
          </div>
          <ul className="mt-3 space-y-2 text-[12.5px] leading-relaxed text-slate-300">
            <li>• Meet in an open, busy campus area during the day.</li>
            <li>• Inspect the item carefully before paying.</li>
            <li>• Do not send advance payments to someone you have not met.</li>
            <li>• Keep a friend informed when meeting a new seller.</li>
            <li>• If something feels wrong, leave and report the listing.</li>
          </ul>
        </section>

        <section id="selling" className="scroll-mt-24 rounded-2xl border border-white/10 bg-nca-card p-5">
          <div className="flex items-center gap-2">
            <Icon name="tag" className="h-5 w-5 text-blue-300" />
            <h2 className="text-lg font-bold text-white">Selling safely</h2>
          </div>
          <ul className="mt-3 space-y-2 text-[12.5px] leading-relaxed text-slate-300">
            <li>• Use clear, current photos and describe any faults honestly.</li>
            <li>• Meet in public and bring a friend for high-value items.</li>
            <li>• Confirm payment before handing over the item.</li>
            <li>• Do not share bank passwords, OTPs, or account credentials.</li>
          </ul>
          <p className="mt-3 rounded-xl border border-amber-400/15 bg-amber-400/[0.04] px-3 py-2 text-[11.5px] leading-relaxed text-slate-400">
            New advert posting is not enabled in this preview build. The seller
            dashboard currently shows sample data while the creation API is being
            connected.
          </p>
        </section>

        <section id="report" className="scroll-mt-24 rounded-2xl border border-white/10 bg-nca-card p-5">
          <div className="flex items-center gap-2">
            <Icon name="help" className="h-5 w-5 text-red-300" />
            <h2 className="text-lg font-bold text-white">Report a listing</h2>
          </div>
          <p className="mt-2 text-[12.5px] leading-relaxed text-slate-300">
            Open the advert and choose <strong>Report this advert</strong> in the
            safety card. Reports are sent to the moderation team and are not shown
            to the seller. For urgent safety concerns, contact your campus security
            first, then email support.
          </p>
          <a
            href="mailto:support@ncacampus.com.ng?subject=Listing%20report"
            className="mt-3 inline-flex text-[12px] font-semibold text-blue-300 hover:text-blue-200"
          >
            Email the support team →
          </a>
        </section>

        <section id="promotions" className="scroll-mt-24 rounded-2xl border border-white/10 bg-nca-card p-5">
          <div className="flex items-center gap-2">
            <Icon name="star" className="h-5 w-5 text-amber-300" />
            <h2 className="text-lg font-bold text-white">Promotions</h2>
          </div>
          <p className="mt-2 text-[12.5px] leading-relaxed text-slate-300">
            Featured placements and seller upgrades are controlled by platform
            feature switches. This preview does not expose a payment flow, so no
            promotion can be purchased here.
          </p>
        </section>

        <section className="rounded-2xl border border-white/10 bg-nca-card p-5">
          <h2 className="text-lg font-bold text-white">Common questions</h2>
          <div className="mt-3 divide-y divide-white/[0.06]">
            {FAQS.map((item) => (
              <details key={item.question} className="group py-3">
                <summary className="cursor-pointer list-none text-[12.5px] font-semibold text-slate-200 marker:hidden">
                  <span className="flex items-center justify-between gap-3">
                    {item.question}
                    <Icon
                      name="chevronDown"
                      className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180"
                    />
                  </span>
                </summary>
                <p className="mt-2 text-[12px] leading-relaxed text-slate-400">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
          <p className="text-[11.5px] text-slate-400">
            Still need help? Email{" "}
            <a
              href="mailto:support@ncacampus.com.ng"
              className="font-semibold text-blue-300 hover:text-blue-200"
            >
              support@ncacampus.com.ng
            </a>
          </p>
          <Link href="/legal" className="text-[11.5px] font-semibold text-slate-300 hover:text-white">
            Read policies →
          </Link>
        </div>
      </div>
    </div>
  );
}
