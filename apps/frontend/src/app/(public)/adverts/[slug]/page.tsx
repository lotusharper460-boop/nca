import type { Metadata } from "next";
import Link from "next/link";
import { getAdvertBySlug, searchAdverts } from "@/lib/api-client";
import BrowseProductCard from "@/components/ui/BrowseProductCard";
import ShareListing from "@/components/adverts/ShareListing";
import SaveButton from "@/components/ui/SaveButton";
import Icon from "@/components/ui/Icon";
import AdvertGallery from "@/components/adverts/AdvertGallery";
import ContactSellerActions from "@/components/adverts/ContactSellerActions";
import DemoContactActions from "@/components/adverts/DemoContactActions";
import ReportAdvertDialog from "@/components/adverts/ReportAdvertDialog";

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

  const images = advert.imageUrls?.length ? advert.imageUrls : advert.thumbnailUrl ? [advert.thumbnailUrl] : [];
  const savedProduct = { id: advert.id, slug: advert.slug, title: advert.title, price: advert.priceNgn, campus: advert.campusName, category: advert.categoryName || "General", image: advert.thumbnailUrl ?? undefined, isFeatured: advert.isFeatured, isSponsored: advert.isSponsored, condition: advert.condition, isDemo: advert.isDemo };
  const categoryHref = `/browse?category=${encodeURIComponent(advert.categoryName)}`;
  const campusHref = `/browse?campus=${encodeURIComponent(advert.campusName)}`;
  const status = advert.status?.toUpperCase();
  const statusLabel = status === "SOLD" ? "Sold" : status === "RESERVED" ? "Reserved" : status === "ACTIVE" ? "Active listing · confirm availability" : null;
  const canContact = !advert.isDemo && (!status || status === "ACTIVE");
  const electronics = advert.categoryName === "Phones & Electronics";
  const allowedSpecs = ["Storage", "Colour", "Battery health", "Processor", "Memory"];
  const specs = electronics ? Object.entries(advert.specifications ?? {}).filter(([key, value]) => allowedSpecs.includes(key) && typeof value === "string" && value.trim()) : [];
  const categoryId = advert.isDemo ? advert.categoryName : advert.categoryId;
  const [similarResult, sellerResult] = await Promise.all([
    categoryId ? searchAdverts(advert.isDemo ? { category: categoryId, limit: 8 } : { categoryId, limit: 8 }) : Promise.resolve(null),
    !advert.isDemo && advert.sellerId ? searchAdverts({ sellerId: advert.sellerId, limit: 8 }) : Promise.resolve(null),
  ]);
  const similar = similarResult && Boolean(similarResult.isDemo) === Boolean(advert.isDemo) ? similarResult.items.filter((item) => item.id !== advert.id).slice(0, 4) : [];
  const seen = new Set(similar.map((item) => item.id));
  const moreFromSeller = sellerResult && !sellerResult.isDemo ? sellerResult.items.filter((item) => item.id !== advert.id && !seen.has(item.id)).slice(0, 4) : [];
  const condition = ["new", "used", "uk used"].includes(advert.condition?.toLowerCase() ?? "") ? advert.condition : undefined;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      {advert.isDemo && <p role="status" className="mb-4 inline-flex rounded-lg border border-amber-300/20 bg-amber-400/[0.06] px-3 py-2 text-xs text-amber-100"><strong>Demo:</strong>&nbsp;Example listing, not available for purchase.</p>}
      <nav aria-label="Breadcrumb" className="mb-5 flex min-w-0 items-center gap-2 text-xs text-slate-400">
        <Link href="/browse" className="hover:text-white">Browse</Link><span aria-hidden="true">/</span>
        <Link href={categoryHref} className="hover:text-white">{advert.categoryName}</Link><span aria-hidden="true">/</span>
        <span className="truncate text-slate-300" aria-current="page">{advert.title}</span>
      </nav>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-8">
        <div className="space-y-4">
          <AdvertGallery images={images} title={advert.title} />
          {specs.length > 0 && <section aria-labelledby="specs-title" className="rounded-2xl border border-white/10 bg-nca-card p-5"><h2 id="specs-title" className="font-semibold text-white">Specifications</h2><dl className="mt-3 grid grid-cols-2 gap-3 text-sm">{specs.map(([key, value]) => <div key={key}><dt className="text-slate-400">{key}</dt><dd className="mt-1 text-slate-100">{value}</dd></div>)}</dl></section>}
          {advert.description && <section aria-labelledby="description-title" className="rounded-2xl border border-white/10 bg-nca-card p-5"><h2 id="description-title" className="font-semibold text-white">Description</h2><p className="mt-3 whitespace-pre-line break-words text-sm leading-relaxed text-slate-300">{advert.description}</p></section>}
          {advert.pickupDetails && <section className="rounded-2xl border border-white/10 bg-nca-card p-5"><h2 className="font-semibold text-white">Pickup and exchange</h2><p className="mt-2 text-sm text-slate-300">{advert.pickupDetails}</p></section>}
        </div>
        <div className="min-w-0 space-y-4">
          <section className="rounded-2xl border border-white/10 bg-nca-card p-5 sm:p-6" aria-labelledby="listing-title">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-semibold text-slate-300">
              <Link href={categoryHref} className="text-blue-300 hover:text-blue-200">{advert.categoryName}</Link>
              <Link href={campusHref} className="inline-flex items-center gap-1 hover:text-white"><Icon name="pin" className="h-4 w-4" />{advert.campusName}</Link>
              {condition && <span className="rounded-md bg-white/[0.06] px-2 py-1">Condition: {condition}</span>}
            </div>
            <div className="mt-4 flex items-start justify-between gap-3">
              <h1 id="listing-title" className="break-words text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">{advert.title}</h1>
              <SaveButton product={savedProduct} />
            </div>
            <p className="mt-4 text-3xl font-extrabold tracking-tight text-white">₦{advert.priceNgn.toLocaleString("en-NG")}{advert.listingDetails?.pricePeriod && <span className="text-base font-normal text-slate-300"> / {advert.listingDetails.pricePeriod}</span>}</p>
            {advert.isDemo ? <p className="mt-1 text-sm text-slate-300">Negotiable <span className="text-xs text-slate-400">(example)</span></p> : advert.isNegotiable !== undefined && <p className="mt-1 text-sm text-slate-300">{advert.isNegotiable ? "Negotiable" : "Fixed price"}</p>}
            {advert.isDemo ? <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300"><span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400" />Available · example</p> : statusLabel && <p className="mt-3 text-sm font-semibold text-slate-300">{statusLabel}</p>}
            <div className="mt-4 flex flex-wrap items-center gap-3"><ShareListing title={advert.title} />{!advert.isDemo && <ReportAdvertDialog advertId={advert.id} advertTitle={advert.title} />}</div>
          </section>

          <section className="rounded-2xl border border-white/10 bg-nca-card p-5" aria-labelledby="seller-title">
            <h2 id="seller-title" className="text-sm font-semibold text-slate-300">{advert.isDemo ? "Example seller" : "Seller"}</h2>
            <div className="mt-3 flex items-center gap-3">
              {advert.sellerAvatarUrl && (advert.sellerAvatarUrl.startsWith("https://") || advert.sellerAvatarUrl.startsWith("/")) ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={advert.sellerAvatarUrl} alt="" className="h-11 w-11 shrink-0 rounded-full object-cover" />
              ) : <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-700 text-sm font-bold text-white">{advert.sellerName.split(" ").filter(Boolean).map((part) => part[0]).join("").slice(0, 2).toUpperCase()}</span>}
              <div className="min-w-0"><p className="break-words font-semibold text-white">{advert.sellerName}</p><p className="text-sm text-slate-400">{advert.campusName}</p></div>
            </div>
            {advert.sellerVerified && <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1 text-xs font-semibold text-emerald-300"><Icon name="shield" className="h-4 w-4" />{advert.isDemo ? "Verified student · example" : "Verified student"}</p>}
            {!advert.isDemo && advert.sellerSince && !Number.isNaN(Date.parse(advert.sellerSince)) && <p className="mt-3 text-xs text-slate-400">Member since {new Date(advert.sellerSince).toLocaleDateString("en-NG", { month: "short", year: "numeric" })}</p>}
            {advert.isDemo ? <DemoContactActions title={advert.title} slug={advert.slug} /> : canContact ? <div className="mt-4"><ContactSellerActions advertId={advert.id} methods={advert.contactMethods ?? []} /></div> : <p className="mt-4 text-sm text-slate-300">Contact is unavailable for this listing.</p>}
          </section>

          <section className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.05] p-5" aria-labelledby="safety-title">
            <h2 id="safety-title" className="flex items-center gap-2 text-sm font-semibold text-white"><Icon name="shield" className="h-5 w-5 text-emerald-300" />Trade safely</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">Meet in a public campus area, inspect the item and avoid paying in advance.</p>
            <div className="mt-3"><Link href="/help#safety" className="text-sm font-semibold text-emerald-300 hover:text-emerald-200">Read safety tips →</Link></div>
          </section>
        </div>
      </div>
      {similar.length > 0 && <section className="mt-12" aria-labelledby="similar-title"><h2 id="similar-title" className="mb-4 text-xl font-bold text-white">Similar listings</h2><div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">{similar.map((item) => <BrowseProductCard key={item.id} advert={item} isDemo={Boolean(advert.isDemo)} />)}</div></section>}
      {moreFromSeller.length > 0 && <section className="mt-12" aria-labelledby="seller-listings-title"><h2 id="seller-listings-title" className="mb-4 text-xl font-bold text-white">More listings from this seller</h2><div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">{moreFromSeller.map((item) => <BrowseProductCard key={item.id} advert={item} isDemo={false} />)}</div></section>}
    </div>
  );
}
