import type { Metadata } from "next";
import Link from "next/link";
import SellerAnalytics from "@/components/seller/SellerAnalytics";
export const metadata: Metadata = { title: "Seller analytics | NCA Campus Market", robots: { index: false } };
export default function AnalyticsPage() { return <div className="seller-page mx-auto max-w-4xl px-4 py-7 sm:px-6"><Link href="/seller" className="text-sm font-semibold text-blue-300 hover:text-blue-200">← Seller dashboard</Link><h1 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">Analytics</h1><p className="mt-2 text-sm leading-6 text-slate-300">See how buyers might discover and respond to your listings. The figures below are illustrative; sales and revenue aren’t tracked.</p><div className="mt-5"><SellerAnalytics /></div></div>; }
