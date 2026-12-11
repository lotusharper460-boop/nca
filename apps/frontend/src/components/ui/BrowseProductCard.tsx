import Link from "next/link";
import type { AdvertSummaryDto } from "@nca/shared";
import ProductImage from "./ProductImage";
import Icon from "./Icon";
import SaveButton from "./SaveButton";

interface Props {
  advert: AdvertSummaryDto;
  isDemo: boolean;
}

export default function BrowseProductCard({ advert, isDemo }: Props) {
  const details = advert.listingDetails;
  // Legacy fixtures contain non-condition values such as "Service" and "Yearly Rent".
  const condition = ["new", "used", "uk used"].includes(advert.condition?.toLowerCase() ?? "")
    ? advert.condition
    : undefined;
  const product = {
    id: advert.id, slug: advert.slug, title: advert.title, price: advert.priceNgn,
    campus: advert.campusName, category: advert.categoryName || "General",
    image: advert.thumbnailUrl ?? undefined, isFeatured: advert.isFeatured,
    isSponsored: advert.isSponsored, condition, isDemo,
  };

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-nca-card transition-colors hover:border-white/20">
      <Link href={`/adverts/${advert.slug || advert.id}`} aria-label={`View ${advert.title}`} className="absolute inset-0 z-10 rounded-2xl" />
      <div className="relative aspect-[4/3] overflow-hidden bg-white/[0.04]">
        <ProductImage src={product.image} alt={advert.title} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 z-20 flex flex-wrap gap-1.5">
          {isDemo && <span className="rounded-md bg-slate-900/90 px-2 py-1 text-xs font-semibold text-white">Example</span>}
          {!isDemo && advert.isSponsored && <span className="rounded-md bg-white/90 px-2 py-1 text-xs font-semibold text-slate-900">Sponsored</span>}
          {!isDemo && advert.isFeatured && <span className="rounded-md bg-nca-red px-2 py-1 text-xs font-semibold text-white">Featured</span>}
        </div>
        <div className="absolute right-3 top-3 z-20"><SaveButton product={product} /></div>
      </div>
      <div className="pointer-events-none relative z-20 flex flex-1 flex-col p-3 sm:p-4">
        <p className="text-xs font-semibold text-blue-300">{product.category}</p>
        <h3 className="mt-1.5 line-clamp-2 text-sm font-bold leading-snug text-white sm:text-base">{advert.title}</h3>
        <p className="mt-1.5 flex items-start gap-1 text-xs text-slate-300 sm:text-sm"><Icon name="pin" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-300" /><span className="break-words">{advert.campusName}</span></p>
        {details?.summary && <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed sm:text-sm text-slate-300">{details.summary}</p>}
        {(details?.listingType || condition) && (
          <div className="mt-2 flex flex-wrap gap-1 text-xs sm:mt-3 sm:gap-2 text-slate-200">
            {details?.listingType && <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1">{details.listingType}</span>}
            {condition && <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1">Condition: {condition}</span>}
          </div>
        )}
        <div className="mt-auto pt-2 sm:pt-4">
          <p className="text-base font-bold tracking-tight text-white sm:text-lg">₦{advert.priceNgn.toLocaleString("en-NG")}{details?.pricePeriod && <span className="text-sm font-normal text-slate-300"> / {details.pricePeriod}</span>}</p>
          {advert.isNegotiable !== undefined && <p className="mt-1 text-xs text-slate-300">{advert.isNegotiable ? "Negotiable" : "Fixed price"}</p>}
        </div>
      </div>
    </article>
  );
}
