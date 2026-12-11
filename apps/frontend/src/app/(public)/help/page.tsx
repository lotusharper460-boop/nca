import type { Metadata } from "next";
import Link from "next/link";
import Icon, { type IconName } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Help & Safety | NCA Campus Market",
  description: "Guidance for buying, selling, payments, campus safety and support on NCA Campus Market.",
};

const GUIDES: { id: string; title: string; icon: IconName; points: string[]; note?: string }[] = [
  { id: "safety", title: "Buying safely", icon: "shield", points: ["Check the item, condition and agreed price in person before paying.", "Ask questions, compare the listing with the item and walk away if something feels wrong.", "A verification badge is not a guarantee. Make your own checks before trading."] },
  { id: "selling", title: "Selling safely", icon: "tag", points: ["Use clear, current photos; describe faults, authenticity and pricing honestly.", "Respond respectfully, agree on the details and confirm payment independently before handing over an item.", "Never share banking passwords, one-time codes or account credentials."], note: "Selling and advert management are not currently available in this preview." },
  { id: "payments", title: "Payments & transactions", icon: "check", points: ["NCA does not currently provide checkout, escrow or a wallet. Any payment arrangement is between the buyer and seller.", "Avoid advance payments to someone you have not met. Sellers should verify funds in their own bank app, not rely on screenshots or alerts.", "Agree on the item, price and payment method before meeting; keep a record of the agreement."] },
  { id: "scams", title: "Scam prevention", icon: "help", points: ["Be cautious of fake payment alerts, impersonation, suspicious links and pressure to act quickly.", "Do not share passwords, PINs, one-time codes or sensitive documents. Contact your bank using its official channels if financial details are at risk.", "Fraudulent adverts, impersonation, harassment and other prohibited activity should be reported."] },
  { id: "meetups", title: "Safe campus meet-ups", icon: "pin", points: ["Meet in a busy, public campus area during the day. Tell someone you trust where you are going.", "Agree on a location before travelling and consider bringing a friend, especially for valuable items.", "If you feel unsafe, leave. For urgent danger, contact campus security or local emergency services first."] },
  { id: "report", title: "Reporting & moderation", icon: "help", points: ["For a live listing, use Report listing on its detail page if available. Example listings cannot be reported.", "If the report cannot be submitted, or you need to report a user or behaviour, email support with the listing link and relevant details.", "A submitted report can be reviewed by moderation. Outcomes, updates and response times are not guaranteed." ] },
  { id: "account", title: "Account & technical support", icon: "settings", points: ["Choose your campus using the campus selector in the header. Saved listings and the selection are stored in your browser on this device.", "Account access and profile settings are not connected in this preview. The notification feed is also a preview, not a live notification service.", "For website errors, missing listings, account questions or data requests, contact support and describe the problem without sharing passwords or one-time codes."] },
  { id: "disputes", title: "Refunds & disputes", icon: "chat", points: ["If an item differs from its description, do not complete the trade until you are comfortable. Raise the issue with the other party where safe.", "NCA does not currently provide an integrated refund or dispute-resolution service. Contact support about misleading listings and contact your payment provider about payment issues.", "Keep relevant records, but never send passwords or sensitive documents to another user."] },
];

const FAQ_GROUPS = [
  { title: "Buying", items: [
    ["How do I contact a seller?", "Open the listing and use an enabled contact option if one is available. Example-listing contact buttons are demonstrations; preview messages are not sent."],
    ["How do I know if a seller is trustworthy?", "Ask questions, inspect the item and meet safely. A verification badge alone does not guarantee a safe transaction."],
    ["Can I negotiate the price?", "Ask the seller where contact is available. Some listings indicate whether a price is negotiable; example labels are for demonstration only."],
    ["What should I inspect before buying?", "Check that the item matches its description and test its condition and any important features before paying."],
    ["What if the item differs from its description?", "Do not complete the trade unless you are comfortable. Raise the issue where safe and report a misleading live listing or contact support."],
  ] },
  { title: "Selling", items: [
    ["How do I post an advert?", "Advert posting is not currently available in this preview."],
    ["How do I edit or remove my listing?", "Advert management is not currently available in this preview. Contact support with a listing link if you need help."],
    ["How do I respond to interested buyers?", "Live in-platform messaging is not connected in this preview. Example conversations do not send messages."],
    ["Can I sell on multiple campuses?", "Advert creation and campus selection for sellers are not available in this preview, so this is not currently supported."],
    ["Why is my listing not visible?", "Check the selected campus and filters. If a live listing is still missing, contact support with its link or details; demo listings are examples only."],
  ] },
  { title: "Payments & safety", items: [
    ["Can I pay through NCA Campus Market?", "No. There is currently no integrated checkout. Buyers and sellers make any payment arrangements directly."],
    ["Does NCA hold payments?", "No. NCA does not currently provide escrow or a wallet."],
    ["What if a seller asks for advance payment?", "Avoid paying someone you have not met. Inspect the item first and walk away if you feel pressured or unsafe."],
    ["What if I think I have been scammed?", "If you are in immediate danger, contact campus security or emergency services first. Contact your payment provider through its official channels and report the listing or email support."],
    ["How do I report suspicious activity?", "Use Report listing on a live advert if available, or email support with the listing link and relevant details. Do not send passwords or one-time codes."],
  ] },
  { title: "Account & support", items: [
    ["How do I change my selected campus?", "Use the campus selector in the header and choose a campus or All Campuses."],
    ["How do I save a listing?", "Select the bookmark on a listing. Saved items are stored in your browser on this device and appear on the Saved page."],
    ["Why am I not receiving notifications?", "The notification feed in this preview contains examples and is not a live notification service. Contact support if you need help with the site."],
    ["How do I contact support?", "Email support@ncacampus.com.ng with a description of your question and any relevant listing link."],
    ["How long does it take to resolve a report?", "A response or resolution time has not been established. Contact support if you have further information; for urgent danger, contact campus security or emergency services."],
  ] },
];

