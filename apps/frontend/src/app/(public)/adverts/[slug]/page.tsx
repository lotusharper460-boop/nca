import type { Metadata } from "next";
import Link from "next/link";
import { getAdvertBySlug } from "@/lib/api-client";
import ProductImage from "@/components/ui/ProductImage";
import SaveButton from "@/components/ui/SaveButton";
import Icon from "@/components/ui/Icon";
import ContactSellerActions from "@/components/adverts/ContactSellerActions";
import ReportAdvertDialog from "@/components/adverts/ReportAdvertDialog";

function normalizePhoneNumber(phone?: string | number | null) {
  const digits = String(phone ?? "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("234")) return digits;
  if (digits.startsWith("0")) return `234${digits.slice(1)}`;
  if (digits.length === 10) return `234${digits}`;
  return digits;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const advert = await getAdvertBySlug(slug);

  if (!advert) {
    return {
      title: "Advert not found | NCA Campus Market",
      robots: { index: false },
    };
  }

  const description = advert.description.replace(/\s+/g, " ").slice(0, 155);

  return {
    title: `${advert.title} | NCA Campus Market`,
    description,
    openGraph: {
      title: advert.title,
      description,
      type: "website",
      images: advert.thumbnailUrl ? [{ url: advert.thumbnailUrl }] : undefined,
    },
  };
}

export default async function AdvertDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const advert = await getAdvertBySlug(slug);

  if (!advert) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.05] text-slate-400">
          <Icon name="search" className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-white">Advert not found</h1>
        <p className="mt-2 text-sm text-slate-400">
          This listing may have been sold, removed, or the link may be incorrect.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link
            href="/browse"
            className="rounded-xl bg-nca-red px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-nca-red-dark"
          >
            Browse listings
          </Link>
          <Link
            href="/requests"
            className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            Post a request
          </Link>
        </div>
      </div>
    );
  }

  const sellerPhone = normalizePhoneNumber(advert.whatsappPhone);
  const whatsappMessage = `Hi ${advert.sellerName}, I saw "${advert.title}" on NCA Campus Market.`;
  const whatsappHref = sellerPhone
    ? `https://wa.me/${sellerPhone}?text=${encodeURIComponent(whatsappMessage)}`
    : null;

  const savedProduct = {
    id: advert.id,
    slug: advert.slug,
    title: advert.title,
    price: advert.priceNgn,
    campus: advert.campusName,
    category: advert.categoryName || "General",
    image: advert.thumbnailUrl ?? undefined,
    isFeatured: advert.isFeatured,
    isSponsored: advert.isSponsored,
    condition: advert.condition,
    isDemo: advert.isDemo,
  };

  const categoryHref = `/browse?category=${encodeURIComponent(advert.categoryName)}`;
  const campusHref = `/browse?campus=${encodeURIComponent(advert.campusName)}`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-10">
      {advert.isDemo && <p role="status" className="mb-4 rounded-xl border border-amber-300/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-100"><strong>Example listing.</strong> This is a demo and is not available for purchase.</p>}
      <nav aria-label="Breadcrumb" className="mb-4 flex min-w-0 items-center gap-1.5 text-[11px] text-slate-400">
        <Link href="/" className="hover:text-white">
          Home
        </Link>
        <span className="text-slate-600">/</span>
        <Link href={categoryHref} className="hover:text-white">
          {advert.categoryName}
        </Link>
        <span className="text-slate-600">/</span>
        <span className="truncate text-slate-300" aria-current="page">
          {advert.title}
        </span>
      </nav>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        <div className="min-w-0 space-y-4">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-nca-card">
            <ProductImage
              src={advert.thumbnailUrl ?? undefined}
              alt={advert.title}
              sizes="(min-width: 1024px) 840px, 100vw"
              priority
            />

            <div className="pointer-events-none absolute left-3 top-3 z-20 flex flex-wrap gap-1.5">
              {advert.isSponsored && (
                <span className="rounded-md bg-white/90 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-slate-800">
                  Sponsored
                </span>
              )}
              {advert.isFeatured && (
                <span className="rounded-md bg-nca-red px-2 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-white">
                  Featured
                </span>
              )}
            </div>

            <div className="absolute right-3 top-3 z-30">
              <SaveButton product={savedProduct} />
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-nca-card p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
              <Link
                href={categoryHref}
                className="font-bold uppercase tracking-[0.14em] text-blue-300 hover:text-blue-200"
              >
                {advert.categoryName}
              </Link>
              <span aria-hidden="true" className="text-slate-600">•</span>
              <Link href={campusHref} className="inline-flex items-center gap-1 hover:text-white">
                <Icon name="pin" className="h-3 w-3" />
                {advert.campusName}
              </Link>
              {advert.condition && (
                <>
                  <span aria-hidden="true" className="text-slate-600">•</span>
                  <span className="rounded-md bg-white/[0.06] px-1.5 py-0.5 text-[10px] font-semibold text-slate-200">
                    {advert.condition}
                  </span>
                </>
              )}
            </div>

            <h1 className="mt-2 break-words text-2xl font-bold leading-tight tracking-tight text-white sm:text-[28px]">
              {advert.title}
            </h1>

            <div className="mt-3 flex flex-wrap items-end justify-between gap-3 border-t border-white/[0.06] pt-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                  Price
                </p>
                <p className="mt-0.5 break-words text-3xl font-extrabold tracking-tight text-white">
                  ₦{advert.priceNgn.toLocaleString("en-NG")}
                </p>
              </div>
              <p className="text-[11px] text-slate-400">
                Listed {new Date(advert.createdAt).toLocaleDateString("en-NG", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-nca-card p-4 sm:p-5">
            <h2 className="text-sm font-semibold text-white">Description</h2>
            <p className="mt-2 whitespace-pre-line break-words text-[13px] leading-relaxed text-slate-300">
              {advert.description}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-nca-card p-4">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-200">
                <Icon name="cap" className="h-4 w-4 text-blue-300" />
                Campus
              </p>
              <p className="mt-1 break-words text-[12px] text-slate-400">
                {advert.institutionName} · {advert.stateName} State
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-nca-card p-4">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-200">
                <Icon name="shield" className="h-4 w-4 text-emerald-400" />
                Trading safely
              </p>
              <p className="mt-1 text-[12px] leading-relaxed text-slate-400">
                Meet in a public campus area and inspect the item before paying.
              </p>
            </div>
          </div>
        </div>

        <aside className="space-y-3 lg:sticky lg:top-24">
          {advert.isDemo ? (
            <div className="rounded-2xl border border-amber-300/20 bg-amber-400/[0.06] p-4 text-sm text-amber-100">Seller contact is unavailable for example listings.</div>
          ) : (
          <div className="rounded-2xl border border-white/10 bg-nca-card p-4">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-700 text-sm font-bold text-white ring-1 ring-white/15">
                {advert.sellerName
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                  Seller
                </p>
                <p className="mt-0.5 break-words text-sm font-semibold text-white">
                  {advert.sellerName}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-400">
                  <Icon name="pin" className="h-3 w-3" />
                  {advert.campusName}
                </p>
              </div>
            </div>

            {advert.sellerVerified && (
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-2.5 py-1 text-[10.5px] font-semibold text-emerald-300">
                <Icon name="shield" className="h-3 w-3" />
                Verified student
              </p>
            )}

            <div className="mt-4">
              <ContactSellerActions
                advertId={advert.id}
                sellerName={advert.sellerName}
                whatsappHref={whatsappHref}
                phone={sellerPhone}
              />
            </div>
          </div>

          )}

          <div className="rounded-2xl border border-white/10 bg-nca-card p-4">
            <h2 className="text-[12.5px] font-semibold text-white">Campus safety tips</h2>
            <ul className="mt-2 space-y-1.5 text-[11.5px] leading-relaxed text-slate-400">
              <li>Meet in open, public campus areas during the day.</li>
              <li>Inspect the item thoroughly before paying.</li>
              <li>Do not send advance payments to strangers.</li>
              <li>Keep the conversation on NCA until you meet.</li>
            </ul>
            {!advert.isDemo && <div className="mt-3 border-t border-white/[0.06] pt-3">
              <ReportAdvertDialog advertId={advert.id} advertTitle={advert.title} />
            </div>}
          </div>

          <Link
            href="/help#safety"
            className="block rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-[11px] text-slate-400 transition-colors hover:bg-white/[0.04] hover:text-slate-300"
          >
            Read the full campus safety guide →
          </Link>
        </aside>
      </div>
    </div>
  );
}
