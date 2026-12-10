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
  const [form, setForm] = useState(EMPTY_FORM);

  const isAllCampuses = campus === ALL_CAMPUSES;

  const visibleRequests = useMemo(() => {
    return requests.filter((request) => {
      if (filter !== "All" && request.category !== filter) return false;
      if (!isAllCampuses && request.campus !== campus) return false;
      return true;
    });
  }, [requests, filter, isAllCampuses, campus]);

  const handleOffer = (id: string) => {
    setOffered((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const request: CampusRequest = {
      id: `req-${Date.now()}`,
      name: "You",
      initials: "YO",
      tone: "bg-nca-red/20 text-red-200",
      campus: isAllCampuses ? "University of Ibadan" : campus,
      time: "Just now",
      category: form.category,
      title: form.title.trim() || "Untitled request",
      details:
        form.details.trim() ||
        "No extra details added yet. Message me if you have what I need.",
      budget: form.budget.trim() ? `₦${form.budget.trim()}` : "Open to offers",
      replies: 0,
      verified: true,
    };

    setRequests((current) => [request, ...current]);
    setFilter("All");
    setForm(EMPTY_FORM);
    setPosted(true);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                  filter === item
                    ? "border-nca-red/40 bg-nca-red/10 text-white"
                    : "border-white/10 bg-white/[0.03] text-slate-400 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <p className="text-[12px] text-slate-500">
            <span className="font-semibold text-white">{visibleRequests.length}</span>{" "}
            open {visibleRequests.length === 1 ? "request" : "requests"}
            {!isAllCampuses && (
              <span className="text-slate-400"> · {getCampus(campus).short}</span>
            )}
          </p>
        </div>

        <div className="mt-5 space-y-4">
          {visibleRequests.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/10 p-14 text-center">
              <Icon name="search" className="mx-auto h-8 w-8 text-slate-600" />
              <p className="mt-3 text-sm font-semibold text-slate-200">
                No requests here yet
              </p>
              <p className="mt-1 text-[12px] text-slate-500">
                Try another category or switch back to all campuses.
              </p>
            </div>
          ) : (
            visibleRequests.map((request) => {
              const hasOffered = offered.has(request.id);
              const requestCampus = getCampus(request.campus);

              return (
                <article
                  key={request.id}
                  className="group rounded-2xl border border-white/5 bg-white/[0.03] p-5 transition-colors hover:border-white/10 hover:bg-white/[0.045]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${request.tone}`}
                      >
                        {request.initials}
                      </span>
                      <div className="min-w-0">
                        <p className="flex items-center gap-1.5 truncate text-[12.5px] font-semibold text-slate-100">
                          {request.name}
                          {request.verified && (
                            <Icon name="shield" className="h-3 w-3 shrink-0 text-emerald-400" />
                          )}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1 truncate text-[10.5px] text-slate-500">
                          <Icon name="pin" className="h-2.5 w-2.5 shrink-0 text-slate-600" />
                          {requestCampus.short}, {requestCampus.state}
                          <span className="text-slate-700">·</span>
                          {request.time}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.1em] text-slate-400">
                      {request.category}
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-[16px] font-bold leading-snug text-white">
                    {request.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-400">
                    {request.details}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-3.5">
                    <div className="flex items-center gap-4 text-[11px]">
                      <span>
                        <span className="text-slate-500">Budget </span>
                        <span className="font-semibold text-white">{request.budget}</span>
                      </span>
                      <span className="flex items-center gap-1 text-slate-500">
                        <Icon name="chat" className="h-3 w-3" />
                        {request.replies} replies
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOffer(request.id)}
                      className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-bold transition-colors ${
                        hasOffered
                          ? "bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/20"
                          : "bg-white/[0.06] text-slate-200 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <Icon
                        name={hasOffered ? "check" : "send"}
                        className="h-3.5 w-3.5"
                        strokeWidth={2}
                      />
                      {hasOffered ? "Offer sent" : "I can help"}
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>

      <aside id="post-request" className="h-fit min-w-0 scroll-mt-24 lg:sticky lg:top-24">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-5 shadow-xl shadow-black/20">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-nca-red/15 text-nca-red">
              <Icon name="plus" className="h-4 w-4" strokeWidth={2.2} />
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                ISO board
              </p>
              <h2 className="text-sm font-bold text-white">Post a request</h2>
            </div>
          </div>

          {posted ? (
            <div className="mt-5 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-5 text-center">
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                <Icon name="check" className="h-5 w-5" strokeWidth={2.4} />
              </span>
              <p className="mt-3 text-sm font-bold text-white">Request posted 🎉</p>
              <p className="mt-1 text-[12px] leading-relaxed text-emerald-200/70">
                Students on your campus can now see it and offer to help.
              </p>
              <button
                type="button"
                onClick={() => setPosted(false)}
                className="mt-4 w-full rounded-xl bg-white/[0.08] py-2.5 text-[12px] font-semibold text-white transition-colors hover:bg-white/[0.12]"
              >
                Post another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div>
                <label htmlFor="request-campus" className="mb-1.5 block text-[10.5px] font-semibold text-slate-400">
                  Campus
                </label>
                <div className="relative">
                  <select
                    id="request-campus"
                    value={campus}
                    onChange={(event) => setCampus(event.target.value)}
                    className="w-full appearance-none rounded-xl border border-white/10 bg-[#0A1020] px-3 py-2.5 pr-9 text-[12.5px] text-white outline-none transition-colors focus:border-nca-red/50"
                  >
                    {CAMPUSES.map((item) => (
                      <option key={item.name} value={item.name}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                  <Icon
                    name="chevronDown"
                    className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="request-title" className="mb-1.5 block text-[10.5px] font-semibold text-slate-400">
                  What do you need?
                </label>
                <input
                  id="request-title"
                  value={form.title}
                  onChange={(event) => setForm({ ...form, title: event.target.value })}
                  placeholder="e.g. Used MTH101 textbook"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#0A1020] px-3 py-2.5 text-[12.5px] text-white placeholder:text-slate-600 outline-none transition-colors focus:border-nca-red/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="min-w-0">
                  <label htmlFor="request-category" className="mb-1.5 block text-[10.5px] font-semibold text-slate-400">
                    Category
                  </label>
                  <div className="relative">
                    <select
                      id="request-category"
                      value={form.category}
                      onChange={(event) => setForm({ ...form, category: event.target.value })}
                      className="w-full appearance-none rounded-xl border border-white/10 bg-[#0A1020] px-3 py-2.5 pr-8 text-[12px] text-white outline-none transition-colors focus:border-nca-red/50"
                    >
                      {FILTERS.filter((item) => item !== "All").map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    <Icon
                      name="chevronDown"
                      className="pointer-events-none absolute right-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-slate-500"
                    />
                  </div>
                </div>
                <div className="min-w-0">
                  <label htmlFor="request-budget" className="mb-1.5 block text-[10.5px] font-semibold text-slate-400">
                    Budget (₦)
                  </label>
                  <input
                    id="request-budget"
                    type="number"
                    min="0"
                    value={form.budget}
                    onChange={(event) => setForm({ ...form, budget: event.target.value })}
                    placeholder="10000"
                    className="w-full rounded-xl border border-white/10 bg-[#0A1020] px-3 py-2.5 text-[12.5px] text-white placeholder:text-slate-600 outline-none transition-colors focus:border-nca-red/50"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="request-details" className="mb-1.5 block text-[10.5px] font-semibold text-slate-400">
                  Details <span className="font-normal text-slate-600">(optional)</span>
                </label>
                <textarea
                  id="request-details"
                  rows={3}
                  value={form.details}
                  onChange={(event) => setForm({ ...form, details: event.target.value })}
                  placeholder="Condition, meet-up spot, deadline..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#0A1020] px-3 py-2.5 text-[12.5px] text-white placeholder:text-slate-600 outline-none transition-colors focus:border-nca-red/50"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-nca-red px-4 py-3 text-[12.5px] font-bold text-white shadow-lg shadow-nca-red/20 transition-colors hover:bg-nca-red-dark"
              >
                <Icon name="send" className="h-4 w-4" strokeWidth={2} />
                Post request
              </button>
              <p className="text-center text-[10px] text-slate-600">
                Visible to students on your selected campus.
              </p>
            </form>
          )}
        </div>

        <div className="mt-4 rounded-2xl border border-white/5 bg-white/[0.02] p-4">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300">
            <Icon name="shield" className="h-3.5 w-3.5 text-emerald-400" />
            Safer campus deals
          </p>
          <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
            Meet in public campus spots, inspect items before paying, and never
            send money to someone you haven&apos;t met.
          </p>
        </div>
      </aside>
    </div>
  );
}
