"use client";

import { useSaved, type SavedProduct } from "@/lib/use-saved";

interface SaveButtonProps {
  product: SavedProduct;
  className?: string;
  size?: "sm" | "md";
}

export default function SaveButton({
  product,
  className = "",
  size = "md",
}: SaveButtonProps) {
  const { isSaved, toggle } = useSaved();
  const saved = isSaved(product.id);
  const dimension = size === "sm" ? "h-8 w-8" : "h-9 w-9";

  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggle(product);
      }}
      aria-label={saved ? `Remove ${product.title} from saved items` : `Save ${product.title}`}
      aria-pressed={saved}
      title={saved ? "Remove from saved" : "Save item"}
      className={`${dimension} inline-flex shrink-0 items-center justify-center rounded-full border transition-colors ${
        saved
          ? "border-red-400/50 bg-nca-red text-white hover:bg-nca-red-dark"
          : "border-white/20 bg-black/55 text-white hover:border-white/40 hover:bg-black/75"
      } ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill={saved ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 4h12a1 1 0 0 1 1 1v15l-7-4-7 4V5a1 1 0 0 1 1-1Z" />
      </svg>
    </button>
  );
}
