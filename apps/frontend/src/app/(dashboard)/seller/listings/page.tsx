import type { Metadata } from "next";
import SellerListings from "@/components/seller/SellerListings";
export const metadata: Metadata = { title: "My listings | NCA Campus Market", robots: { index: false } };
export default function ListingsPage() { return <SellerListings />; }
