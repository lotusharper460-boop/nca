import type { Metadata } from "next";
import Link from "next/link";
import AccountPreview from "@/components/account/AccountPreview";

export const metadata: Metadata = {
  title: "Account | NCA Campus Market",
  description: "Sign in or explore the account preview on NCA Campus Market.",
  robots: { index: false },
};

export default function AccountPage() {
  return (
    <div className="account-page mx-auto max-w-lg px-4 py-8 sm:px-6 sm:py-10">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-300">
        <Link href="/" className="hover:text-white">Home</Link><span className="mx-2 text-slate-500" aria-hidden="true">/</span><span aria-current="page">Account</span>
      </nav>
      <div className="mt-5"><AccountPreview /></div>
    </div>
  );
}
