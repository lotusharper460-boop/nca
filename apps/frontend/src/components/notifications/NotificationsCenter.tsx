"use client";

import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { NOTIFICATIONS, type CampusNotification } from "@/lib/inbox-data";
import { useReadNotifications } from "@/lib/use-read-notifications";

function NotificationRow({
  item,
  unread,
  onOpen,
}: {
  item: CampusNotification;
  unread: boolean;
  onOpen: () => void;
}) {
  return (
    <Link
      href={item.href}
      onClick={onOpen}
      className="group flex items-start gap-3.5 rounded-2xl border border-white/[0.06] bg-nca-card p-4 transition-colors hover:border-white/15 hover:bg-white/[0.035]"
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.tone}`}
      >
        <Icon name={item.icon} className="h-[18px] w-[18px]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-start justify-between gap-3">
          <span className="text-[13px] font-semibold text-slate-100 group-hover:text-white">
            {item.title}
          </span>
          <span className="shrink-0 text-[10.5px] text-slate-500">{item.time}</span>
        </span>
        <span className="mt-1 block text-[12px] leading-relaxed text-slate-400">
          {item.body}
        </span>
      </span>
      {unread && (
        <span
          className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-nca-red"
          aria-label="Unread"
        />
      )}
    </Link>
  );
}

export default function NotificationsCenter() {
  const { isRead, markRead, markAllRead, unreadCount } = useReadNotifications();
  const today = NOTIFICATIONS.filter((item) => item.group === "today");
  const earlier = NOTIFICATIONS.filter((item) => item.group === "earlier");

  return (
    <div className="min-h-screen bg-nca-canvas">
      <section className="border-b border-white/[0.06] bg-nca-canvas">
        <div className="mx-auto max-w-4xl px-4 pb-8 pt-10 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-300">
                <Icon name="bell" className="h-3.5 w-3.5 text-nca-red" />
                Preview activity
              </div>
              <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Notifications
              </h1>
              <p className="mt-1.5 max-w-xl text-[13px] leading-relaxed text-slate-400">
                Price drops, advert updates, and replies from your campus.
              </p>
            </div>
            <button
              type="button"
              onClick={markAllRead}
              disabled={unreadCount === 0}
              className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[12px] font-semibold text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Icon name="check" className="h-3.5 w-3.5" />
              {unreadCount === 0 ? "All caught up" : "Mark all read"}
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <p className="sr-only" role="status" aria-live="polite">
          {unreadCount === 0
            ? "All notifications marked as read"
            : `${unreadCount} unread notifications`}
        </p>

        <div className="flex items-center gap-2">
          <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
            Today
          </h2>
          {unreadCount > 0 && (
            <span className="rounded-full bg-nca-red/10 px-2 py-0.5 text-[9.5px] font-bold text-red-300 ring-1 ring-nca-red/20">
              {unreadCount} new
            </span>
          )}
        </div>
        <div className="mt-3 space-y-2.5">
          {today.map((item) => (
            <NotificationRow
              key={item.id}
              item={item}
              unread={item.unread && !isRead(item.id)}
              onOpen={() => markRead(item.id)}
            />
          ))}
        </div>

        <h2 className="mt-8 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
          Earlier
        </h2>
        <div className="mt-3 space-y-2.5">
          {earlier.map((item) => (
            <NotificationRow
              key={item.id}
              item={item}
              unread={item.unread && !isRead(item.id)}
              onOpen={() => markRead(item.id)}
            />
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-slate-400">
              <Icon name="settings" className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[12.5px] font-semibold text-slate-200">
                Notification preferences
              </p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-slate-400">
                Account settings are not connected yet. These preview alerts are
                stored only on this device.
              </p>
            </div>
          </div>
          <Link
            href="/help"
            className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[11.5px] font-semibold text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            Get help
          </Link>
        </div>
      </div>
    </div>
  );
}
