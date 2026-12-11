"use client";

import { useMemo, useState } from "react";
import Icon from "@/components/ui/Icon";
import { ALL_CAMPUSES, CAMPUSES, getCampus } from "@/lib/campuses";
import { useCampus } from "@/lib/use-campus";

interface CampusRequest {
  id: string;
  name: string;
  initials: string;
  tone: string;
  campus: string;
  time: string;
  category: string;
  title: string;
  details: string;
  budget: string;
  replies: number;
  verified: boolean;
}

const FILTERS = ["All", "Textbooks", "Electronics", "Hostel Gear", "Services"];

const INITIAL_REQUESTS: CampusRequest[] = [
  {
    id: "req-1",
    name: "Damilola S.",
    initials: "DS",
    tone: "bg-blue-500/20 text-blue-200",
    campus: "University of Ibadan",
    time: "12m ago",
    category: "Textbooks",
    title: "Need a used MTH101 textbook before Friday",
    details:
      "Looking for Calculus by Stroud or the UI MTH101 past-question pack. Neat copies only please — I have a test on Friday and the bookstore is sold out.",
    budget: "₦6,000 – ₦9,000",
    replies: 4,
    verified: true,
  },
  {
    id: "req-2",
    name: "Tobi A.",
    initials: "TA",
    tone: "bg-amber-500/20 text-amber-200",
    campus: "University of Lagos",
    time: "38m ago",
    category: "Electronics",
    title: "ISO a working mini fridge for New Hall",
    details:
      "My old fridge finally gave up. Looking for a 50L–90L fridge that can survive a hostel socket. I can inspect around Akoka this weekend.",
    budget: "₦70,000 – ₦120,000",
    replies: 7,
    verified: true,
  },
  {
    id: "req-3",
    name: "Amaka O.",
    initials: "AO",
    tone: "bg-rose-500/20 text-rose-200",
    campus: "Obafemi Awolowo University",
    time: "1h ago",
    category: "Hostel Gear",
    title: "Looking for a study desk and reading lamp",
    details:
      "Moving into Angola Hall next week. A small wooden desk, a reading lamp, and a comfortable chair would be perfect. Can pick up anywhere on campus.",
    budget: "₦15,000 – ₦25,000",
    replies: 3,
    verified: true,
  },
  {
    id: "req-4",
    name: "Ibrahim M.",
    initials: "IM",
    tone: "bg-emerald-500/20 text-emerald-200",
    campus: "Ahmadu Bello University",
    time: "2h ago",
    category: "Services",
    title: "Need a project typist for 80 pages (APA)",
    details:
      "Final year project needs clean formatting, table of contents, and references. I have the full draft ready. Looking for someone who can deliver in 5 days.",
    budget: "₦18,000 – ₦30,000",
    replies: 9,
    verified: false,
  },
  {
    id: "req-5",
    name: "Ngozi E.",
    initials: "NE",
    tone: "bg-indigo-500/20 text-indigo-200",
    campus: "University of Nigeria",
    time: "4h ago",
    category: "Electronics",
    title: "WTB a cheap laptop for assignments",
    details:
      "Anything with at least 8GB RAM and a working battery. Not gaming — just assignments, Zoom classes, and light design work. Nsukka campus preferred.",
    budget: "₦120,000 – ₦180,000",
    replies: 5,
    verified: true,
  },
  {
    id: "req-6",
    name: "Seyi K.",
    initials: "SK",
    tone: "bg-cyan-500/20 text-cyan-200",
    campus: "University of Benin",
    time: "6h ago",
    category: "Textbooks",
    title: "ISO Anatomy atlas and lab coat (size M)",
    details:
      "First-year med student. Looking for Netter's Anatomy atlas and a clean white lab coat, size M. Please send photos and your price.",
    budget: "₦10,000 – ₦18,000",
    replies: 2,
    verified: true,
  },
];

