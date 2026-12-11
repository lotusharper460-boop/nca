"use client";

import { recordContactClick } from "@/lib/api-client";

type Method = { type: "whatsapp" | "social"; url: string; enabled: boolean };

function validMethod(method: Method) {
  if (!method.enabled || (method.type !== "whatsapp" && method.type !== "social")) return false;
  try {
    const url = new URL(method.url);
    return url.protocol === "https:" && (method.type !== "whatsapp" || url.hostname === "wa.me");
  } catch {
    return false;
  }
}

export default function ContactSellerActions({ advertId, methods }: { advertId: string; methods: Method[] }) {
  const available = methods.filter(validMethod);
  if (!available.length) return <p className="text-sm text-slate-400">No seller-enabled contact methods are available.</p>;
  return <div className="space-y-2">
    {available.map((method, index) => <a key={`${method.type}-${index}`} href={method.url} target="_blank" rel="noopener noreferrer" onClick={() => { void recordContactClick(advertId); }} className="flex min-h-11 items-center justify-center rounded-xl bg-nca-red px-4 text-sm font-bold text-white hover:bg-nca-red-dark">{method.type === "whatsapp" ? "Contact on WhatsApp" : "Contact via social media"} ↗</a>)}
  </div>;
}
