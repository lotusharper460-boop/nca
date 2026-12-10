"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Icon from "./Icon";
import NcaLogo from "./NcaLogo";

interface ProductImageProps {
  src?: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Product imagery with a real failed-image state. Missing or broken remote
 * images never leave an empty, broken box in the card.
 */
export default function ProductImage({
  src,
  alt,
  sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
  priority = false,
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center gap-2 overflow-hidden bg-[#101827] text-slate-500">
        <NcaLogo
          alt=""
          className="pointer-events-none absolute h-20 w-20 object-contain opacity-[0.08]"
          width={80}
          height={80}
        />
        <Icon name="image" className="relative h-8 w-8" />
        <span className="relative px-3 text-center text-[10px] font-semibold uppercase tracking-[0.14em]">
          No photo
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      onError={() => setFailed(true)}
    />
  );
}