export default function HelpPage() {
  return (
    <div className="help-page bg-nca-canvas">
      <section className="border-b border-white/[0.06]">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-400"><Link href="/" className="hover:text-white">Home</Link><span aria-hidden="true" className="mx-2">/</span><span aria-current="page" className="text-slate-300">Help &amp; safety</span></nav>
          <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-blue-300">Support centre</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Help &amp; safety</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">Practical guidance for buying, selling and meeting safely on campus.</p>
          <div className="mt-4 flex flex-wrap gap-2"><a href="mailto:support@ncacampus.com.ng" className="inline-flex min-h-11 items-center rounded-xl bg-nca-red px-4 text-sm font-bold text-white hover:bg-nca-red-dark">Contact support</a><a href="#questions" className="inline-flex min-h-11 items-center rounded-xl border border-white/15 px-4 text-sm font-semibold text-slate-200 hover:bg-white/5">Browse common questions</a></div>
        </div>
      </section>
      <div className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6 lg:px-8">
        <section aria-labelledby="quick-help-title" className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"><h2 id="quick-help-title" className="text-base font-bold text-white">Quick help</h2><p className="mt-1 text-sm leading-relaxed text-slate-300">For urgent danger, contact campus security or local emergency services first. For ordinary marketplace questions or reports, email support.</p><nav aria-label="Help topics" className="mt-3 flex flex-wrap gap-2"><a href="#safety" className="rounded-full border border-white/15 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/5">Buying safely</a><a href="#selling" className="rounded-full border border-white/15 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/5">Selling safely</a><a href="#report" className="rounded-full border border-white/15 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/5">Report a problem</a><a href="#account" className="rounded-full border border-white/15 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/5">Account &amp; technical</a></nav></section>
        <div className="grid items-start gap-4 md:grid-cols-2">
          {GUIDES.map((guide) => <section key={guide.id} id={guide.id} className="scroll-mt-24 rounded-2xl border border-white/10 bg-nca-card p-5 sm:p-6" aria-labelledby={`${guide.id}-title`}><div className="flex items-center gap-2"><Icon name={guide.icon} className="h-5 w-5 shrink-0 text-blue-300" /><h2 id={`${guide.id}-title`} className="text-lg font-bold text-white">{guide.title}</h2></div><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-300 marker:text-blue-300">{guide.points.map((point) => <li key={point}>{point}</li>)}</ul>{guide.note && <p className="mt-4 rounded-xl border border-amber-300/20 bg-amber-400/[0.06] px-3 py-2 text-sm text-amber-100">{guide.note}</p>}{guide.id === "scams" && <Link href="/legal#prohibited" className="mt-3 inline-flex min-h-10 items-center text-sm font-semibold text-blue-300 hover:text-blue-200">View marketplace restrictions →</Link>}{guide.id === "account" && <Link href="/legal#privacy" className="mt-3 inline-flex min-h-10 items-center text-sm font-semibold text-blue-300 hover:text-blue-200">Privacy information →</Link>}</section>)}
        </div>
        <section id="questions" className="scroll-mt-24 rounded-2xl border border-white/10 bg-nca-card p-5 sm:p-6"><h2 className="text-xl font-bold text-white">Common questions</h2><p className="mt-1 text-sm text-slate-300">Choose a question to see its answer.</p><div className="mt-4 grid gap-x-8 gap-y-5 lg:grid-cols-2">{FAQ_GROUPS.map((group) => <div key={group.title}><h3 className="text-sm font-bold uppercase tracking-[0.1em] text-blue-300">{group.title}</h3><div className="mt-2 divide-y divide-white/10">{group.items.map(([question, answer]) => <details key={question} className="group"><summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-semibold text-slate-100 hover:text-white [&::-webkit-details-marker]:hidden">{question}<Icon name="chevronDown" className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180 motion-reduce:transition-none" /></summary><p className="pb-4 pr-6 text-sm leading-relaxed text-slate-300">{answer}</p></details>)}</div></div>)}</div></section>
        <section id="promotions" className="scroll-mt-24 rounded-2xl border border-white/10 bg-nca-card p-5"><h2 className="font-bold text-white">Promotions</h2><p className="mt-1 text-sm leading-relaxed text-slate-300">Promotions cannot currently be purchased in this preview.</p></section>
        <section aria-labelledby="support-title" className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"><div><h2 id="support-title" className="font-bold text-white">Still need help?</h2><p className="mt-1 text-sm leading-relaxed text-slate-300">Contact support about account issues, site errors, reports or unresolved concerns.</p></div><div className="flex flex-wrap gap-2"><a href="mailto:support@ncacampus.com.ng" className="inline-flex min-h-11 items-center rounded-xl bg-nca-red px-4 text-sm font-bold text-white hover:bg-nca-red-dark">Email support</a><Link href="/safety" className="inline-flex min-h-11 items-center rounded-xl border border-white/15 px-4 text-sm font-semibold text-slate-200 hover:bg-white/5">Trust &amp; safety</Link><Link href="/legal" className="inline-flex min-h-11 items-center rounded-xl border border-white/15 px-4 text-sm font-semibold text-slate-200 hover:bg-white/5">Read policies</Link></div></section>
      </div>
    </div>
  );
}
