import Link from "next/link";
import ProductImage from "./ProductImage";
import SaveButton from "./SaveButton";
import { getCategory } from "@/lib/categories";
import type { SavedProduct } from "@/lib/use-saved";

interface ProductCardProps {
  product: SavedProduct;
}

function priceLabel(price: number) {
  return `₦${price.toLocaleString("en-NG")}`;
}

export default function ProductCard({ product }: ProductCardProps) {
  const href = `/adverts/${product.slug || product.id}`;
  const categoryTheme = getCategory(product.category)?.theme;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-nca-card transition-colors hover:border-white/20">
      {!product.isDemo && <Link
        href={href}
        className="absolute inset-0 z-10 rounded-2xl"
        aria-label={`View ${product.title}`}
      />}

      <div className="relative aspect-[4/3] overflow-hidden bg-white/[0.04]">
        <ProductImage src={product.image} alt={product.title} />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
        />

        <div className="pointer-events-none absolute left-2 top-2 z-20 flex max-w-[calc(100%-3.25rem)] flex-wrap gap-1">
          {product.isDemo && <span className="rounded-md bg-slate-900/90 px-2 py-1 text-xs font-bold text-white">Example</span>}
          {!product.isDemo && product.isSponsored && (
            <span className="rounded-md bg-white/90 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-slate-800">
              Sponsored
            </span>
          )}
          {!product.isDemo && product.isFeatured && (
            <span className="rounded-md bg-nca-red px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-white">
              Featured
            </span>
          )}
        </div>

        <div className="absolute right-2 top-2 z-30">
          <SaveButton product={product} size="sm" />
        </div>

        {product.condition && <span className="pointer-events-none absolute bottom-2 left-2 z-20 max-w-[calc(100%-1rem)] truncate rounded-md bg-black/70 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-white">
          {product.condition}
        </span>}
      </div>

      <div className="pointer-events-none relative z-20 flex flex-1 flex-col p-3.5 sm:p-4">
        <p
          className={`truncate text-[10px] font-bold uppercase tracking-[0.14em] ${
            categoryTheme?.text ?? "text-blue-300"
          }`}
        >
          {product.category}
        </p>
        <h3
          className="mt-1 line-clamp-2 text-[13.5px] font-semibold leading-snug text-slate-100 transition-colors group-hover:text-white sm:text-[14.5px]"
          title={product.title}
        >
          {product.title}
        </h3>
        <p className="mt-1.5 flex min-w-0 items-center gap-1 text-[11px] text-slate-400">
          <svg
            aria-hidden="true"
            className="h-3 w-3 shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657 13.414 20.9a2 2 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0Z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            />
          </svg>
          <span className="truncate">{product.campus}</span>
        </p>

        <div className="mt-auto pt-3">
          <span className="block text-lg font-bold tracking-tight text-white sm:text-xl">
            {priceLabel(product.price)}
          </span>
        </div>
      </div>
    </article>
  );
}
