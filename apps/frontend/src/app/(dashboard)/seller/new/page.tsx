import type { Metadata } from "next";
import ListingEditor from "@/components/seller/ListingEditor";
export const metadata: Metadata = { title: "Advert editor | NCA Campus Market", robots: { index: false } };
export default async function NewListingPage({ searchParams }: { searchParams: Promise<{ edit?: string }> }) { const params = await searchParams; return <ListingEditor editId={typeof params.edit === "string" ? params.edit : undefined} />; }
