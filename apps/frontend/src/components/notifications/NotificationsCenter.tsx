"use client";

import { useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import type { CampusNotification } from "@/lib/inbox-data";
import { useReadNotifications } from "@/lib/use-read-notifications";

const ICON_STYLES: Record<string, string> = {
  "price-drop": "from-blue-400/30 to-blue-800/25 text-blue-200 ring-blue-300/20",
  "advert-live": "from-emerald-400/30 to-emerald-800/25 text-emerald-200 ring-emerald-300/20",
  "iso-reply": "from-violet-400/30 to-violet-800/25 text-violet-200 ring-violet-300/20",
  message: "from-amber-400/30 to-amber-800/25 text-amber-200 ring-amber-300/20",
  "saved-search": "from-sky-400/30 to-sky-800/25 text-sky-200 ring-sky-300/20",
  safety: "from-rose-400/30 to-rose-800/25 text-rose-200 ring-rose-300/20",
};

function actionLabel(item: CampusNotification) {
  if (item.href.startsWith("/adverts/")) return "View listing";
  if (item.href.startsWith("/messages")) return "Open conversation";
  if (item.href.startsWith("/requests")) return "View requests";
  if (item.href.startsWith("/seller")) return "View dashboard";
  if (item.href.startsWith("/help")) return "Read safety tips";
  return "View details";
}

function NotificationRow({ item, unread, onOpen, onDismiss, onMarkRead }: {
  item: CampusNotification; unread: boolean; onOpen: () => void; onDismiss: () => void; onMarkRead: () => void;
}) {
  const closeMenu = (target: HTMLElement) => target.closest("details")?.removeAttribute("open");
  return <article className={`group relative rounded-2xl border transition-colors motion-reduce:transition-none ${unread ? "border-red-400/25 bg-red-400/[0.045]" : "border-white/10 bg-nca-card"} hover:border-white/25 hover:bg-white/[0.05] active:bg-white/[0.07]`}>
    <Link href={item.href} onClick={onOpen} className="flex min-h-24 items-start gap-3 rounded-2xl py-4 pl-4 pr-14 sm:gap-4 sm:pl-5">
      <span aria-hidden="true" className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br shadow-[inset_1px_1px_4px_rgba(255,255,255,0.15),inset_-2px_-3px_6px_rgba(0,0,0,0.2),0_4px_10px_rgba(0,0,0,0.2)] ring-1 ${ICON_STYLES[item.id] ?? "from-slate-400/20 to-slate-700/20 text-slate-200 ring-white/10"}`}><Icon name={item.icon} className="h-5 w-5" /></span>
      <span className="min-w-0 flex-1"><span className="flex flex-wrap items-center gap-x-2 gap-y-1"><span className="text-sm font-bold leading-snug text-white sm:text-base">{item.title}</span>{unread && <span className="rounded-full bg-nca-red/15 px-2 py-0.5 text-[11px] font-bold text-red-200">New<span className="sr-only">, unread notification</span></span>}</span><span className="mt-1 block text-sm leading-relaxed text-slate-300">{item.body}</span><span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs"><span className="font-semibold text-blue-300">{actionLabel(item)} <span aria-hidden="true">→</span></span><span className="text-slate-400">{item.time}</span></span></span>
    </Link>
    <details className="absolute right-2 top-2 z-20">
      <summary aria-label={`Actions for ${item.title}`} className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl text-slate-300 hover:bg-white/10 hover:text-white [&::-webkit-details-marker]:hidden"><span aria-hidden="true" className="text-xl leading-none">⋯</span></summary>
      <div className="absolute right-0 top-11 w-44 rounded-xl border border-white/15 bg-[#111a2b] p-1.5 shadow-xl shadow-black/40">
        {unread && <button type="button" onClick={(event) => { onMarkRead(); closeMenu(event.currentTarget); }} className="flex min-h-11 w-full items-center rounded-lg px-3 text-left text-sm text-slate-100 hover:bg-white/10">Mark as read</button>}
        <button type="button" onClick={(event) => { closeMenu(event.currentTarget); onDismiss(); }} className="flex min-h-11 w-full items-center rounded-lg px-3 text-left text-sm text-slate-100 hover:bg-white/10">Dismiss</button>
      </div>
    </details>
  </article>;
}

export default function NotificationsCenter() {
  const { visible, dismissedIds, isRead, markRead, markAllRead, dismiss, restoreDismissed, unreadCount } = useReadNotifications();
  const [feedback, setFeedback] = useState("");
  const groups = [
    { label: "Today", items: visible.filter((item) => item.group === "today") },
    { label: "Yesterday", items: visible.filter((item) => item.group === "earlier" && item.time === "Yesterday") },
    { label: "Earlier", items: visible.filter((item) => item.group === "earlier" && item.time !== "Yesterday") },
  ];

  return <div className="notifications-page bg-nca-canvas">
    <section className="border-b border-white/[0.06]"><div className="mx-auto flex max-w-5xl flex-wrap items-end justify-between gap-4 px-4 py-6 sm:px-6 sm:py-7"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">Activity · Demo</p><h1 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Notifications</h1><p className="mt-2 text-sm leading-relaxed text-slate-300">Example updates from your campus marketplace.</p></div><button type="button" onClick={() => { markAllRead(); setFeedback("All visible notifications marked as read on this device."); }} disabled={unreadCount === 0} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 text-sm font-semibold text-slate-100 hover:bg-white/10 active:bg-white/15 disabled:cursor-not-allowed disabled:opacity-50"><Icon name="check" className="h-4 w-4" />{unreadCount === 0 ? "All caught up" : "Mark all read"}</button></div></section>
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      <p role="status" aria-live="polite" className="mb-4 text-sm text-slate-300">{feedback || (unreadCount ? `${unreadCount} unread ${unreadCount === 1 ? "notification" : "notifications"}` : "No unread notifications")}</p>
      {visible.length === 0 ? <div className="rounded-2xl border border-dashed border-white/15 px-6 py-12 text-center"><Icon name="bell" className="mx-auto h-8 w-8 text-slate-400" /><h2 className="mt-4 text-lg font-bold text-white">No notifications to show</h2><p className="mt-1 text-sm text-slate-300">You’ve dismissed all example notifications on this device.</p>{dismissedIds.length > 0 && <button type="button" onClick={() => { restoreDismissed(); setFeedback("Example notifications restored."); }} className="mt-4 min-h-11 rounded-xl bg-nca-red px-4 text-sm font-bold text-white hover:bg-nca-red-dark">Restore examples</button>}</div> : <div className="space-y-7">{groups.filter((group) => group.items.length > 0).map((group) => <section key={group.label} aria-labelledby={`notifications-${group.label.toLowerCase()}`}><div className="mb-3 flex items-center gap-3"><h2 id={`notifications-${group.label.toLowerCase()}`} className="text-xs font-bold uppercase tracking-[0.14em] text-slate-300">{group.label}</h2><span aria-hidden="true" className="h-px flex-1 bg-white/10" /></div><div className="space-y-2.5">{group.items.map((item) => <NotificationRow key={item.id} item={item} unread={item.unread && !isRead(item.id)} onOpen={() => markRead(item.id)} onMarkRead={() => { markRead(item.id); setFeedback("Notification marked as read on this device."); }} onDismiss={() => { dismiss(item.id); setFeedback("Notification dismissed on this device."); }} />)}</div></section>)}</div>}
      {visible.length > 0 && dismissedIds.length > 0 && <button type="button" onClick={() => { restoreDismissed(); setFeedback("Example notifications restored."); }} className="mt-5 min-h-11 text-sm font-semibold text-blue-300 hover:text-blue-200">Restore dismissed examples</button>}
      <p className="mt-6 text-xs leading-relaxed text-slate-400">These notifications are examples. Read and dismissal state is kept on this device. <Link href="/help#account" className="font-semibold text-blue-300 hover:text-blue-200">Get help →</Link></p>
    </div>
  </div>;
}
