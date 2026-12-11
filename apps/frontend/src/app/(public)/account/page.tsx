import type { Metadata } from "next";
import Link from "next/link";
import AccountPreview from "@/components/account/AccountPreview";

export const metadata: Metadata = {
  title: "Account | NCA Campus Market",
  description: "Account access for buyers and sellers on NCA Campus Market.",
  robots: { index: false },
};

const stages = [
  { title: "Account access", text: "Use a supported sign-in method to access your account." },
  { title: "Student verification", text: "Complete the required identity and student checks separately." },
  { title: "Marketplace participation", text: "Buy, sell and connect with your campus community." },
];

export default function AccountPage() {
  return (
    <div className="account-page mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-300">
        <Link href="/" className="hover:text-white">Home</Link><span className="mx-2 text-slate-500" aria-hidden="true">/</span><span aria-current="page">Account</span>
      </nav>
      <div className="mt-5 grid items-start gap-7 lg:mt-7 lg:grid-cols-2 lg:gap-12">
        <div className="order-2 lg:order-1 lg:py-1">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">Your campus marketplace</p>
          <h1 className="mt-2 max-w-xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">One account for campus trading</h1>
          <p className="mt-3 max-w-lg text-sm leading-7 text-slate-300 sm:text-base">Buy and sell with your campus community, all in one place.</p>
          <div className="mt-6">
            <h2 className="text-sm font-bold text-white">Your account journey</h2>
            <ol className="mt-4 space-y-4">
              {stages.map((stage, index) => (
                <li key={stage.title} className="flex items-start gap-3">
                  <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-blue-300/20 bg-blue-400/10 text-xs font-bold text-blue-200">{index + 1}</span>
                  <div><h3 className="text-sm font-semibold text-white">{stage.title}</h3><p className="mt-0.5 text-sm leading-6 text-slate-300">{stage.text}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <Link href="/safety" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-blue-300 hover:text-blue-200">Explore trust &amp; safety →</Link>
        </div>
        <div className="order-1 lg:order-2"><AccountPreview /></div>
      </div>
    </div>
  );
}