const EMPTY_FORM = {
  title: "",
  details: "",
  budget: "",
  category: "Textbooks",
};

export default function RequestBoard() {
  const { campus, setCampus } = useCampus();
  const [filter, setFilter] = useState("All");
  const [requests, setRequests] = useState<CampusRequest[]>(INITIAL_REQUESTS);
  const [offered, setOffered] = useState<Set<string>>(new Set());
  const [posted, setPosted] = useState(false);
  const [error, setError] = useState("");
  const [formCampus, setFormCampus] = useState("");
  const [form, setForm] = useState(EMPTY_FORM);
  const selectedCampus = formCampus || (campus !== ALL_CAMPUSES ? campus : "");
  const visibleRequests = useMemo(() => requests.filter((request) =>
    (filter === "All" || request.category === filter) &&
    (campus === ALL_CAMPUSES || request.campus === campus),
  ), [requests, filter, campus]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.title.trim()) { setError("Please enter what you need."); return; }
    if (!selectedCampus) { setError("Please choose a campus for your request."); return; }
    setRequests((current) => [{
      id: `req-${Date.now()}`, name: "You", initials: "YO", tone: "bg-nca-red/20 text-red-200",
      campus: selectedCampus, time: "Just now", category: form.category, title: form.title.trim(),
      details: form.details.trim() || "No additional details provided.",
      budget: form.budget.trim() ? `₦${Number(form.budget).toLocaleString("en-NG")}` : "Open to offers",
      replies: 0, verified: false,
    }, ...current]);
    setCampus(selectedCampus);
    setFilter("All");
    setForm(EMPTY_FORM);
    setError("");
    setPosted(true);
  };

  const inputClass = "min-h-11 w-full rounded-xl border border-white/15 bg-[#0A1020] px-3 text-sm text-white placeholder:text-slate-400 focus:border-blue-300";
  const labelClass = "mb-1.5 block text-xs font-semibold text-slate-300";

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,2.1fr)_minmax(300px,1fr)] lg:gap-7">
      <section className="min-w-0" aria-labelledby="request-feed-title">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2"><div><h2 id="request-feed-title" className="text-xl font-bold text-white">Campus requests</h2><p className="mt-1 text-sm text-slate-400">Example requests · {visibleRequests.length} shown{campus !== ALL_CAMPUSES && ` · ${getCampus(campus).short}`}</p></div></div>
        <div className="flex max-w-full flex-wrap gap-2" aria-label="Filter requests by category">
          {FILTERS.map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className={`min-h-10 rounded-full border px-3.5 text-xs font-semibold transition-colors active:scale-[0.98] ${filter === item ? "border-nca-red/50 bg-nca-red/15 text-white" : "border-white/15 bg-white/[0.03] text-slate-300 hover:bg-white/[0.08] hover:text-white"}`}>{item}</button>)}
        </div>
        <div className="mt-4 space-y-3" aria-live="polite">
          {visibleRequests.length === 0 ? <div className="rounded-2xl border border-dashed border-white/15 px-6 py-10 text-center"><Icon name="search" className="mx-auto h-7 w-7 text-slate-400" /><h3 className="mt-3 font-semibold text-white">No requests in this preview</h3><p className="mt-1 text-sm text-slate-300">Try another category or select a different campus in the header.</p></div> : visibleRequests.map((request) => {
            const requestCampus = getCampus(request.campus);
            const hasOffered = offered.has(request.id);
            return <article key={request.id} className="rounded-2xl border border-white/10 bg-nca-card p-4 transition-colors hover:border-white/20 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                <p className="flex min-w-0 items-center gap-2 text-xs font-semibold text-slate-200"><span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] ${request.tone}`}>{request.initials}</span><span className="truncate">{request.name}</span></p>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-semibold text-blue-200">{request.category}</span>
              </div>
              <h3 className="mt-3 text-base font-bold leading-snug text-white">{request.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{request.details}</p>
              <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-300"><Icon name="pin" className="h-3.5 w-3.5 text-blue-300" /><span>{requestCampus.name}</span><span aria-hidden="true">·</span><span>{request.time}</span></p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3"><div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300"><span>Budget <strong className="text-sm text-white">{request.budget}</strong></span><span className="inline-flex items-center gap-1"><Icon name="chat" className="h-3.5 w-3.5" />{request.replies} {request.replies === 1 ? "reply" : "replies"}</span></div><button type="button" aria-pressed={hasOffered} onClick={() => setOffered((current) => { const next = new Set(current); if (next.has(request.id)) next.delete(request.id); else next.add(request.id); return next; })} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 text-xs font-bold text-slate-100 transition-colors hover:bg-white/10 active:bg-white/15"><Icon name={hasOffered ? "check" : "send"} className="h-4 w-4" />{hasOffered ? "Preview selected" : "I can help"}</button></div>
              {hasOffered && <p role="status" className="mt-2 text-xs text-slate-300">Demo only — no response has been sent.</p>}
            </article>;
          })}
        </div>
      </section>
      <aside id="post-request" className="request-form-sidebar min-w-0 scroll-mt-24">
        <div className="rounded-2xl border border-white/10 bg-nca-card p-4 sm:p-5">
          <h2 className="text-lg font-bold text-white">Post a request</h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-300">Tell your campus what you’re looking for.</p>
          {posted ? <div role="status" className="mt-4 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-4"><p className="font-semibold text-white">Request added to this preview</p><p className="mt-1 text-sm text-slate-300">It is only visible on this page and will disappear when you refresh. No request was published.</p><button type="button" onClick={() => setPosted(false)} className="mt-3 min-h-11 rounded-xl border border-white/15 px-4 text-sm font-semibold text-white hover:bg-white/10">Post another</button></div> : <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            <div><label htmlFor="request-title" className={labelClass}>What do you need? <span className="text-red-200">*</span></label><input id="request-title" value={form.title} onChange={(event) => { setForm({ ...form, title: event.target.value }); setError(""); }} placeholder="e.g. Used MTH101 textbook" required maxLength={120} className={inputClass} /></div>
            <div><label htmlFor="request-campus" className={labelClass}>Campus <span className="text-red-200">*</span></label><select id="request-campus" value={selectedCampus} onChange={(event) => { setFormCampus(event.target.value); setError(""); }} required className={inputClass}><option value="">Choose a campus</option>{CAMPUSES.filter((item) => item.name !== ALL_CAMPUSES).map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}</select></div>
            <div className="grid grid-cols-2 gap-3"><div className="min-w-0"><label htmlFor="request-category" className={labelClass}>Category</label><select id="request-category" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} className={inputClass}>{FILTERS.filter((item) => item !== "All").map((item) => <option key={item} value={item}>{item}</option>)}</select></div><div className="min-w-0"><label htmlFor="request-budget" className={labelClass}>Budget (₦)</label><input id="request-budget" type="number" min="0" value={form.budget} onChange={(event) => setForm({ ...form, budget: event.target.value })} placeholder="Optional" className={inputClass} /></div></div>
            <div><label htmlFor="request-details" className={labelClass}>Details <span className="font-normal text-slate-400">(optional)</span></label><textarea id="request-details" rows={2} maxLength={1000} value={form.details} onChange={(event) => setForm({ ...form, details: event.target.value })} placeholder="Condition, meet-up spot, deadline..." className={`${inputClass} resize-y py-2.5`} /></div>
            {error && <p role="alert" className="text-sm text-red-200">{error}</p>}
            <button type="submit" className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-nca-red px-4 text-sm font-bold text-white transition-colors hover:bg-nca-red-dark active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"><Icon name="send" className="h-4 w-4" />Post request</button>
            <p className="text-xs leading-relaxed text-slate-400">Demo only. Requests are not published or saved.</p>
          </form>}
        </div>
      </aside>
    </div>
  );
}
