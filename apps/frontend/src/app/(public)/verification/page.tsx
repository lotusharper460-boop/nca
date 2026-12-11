import type { Metadata } from "next";
import Link from "next/link";
import Icon, { type IconName } from "@/components/ui/Icon";
import VerificationDemo from "@/components/account/VerificationDemo";

export const metadata: Metadata = { title: "Verification | NCA Campus Market", description: "Explore the planned identity and trust checks for buyers and sellers.", robots: { index: false } };

const layers: { title: string; icon: IconName; description: string; checks: string[] }[] = [
  { title: "Account identity", icon: "user", description: "A common starting point for buyers and sellers.", checks: ["Google sign-in using a verified email, followed by phone number OTP.", "Unique registration and checks for suspicious registration attempts."] },
  { title: "Government identity", icon: "shield", description: "Identity confirmation through an approved integration.", checks: ["NINAuth identity confirmation against official records through an approved provider, subject to integration.", "Designed to receive a verification result rather than unnecessarily retain raw NIN."] },
  { title: "Student identity", icon: "cap", description: "Confirm a connection to an institution and campus.", checks: ["Institutional email verification and student ID review.", "Institution and campus confirmation; manual review when information does not match."] },
  { title: "Account ownership", icon: "check", description: "Help confirm the person registering is completing the checks.", checks: ["Approved provider-supported liveness and face-match checks where appropriate.", "Flag suspicious repeated verification attempts for review."] },
  { title: "Behavioural trust", icon: "help", description: "Safety checks continue beyond registration.", checks: ["Review suspicious listings, repeated complaints and unusual account activity.", "Identify suspicious transaction patterns where data is available, and review reported accounts before action."] },
];

export default function VerificationPage() {
  return <div className="account-page mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8">
    <nav aria-label="Breadcrumb" className="text-xs text-slate-400"><Link href="/" className="hover:text-white">Home</Link><span aria-hidden="true" className="mx-2">/</span><span aria-current="page">Verification</span></nav>
    <div className="mt-5"><p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">One route for everyone</p><h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">A layered approach to trust</h1><p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">The planned verification journey for buyers and sellers, from account access to ongoing marketplace safety.</p></div>
    <div className="mt-5 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] p-4 text-sm leading-6 text-amber-100"><strong>Preview only.</strong> Account sign-in, phone OTP, identity checks, student review, ownership checks and behavioural monitoring are not connected. The steps below describe the proposed journey, not completed checks.</div>
    <div className="mt-6 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-7"><div className="order-2 space-y-3 lg:order-1">{layers.map((layer, index) => <section key={layer.title} className="rounded-2xl border border-white/10 bg-nca-card p-5 sm:p-6"><div className="flex items-start gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300"><Icon name={layer.icon} className="h-5 w-5" /></span><div className="min-w-0"><p className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue-300">Layer {index + 1}</p><h2 className="mt-1 text-lg font-bold text-white">{layer.title}</h2><p className="mt-1 text-sm leading-6 text-slate-300">{layer.description}</p></div></div><ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300 marker:text-blue-300">{layer.checks.map(check => <li key={check}>{check}</li>)}</ul></section>)}</div>
      <div className="order-1 lg:order-2 lg:sticky lg:top-24"><VerificationDemo /></div>
    </div>
    <section className="mt-5 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6"><h2 className="text-lg font-bold text-white">Verification is not a guarantee</h2><p className="mt-2 text-sm leading-6 text-slate-300">Even when checks become available, they will not guarantee honest behaviour, authentic products or safe transactions. Badges on example listings are illustrative. Inspect items, verify payments independently and meet safely.</p><Link href="/safety" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-blue-300 hover:text-blue-200">Explore trust &amp; safety →</Link></section>
  </div>;
}
