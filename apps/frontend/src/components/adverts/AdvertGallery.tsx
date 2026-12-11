"use client";

import { useRef, useState } from "react";
import ProductImage from "@/components/ui/ProductImage";

export default function AdvertGallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const current = images[active];

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-nca-card">
        {current ? (
          <button type="button" onClick={() => dialog.current?.showModal()} className="absolute inset-0 w-full" aria-label={`Enlarge photo ${active + 1} of ${images.length}`}>
            <ProductImage src={current} alt={`${title}, photo ${active + 1}`} sizes="(min-width: 1024px) 600px, 100vw" priority />
          </button>
        ) : <ProductImage alt={title} />}
        {images.length > 0 && <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/75 px-3 py-1 text-xs font-semibold text-white">{active + 1} / {images.length}</span>}
      </div>
      {images.length > 1 && <div className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Listing photos">
        {images.map((url, index) => (
          <button key={`${url}-${index}`} type="button" onClick={() => setActive(index)} aria-label={`Show photo ${index + 1}`} aria-pressed={active === index} className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 ${active === index ? "border-sky-300" : "border-white/15"}`}>
            <ProductImage src={url} alt="" sizes="64px" />
          </button>
        ))}
      </div>}
      <dialog ref={dialog} aria-label={`Enlarged photo of ${title}`} className="m-auto max-h-[95vh] w-[min(95vw,1000px)] overflow-hidden rounded-2xl border border-white/15 bg-nca-card p-3 text-white backdrop:bg-black/80">
        <div className="flex items-center justify-between gap-4 pb-3"><p className="text-sm font-semibold">Photo {active + 1} of {images.length}</p><button type="button" onClick={() => dialog.current?.close()} className="min-h-11 rounded-lg border border-white/20 px-4 text-sm font-semibold hover:bg-white/10">Close</button></div>
        <div className="relative h-[min(70vh,700px)] overflow-hidden rounded-xl bg-black/30">
          {/* The full-size view preserves the image's aspect ratio. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {current && <img src={current} alt={`${title}, photo ${active + 1}`} className="h-full w-full object-contain" />}
        </div>
        {images.length > 1 && <div className="flex justify-between gap-3 pt-3">
          <button type="button" onClick={() => setActive((active + images.length - 1) % images.length)} className="min-h-11 rounded-lg border border-white/20 px-4 text-sm">← Previous</button>
          <button type="button" onClick={() => setActive((active + 1) % images.length)} className="min-h-11 rounded-lg border border-white/20 px-4 text-sm">Next →</button>
        </div>}
      </dialog>
    </div>
  );
}
