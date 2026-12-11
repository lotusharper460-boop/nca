import type { Metadata } from "next";
import Link from "next/link";
import { getAdvertBySlug, searchAdverts } from "@/lib/api-client";
import AdvertDetailView from "@/components/adverts/AdvertDetailView";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const advert = await getAdvertBySlug(slug);
  if (!advert) return { title: "Advert not found | NCA Campus Market", robots: { index: false } };
  const description = (advert.description || "").replace(/\s+/g, " ").slice(0, 155);
  return {
    title: `${advert.title} | NCA Campus Market`, description,
    ...(advert.isDemo ? { robots: { index: false } } : {}),
    openGraph: { title: advert.title, description, type: "website", images: advert.thumbnailUrl ? [{ url: advert.thumbnailUrl }] : undefined },
  };
}

export default async function AdvertDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const advert = await getAdvertBySlug(slug);
  if (!advert) return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <h1 className="text-2xl font-bold text-white">Advert not found</h1>
      <p className="mt-2 text-sm text-slate-400">This listing may have been sold, removed, or the link may be incorrect.</p>
      <Link href="/browse" className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-nca-red px-5 text-sm font-bold text-white">Browse listings</Link>
    </div>
  );

  const categoryId = advert.isDemo ? advert.categoryName : advert.categoryId;
  const [similarResult, sellerResult] = await Promise.all([
    categoryId ? searchAdverts(advert.isDemo ? { category: categoryId, limit: 8 } : { categoryId, limit: 8 }) : Promise.resolve(null),
    !advert.isDemo && advert.sellerId ? searchAdverts({ sellerId: advert.sellerId, limit: 8 }) : Promise.resolve(null),
  ]);
  const similar = similarResult && Boolean(similarResult.isDemo) === Boolean(advert.isDemo) ? similarResult.items.filter((item) => item.id !== advert.id).slice(0, 4) : [];
  const seen = new Set(similar.map((item) => item.id));
  const moreFromSeller = sellerResult && !sellerResult.isDemo ? sellerResult.items.filter((item) => item.id !== advert.id && !seen.has(item.id)).slice(0, 4) : [];
  return <AdvertDetailView advert={advert} similar={similar} moreFromSeller={moreFromSeller} />;
}
