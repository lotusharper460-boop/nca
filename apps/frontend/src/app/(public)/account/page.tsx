import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import AccountPreview from "@/components/account/AccountPreview";

export const metadata: Metadata = { title: "Account | NCA Campus Market", description: "Learn about the planned account access and verification journey for buyers and sellers.", robots: { index: false } };

export default function AccountPage() {
  return (
    <div className="account-page mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-400"><Link href="/" className="hover:text-white">Home</Link><span className="mx-2" aria-hidden="true">/</span><span aria-current="page">Account</span></nav>
      <div className="mt-6 grid items-start gap-7 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <div className="lg:py-3">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">For buyers &amp; sellers</p>
          <h1 className="mt-2 max-w-xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">One account for your campus marketplace</h1>
          <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300 sm:text-base">A shared account journey, designed around verified access and safer trading on campus.</p>
          <div className="mt-7 space-y-3">{[
            { icon: "user" as const, title: "One sign-in route", text: "Google sign-in followed by phone OTP is the planned route for buyers and sellers." },
            { icon: "shield" as const, title: "Layered verification", text: "Government identity, student status and account ownership checks are planned before full account access." },
            { icon: "help" as const, title: "Safety beyond a badge", text: "Verification can help build trust, but it never guarantees a safe transaction." },
          ].map(item => <div key={item.title} className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300"><Icon name={item.icon} className="h-5 w-5" /></span><div><h2 className="text-sm font-bold text-white">{item.title}</h2><p className="mt-1 text-sm leading-6 text-slate-300">{item.text}</p></div></div>)}</div>
          <Link href="/safety" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-blue-300 hover:text-blue-200">Explore trust &amp; safety →</Link>
        </div>
        <AccountPreview />
      </div>
    </div>
  );
}
