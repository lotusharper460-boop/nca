import Link from "next/link";
import Icon from "@/components/ui/Icon";

export default function AccountPreview() {
  return (
    <section aria-labelledby="account-access-title" className="rounded-2xl border border-white/10 bg-nca-card p-5 sm:p-7">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-300">For buyers &amp; sellers</p>
      <h2 id="account-access-title" className="mt-2 text-xl font-bold text-white sm:text-2xl">Your account</h2>
      <p className="mt-2 text-sm leading-6 text-slate-300">One account is planned for buying and selling across campus.</p>

      <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm leading-6 text-slate-300">
        Sign-in and registration aren’t available yet. You can browse listings without an account.
      </div>
      <Link href="/browse" className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-nca-red px-5 text-sm font-bold text-white transition-colors hover:bg-nca-red-dark active:bg-red-800 motion-reduce:transition-none sm:w-auto">
        Browse listings <Icon name="arrowRight" className="h-4 w-4" />
      </Link>

      <div className="mt-6 border-t border-white/10 pt-5">
        <p className="text-sm leading-6 text-slate-300">Account sign-in is separate from phone, identity and student verification. <Link href="/verification" className="font-semibold text-blue-300 underline-offset-4 hover:text-blue-200 hover:underline">Learn about verification</Link>.</p>
        <p className="mt-3 flex items-start gap-2 text-xs leading-5 text-slate-400"><Icon name="shield" className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" /><span>Never share your password or one-time codes with another user.</span></p>
      </div>
    </section>
  );
}
