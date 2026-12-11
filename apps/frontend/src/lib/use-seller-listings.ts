"use client";

import { useCallback, useEffect, useState } from "react";
import { MOCK_ADVERTS } from "./mock-data";

export type SellerListing = {
  id: string; title: string; price: string; category: string; campus: string;
  condition: string; description: string; negotiable: boolean; contact: string;
  status: "Active" | "Sold" | "Draft"; soldFrom?: "Active" | "Draft"; views: number; clicks: number; slug?: string; image?: string; images?: string[]; pickupDetails?: string; specifications?: Record<string, string>;
};
const KEY = "nca-seller-listings-v2";
const EVENT = "nca-seller-listings-change";
const examples: SellerListing[] = MOCK_ADVERTS.slice(0, 3).map(a => ({ id: a.id, title: a.title, price: String(a.priceNgn), category: a.categoryName, campus: a.campusName, condition: a.condition || "Used", description: a.description, negotiable: true, contact: "Messages", status: "Active", views: a.views, clicks: a.clicks, slug: a.slug, image: a.thumbnailUrl || undefined, images: a.imageUrls?.length ? a.imageUrls : a.thumbnailUrl ? [a.thumbnailUrl] : [], pickupDetails: a.pickupDetails, specifications: a.specifications }));

function read(): SellerListing[] {
  try {
    const stored = sessionStorage.getItem(KEY);
    if (stored !== null) {
      const value: unknown = JSON.parse(stored);
      if (Array.isArray(value)) return value.filter(x => !!x && typeof x.id === "string" && typeof x.title === "string" && typeof x.price === "string" && ["Active", "Sold", "Pending review", "Draft"].includes(x.status)).map(x => ({ ...x, status: x.status === "Pending review" ? "Draft" : x.status })) as SellerListing[];
    }
    const old: unknown = JSON.parse(sessionStorage.getItem("nca-demo-seller-drafts") || "[]");
    const migrated: SellerListing[] = Array.isArray(old) ? old.filter(x => x && typeof x.id === "string" && typeof x.title === "string" && typeof x.price === "string" && (x.status === "Active" || x.status === "Sold")).map(x => ({ id: x.id, title: x.title, price: x.price, category: "", campus: "", condition: "Used", description: "", negotiable: false, contact: "Messages", status: x.status, views: 0, clicks: 0 })) : [];
    const initial = [...migrated, ...examples];
    sessionStorage.setItem(KEY, JSON.stringify(initial));
    return initial;
  } catch { return examples; }
}

export function useSellerListings() {
  const [items, setItems] = useState<SellerListing[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const sync = () => { setItems(read()); setReady(true); };
    sync(); window.addEventListener(EVENT, sync); window.addEventListener("storage", sync);
    return () => { window.removeEventListener(EVENT, sync); window.removeEventListener("storage", sync); };
  }, []);
  const save = useCallback((next: SellerListing[]) => {
    try { sessionStorage.setItem(KEY, JSON.stringify(next)); setItems(next); window.dispatchEvent(new Event(EVENT)); return true; } catch { return false; }
  }, []);
  return { items, ready, save };
}
