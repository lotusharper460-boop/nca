"use client";

import { useState } from "react";

export default function ShareListing({ title }: { title: string }) {
  const [message, setMessage] = useState("");
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title, url: window.location.href });
      else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setMessage("Link copied");
      } else setMessage("Copy the address from your browser to share.");
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setMessage("Copy the address from your browser to share.");
    }
  };
  return <div className="flex items-center gap-2"><button type="button" onClick={share} className="min-h-11 rounded-xl border border-white/15 px-4 text-sm font-semibold text-slate-200 hover:bg-white/5">Share</button><span role="status" className="text-xs text-slate-300">{message}</span></div>;
}
