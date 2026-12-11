"use client";

import Link from "next/link";
import AdvertDetailView from "@/components/adverts/AdvertDetailView";
import { MOCK_ADVERTS } from "@/lib/mock-data";
import { useSellerListings } from "@/lib/use-seller-listings";

export default function SellerBuyerPreview({ id }: { id: string }) {
  const { items, ready } = useSellerListings();
  const item = items.find(listing => listing.id === id);
  if (!ready) return <div className="mx-auto max-w-4xl px-4 py-10 text-sm text-slate-400">Loading preview…</div>;
  if (!item) return <div className="mx-auto max-w-4xl px-4 py-10"><h1 className="text-xl font-bold text-white">Listing not found in this tab</h1><Link href="/seller/listings" className="mt-4 inline-flex min-h-11 items-center text-blue-300">← Back to listings</Link></div>;
  const images = item.images ?? (item.image ? [item.image] : []);
  const advert = {
    ...MOCK_ADVERTS[0], id: item.id, slug: item.slug || item.id, title: item.title,
    description: item.description, priceNgn: Number(item.price), categoryName: item.category,
    campusName: item.campus, condition: item.condition, isNegotiable: item.negotiable,
    imageUrls: images, thumbnailUrl: images[0] ?? null, specifications: item.specifications ?? {},
    pickupDetails: item.pickupDetails || undefined, status: item.status === "Sold" ? "SOLD" : undefined,
    sellerName: "Your seller profile", sellerVerified: false, sellerAvatarUrl: undefined,
    listingDetails: undefined, isDemo: true, isFeatured: false, isSponsored: false,
    contactMethods: item.contact === "WhatsApp" ? [{ type: "whatsapp" as const, url: "", enabled: false }] : item.contact === "Social media" ? [{ type: "social" as const, url: "", enabled: false }] : [],
  };
  return <AdvertDetailView advert={advert} sellerPreview />;
}
