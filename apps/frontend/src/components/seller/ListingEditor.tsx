"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CATEGORIES } from "@/lib/categories";
import { CAMPUSES } from "@/lib/campuses";
import { useSellerListings, type SellerListing } from "@/lib/use-seller-listings";

const input = "mt-2 min-h-11 w-full rounded-xl border border-white/15 bg-[#0a1423] px-3.5 text-sm text-white placeholder:text-slate-500";
const specNames = ["Storage", "Colour", "Battery health", "Processor", "Memory"] as const;
async function preparePhoto(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, 1000 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Cannot process photo");
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.7);
  } finally { bitmap.close(); }
}
const label = "block text-sm font-semibold text-slate-200";
export default function ListingEditor({ editId }: { editId?: string }) {
  const router = useRouter();
  const { items, ready, save } = useSellerListings();
  const [title, setTitle] = useState(""); const [price, setPrice] = useState(""); const [category, setCategory] = useState(""); const [campus, setCampus] = useState(""); const [condition, setCondition] = useState("Used"); const [description, setDescription] = useState(""); const [negotiable, setNegotiable] = useState(false); const [contact, setContact] = useState("Messages"); const [review, setReview] = useState(false); const [error, setError] = useState(""); const [images, setImages] = useState<string[]>([]); const [pickup, setPickup] = useState(""); const [specs, setSpecs] = useState<Record<string, string>>({}); const [processing, setProcessing] = useState(false);
  const existing = editId ? items.find(x => x.id === editId) : undefined;
  useEffect(() => { if (existing) { setTitle(existing.title); setPrice(existing.price); setCategory(existing.category); setCampus(existing.campus); setCondition(existing.condition); setDescription(existing.description); setNegotiable(existing.negotiable); setContact(existing.contact); setImages(existing.images ?? (existing.image ? [existing.image] : [])); setPickup(existing.pickupDetails ?? ""); setSpecs(existing.specifications ?? {}); } }, [existing?.id]); // The listing is loaded once; do not overwrite in-progress edits.
  function submit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); if (processing) return; if (!title.trim() || !description.trim() || !category || !campus || !price || (!Number.isFinite(Number(price)) || Number(price) <= 0 || Number(price) > 100000000)) { setError("Complete the required fields and enter a price greater than zero."); return; } setError(""); setReview(true); }
  function saveListing() {
    const listing: SellerListing = { id: existing?.id || `${Date.now()}-${Math.random()}`, title: title.trim(), price, category, campus, condition, description: description.trim(), negotiable, contact, status: existing?.status ?? "Draft", soldFrom: existing?.soldFrom, views: existing?.views ?? 0, clicks: existing?.clicks ?? 0, slug: existing?.slug, image: images[0], images, pickupDetails: pickup.trim(), specifications: category === "Phones & Electronics" ? Object.fromEntries(Object.entries(specs).filter(([, value]) => value.trim())) : {} };
    const next = existing ? items.map(x => x.id === existing.id ? listing : x) : [listing, ...items];
    if (!save(next)) { setError("Unable to save in this tab. Storage may be full; try removing photos and save again."); return; }
    try { sessionStorage.setItem("nca-seller-listing-notice", existing ? "Example listing updated locally." : "Example listing saved locally; it has not been submitted for review."); } catch {}
    router.push("/seller/listings");
  }
  if (!ready) return <div className="mx-auto max-w-3xl px-4 py-10 text-sm text-slate-400">Loading…</div>;
  if (editId && !existing) return <div className="mx-auto max-w-3xl px-4 py-10"><h1 className="text-xl font-bold text-white">Listing not found</h1><Link href="/seller/listings" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-blue-300">← Back to listings</Link></div>;
  return <div className="seller-page mx-auto max-w-3xl px-4 py-7 sm:px-6"><Link href="/seller/listings" className="text-sm font-semibold text-blue-300 hover:text-blue-200">← My listings</Link><h1 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">{existing ? "Edit advert" : "Post an advert"}</h1><p className="mt-2 text-sm leading-6 text-slate-300">Create an example listing. It stays in this browser tab and won’t be published or shown to buyers.</p>
    {!review ? <form onSubmit={submit} className="seller-neo-surface mt-5 space-y-5 rounded-2xl p-5 sm:p-6"><div><h2 className="font-bold text-white">Listing details</h2><p className="mt-1 text-xs text-slate-400">Use sample details only. Fields are required unless marked optional.</p></div>
      <label className={label}>Photos <span className="font-normal text-slate-400">(optional, up to 5)</span><input type="file" multiple disabled={processing} accept="image/jpeg,image/png,image/webp" onChange={async e => {
        const files = Array.from(e.currentTarget.files ?? []); e.currentTarget.value = "";
        if (!files.length) return;
        if (images.length + files.length > 5 || files.some(f => f.size > 5 * 1024 * 1024 || !["image/jpeg", "image/png", "image/webp"].includes(f.type))) { setError("Choose up to five JPG, PNG or WebP photos, each under 5 MB."); return; }
        setProcessing(true); setError("");
        try { const prepared = await Promise.all(files.map(preparePhoto)); setImages(previous => [...previous, ...prepared]); }
        catch { setError("Could not process these photos. Please try different files."); }
        finally { setProcessing(false); }
      }} className="mt-2 block w-full text-xs text-slate-300 file:mr-3 file:rounded-lg file:border-0 file:bg-white/10 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-white" /><span className="mt-2 block text-xs font-normal text-slate-400">Photos are resized and saved in this tab only, not uploaded. The first photo is the cover.</span></label>
      {processing && <p role="status" className="text-sm text-slate-400">Preparing photos…</p>}
      {images.length > 0 && <ul className="flex flex-wrap gap-3">{images.map((src, i) => <li key={i} className="seller-neo-inset rounded-xl p-2"><img src={src} alt={`Listing photo ${i + 1}`} className="h-24 w-24 rounded-lg object-cover" /><button type="button" onClick={() => setImages(previous => previous.filter((_, index) => index !== i))} className="mt-1 min-h-10 text-xs font-semibold text-red-300" aria-label={`Remove photo ${i + 1}`}>Remove</button></li>)}</ul>}
      <label className={label}>Title<input required maxLength={80} value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Study desk in good condition" className={input} /></label>
      <label className={label}>Description<textarea required maxLength={1000} rows={4} value={description} onChange={e => setDescription(e.target.value)} placeholder="Describe the item, condition and any faults" className={`${input} py-3`} /></label>
      <div className="grid gap-4 sm:grid-cols-2"><label className={label}>Category<select required value={category} onChange={e => setCategory(e.target.value)} className={input}><option value="">Choose a category</option>{CATEGORIES.map(x => <option key={x.name} value={x.name}>{x.name}</option>)}</select></label><label className={label}>Condition<select value={condition} onChange={e => setCondition(e.target.value)} className={input}><option>New</option><option>Used</option><option>UK Used</option><option>Not applicable</option></select></label><label className={label}>Price (₦)<input type="number" min="1" max="100000000" required value={price} onChange={e => setPrice(e.target.value)} className={input} /></label><label className={label}>Campus<select required value={campus} onChange={e => setCampus(e.target.value)} className={input}><option value="">Choose a campus</option>{CAMPUSES.slice(1).map(x => <option key={x.name} value={x.name}>{x.name}</option>)}</select></label></div>
      <label className={label}>Pickup and exchange <span className="font-normal text-slate-400">(optional)</span><textarea rows={2} maxLength={500} value={pickup} onChange={e => setPickup(e.target.value)} placeholder="e.g. Meet in a public campus area" className={`${input} py-3`} /></label>
      {category === "Phones & Electronics" && <fieldset><legend className={label}>Specifications <span className="font-normal text-slate-400">(optional)</span></legend><p className="mt-1 text-xs text-slate-400">Add the details that apply to your item.</p><div className="mt-2 grid gap-3 sm:grid-cols-2">{specNames.map(name => <label key={name} className={label}>{name}<input value={specs[name] ?? ""} maxLength={80} onChange={e => setSpecs(previous => ({ ...previous, [name]: e.target.value }))} className={input} /></label>)}</div></fieldset>}
      <label className="flex min-h-11 items-center gap-2 text-sm text-slate-200"><input type="checkbox" checked={negotiable} onChange={e => setNegotiable(e.target.checked)} className="h-4 w-4 accent-red-600" />Price is negotiable</label><label className={label}>Preferred contact <span className="font-normal text-slate-400">(preview only)</span><select value={contact} onChange={e => setContact(e.target.value)} className={input}><option>Messages</option><option>WhatsApp</option><option>Social media</option></select><span className="mt-1 block text-xs font-normal text-slate-400">No contact method is connected or shared with buyers.</span></label>
      {error && <p role="alert" className="text-sm text-red-300">{error}</p>}<button type="submit" disabled={processing} className="min-h-11 disabled:opacity-50 rounded-xl bg-nca-red px-5 text-sm font-bold text-white hover:bg-nca-red-dark">Review advert</button>
    </form> : <section className="seller-neo-surface mt-5 rounded-2xl p-5 sm:p-6" aria-labelledby="review-title"><h2 id="review-title" className="text-lg font-bold text-white">Review your advert</h2><p className="mt-1 text-sm text-slate-400">Check these example details before saving.</p>{images.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{images.map((src, i) => <img key={i} src={src} alt={`Listing photo ${i + 1}`} className="h-24 w-24 rounded-xl object-cover" />)}</div>}<dl className="mt-4 space-y-3 text-sm">{[["Title",title],["Description",description],["Price",`₦${Number(price).toLocaleString("en-NG")}${negotiable ? " · Negotiable" : " · Fixed"}`],["Category",category],["Condition",condition],["Campus",campus],["Pickup and exchange",pickup || "Not provided"],...[...specNames].filter(name => category === "Phones & Electronics" && specs[name]?.trim()).map(name => [name, specs[name]]),["Preferred contact",`${contact} · preview only`]].map(([k,v]) => <div key={k}><dt className="font-semibold text-slate-400">{k}</dt><dd className="mt-1 whitespace-pre-wrap break-words text-slate-200">{v}</dd></div>)}</dl><p className="mt-4 text-xs leading-5 text-slate-400">Saving is local only. Photos stay in this tab. No advert is published or submitted for review.</p>{error && <p role="alert" className="mt-3 text-sm text-red-300">{error}</p>}<div className="mt-5 flex flex-wrap gap-2"><button type="button" onClick={saveListing} className="min-h-11 rounded-xl bg-nca-red px-5 text-sm font-bold text-white hover:bg-nca-red-dark">Save example advert</button><button type="button" onClick={() => { setReview(false); setError(""); }} className="min-h-11 rounded-xl border border-white/15 px-5 text-sm font-semibold text-slate-200 hover:bg-white/5">Edit details</button></div></section>}
  </div>;
}
