import type { Metadata } from "next";
import AccountPreview from "@/components/account/AccountPreview";

export const metadata: Metadata = {
  title: "Sign in | NCA Campus Market",
  description: "Sign in or explore account access on NCA Campus Market.",
  robots: { index: false },
};

export default function AccountPage() {
  return <div className="account-page mx-auto flex min-h-[560px] w-full max-w-md items-center justify-center px-5 py-10 sm:py-14"><AccountPreview /></div>;
}
