import Link from "next/link";
import Icon from "@/components/ui/Icon";

export default function AccountPreview() {
  return (
    <section aria-labelledby="account-access-title" className="overflow-hidden rounded-2xl border border-white/10 bg-nca-card shadow-xl shadow-black/10">
      <div className="border-b border-white/10 bg-white/[0.02] px-5 py-5 sm:px-7">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-300">One account · Buyers &amp; sellers</p>
        <h2 id="account-access-title" className="mt-2 text-xl font-bold text-white">Sign in or create your account</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">The same sign-in and verification route is planned for everyone on NCA Campus Market.</p>
      </div>
      <div className="space-y-5 px-5 py-6 sm:px-7">
        <div className="rounded-xl border border-amber-400/20 bg-amber-400/[0.06] p-4 text-sm leading-6 text-amber-100"><strong>Not available yet.</strong> Google sign-in, phone OTP and account registration are not connected. No account can be created or accessed here yet.</div>
        <div>
          <button type="button" disabled aria-describedby="google-unavailable" className="flex min-h-12 w-full cursor-not-allowed items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/[0.05] px-4 text-sm font-bold text-slate-300 opacity-65"><span aria-hidden="true" className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-base font-bold text-blue-600">G</span>Continue with Google</button>
          <p id="google-unavailable" className="mt-2 text-center text-xs leading-5 text-slate-400">Google authentication is not configured in this preview.</p>
        </div>
        <div className="space-y-4 border-t border-white/10 pt-5">
          <h3 className="text-sm font-bold text-white">How the planned flow works</h3>
          <ol className="space-y-4">
            <li className="flex gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-400/10 text-xs font-bold text-blue-200">1</span><div><p className="text-sm font-semibold text-white">Continue with Google</p><p className="mt-1 text-sm leading-6 text-slate-300">Use a verified Google email for account access and registration.</p></div></li>
            <li className="flex gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-400/10 text-xs font-bold text-blue-200">2</span><div><p className="text-sm font-semibold text-white">Confirm your phone number</p><p className="mt-1 text-sm leading-6 text-slate-300">Verify your number with a one-time code after Google sign-in.</p></div></li>
            <li className="flex gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-400/10 text-xs font-bold text-blue-200">3</span><div><p className="text-sm font-semibold text-white">Complete identity checks</p><p className="mt-1 text-sm leading-6 text-slate-300">Continue through the required identity, student and ownership checks when available.</p></div></li>
          </ol>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-1 border-t border-white/10 pt-4"><Link href="/verification" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-blue-300 hover:text-blue-200">View verification layers <Icon name="arrowRight" className="h-4 w-4" /></Link><Link href="/browse" className="inline-flex min-h-11 items-center text-sm font-semibold text-slate-300 hover:text-white">Browse listings</Link></div>
      </div>
    </section>
  );
}
