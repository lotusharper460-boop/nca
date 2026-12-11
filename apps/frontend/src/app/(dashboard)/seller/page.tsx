import type { Metadata } from "next";
import SellerOverview from "@/components/seller/SellerOverview";
export const metadata: Metadata = { title: "Seller Dashboard | NCA Campus Market", description: "Your seller listings and activity at a glance.", robots: { index: false } };
export default function SellerDashboardPage() { return <SellerOverview />; }
