import type { Metadata } from "next";
import Link from "next/link";
import VerificationDemo from "@/components/account/VerificationDemo";

export const metadata: Metadata = {
  title: "Verification | NCA Campus Market",
  description: "Learn about verification and see the steps for buyers and sellers.",
  robots: { index: false },
};

export default function VerificationPage() {
  return <div className="account-page mx-auto max-w-4xl px-4 py-7 sm:px-6 lg:px-8">
    <nav aria-label="Breadcrumb" className="text-xs text-slate-400"><Link href="/" className="hover:text-white">Home</Link><span aria-hidden="true" className="mx-2">/</span><span aria-current="page">Verification</span></nav>
    <VerificationDemo />
  </div>;
}
