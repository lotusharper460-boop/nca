import type { Metadata } from "next";
import Icon, { type IconName } from "@/components/ui/Icon";
import AccountPreview from "@/components/account/AccountPreview";

export const metadata: Metadata = {
  title: "Sign in | NCA Campus Market",
  description: "Sign in or explore account access on NCA Campus Market.",
  robots: { index: false },
};

const benefits: { icon: IconName; title: string; detail: string }[] = [
  { icon: "search", title: "Discover on campus", detail: "Find the things you need from your campus community." },
  { icon: "tag", title: "Buy and sell", detail: "Explore listings and reach students nearby." },
  { icon: "shield", title: "Trade with care", detail: "Find practical safety guidance for every exchange." },
];

export default function AccountPage() {
  return <div className="account-page mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
    <div className="grid overflow-hidden rounded-2xl border border-white/10 bg-nca-card lg:min-h-[560px] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
      <div className="flex items-center justify-center px-5 py-10 sm:px-10 sm:py-14"><div className="w-full max-w-sm"><AccountPreview /></div></div>
      <aside aria-labelledby="marketplace-title" className="border-t border-white/10 bg-[#0b1526] px-5 py-8 sm:px-8 lg:border-l lg:border-t-0 lg:px-10 lg:py-12">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">NCA Campus Market</p><h2 id="marketplace-title" className="mt-2 text-xl font-bold tracking-tight text-white">Your campus, connected.</h2>
        <div className="mt-6 space-y-3">{benefits.map(item => <div key={item.title} className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] p-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300"><Icon name={item.icon} className="h-5 w-5" /></span><div><h3 className="text-sm font-bold text-white">{item.title}</h3><p className="mt-1 text-sm leading-6 text-slate-400">{item.detail}</p></div></div>)}</div>
      </aside>
    </div>
  </div>;
}
