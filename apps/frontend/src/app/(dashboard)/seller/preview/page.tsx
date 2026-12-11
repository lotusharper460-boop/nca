import type { Metadata } from "next";
import SellerBuyerPreview from "@/components/seller/SellerBuyerPreview";

export const metadata: Metadata = { title: "Buyer view preview | NCA Campus Market", robots: { index: false } };
export default async function SellerPreviewPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { id } = await searchParams;
  return <SellerBuyerPreview id={typeof id === "string" ? id : ""} />;
}
