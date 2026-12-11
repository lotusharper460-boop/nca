"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FocusEvent } from "react";
import NcaLogo from "@/components/ui/NcaLogo";
import Icon from "@/components/ui/Icon";
import { ALL_CAMPUSES, CAMPUSES, getCampus } from "@/lib/campuses";
import { useCampus } from "@/lib/use-campus";
import { CATEGORIES, getCategory } from "@/lib/categories";
import {
  INBOX_CONVERSATIONS,
  UNREAD_MESSAGE_COUNT,
} from "@/lib/inbox-data";
import { useSaved } from "@/lib/use-saved";
import { useReadNotifications } from "@/lib/use-read-notifications";
import { useDemoProfile } from "@/lib/use-demo-profile";
import PreviewVerifiedBadge from "@/components/account/PreviewVerifiedBadge";

type MenuKey =
  | "campus"
  | "categories"
  | "saved"
  | "messages"
  | "notifications"
  | "profile"
  | null;

const panelClass =
  "absolute right-0 top-full z-50 mt-3 overflow-hidden rounded-2xl border border-white/10 bg-nca-card shadow-2xl shadow-black/50 animate-drop-in";

function priceLabel(price: number) {
  return `₦${price.toLocaleString("en-NG")}`;
}

function navLinkClass(active = false) {
  return `flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors ${
    active
      ? "bg-white/[0.08] text-white"
      : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
  }`;
}

export default function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { campus, setCampus } = useCampus();
  const saved = useSaved();
  const notifications = useReadNotifications();
  const demoProfile = useDemoProfile();
  const unreadNotificationCount = notifications.unreadCount;

  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);

  const campusInfo = getCampus(campus);
  const isAllCampuses = campus === ALL_CAMPUSES;

  useEffect(() => {
    setOpenMenu(null);
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!openMenu) return;

    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (headerRef.current?.contains(target)) return;
      if (drawerRef.current?.contains(target)) return;
      setOpenMenu(null);
    };

    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [openMenu]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setDrawerOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (!media.matches) return;
      setDrawerOpen(false);
      setOpenMenu(null);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;

    const previous = document.activeElement as HTMLElement | null;
    const node = drawerRef.current;

    const getFocusable = () =>
      Array.from(
        node?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((element) => element.getClientRects().length > 0);

    const focusTimer = window.setTimeout(() => {
      node?.querySelector<HTMLElement>("[data-drawer-close]")?.focus();
    }, 0);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const focusable = getFocusable();
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      previous?.focus();
    };
  }, [drawerOpen]);

  const toggleMenu = (menu: MenuKey) => {
    setOpenMenu((current) => (current === menu ? null : menu));
  };

  const closeAll = () => {
    setOpenMenu(null);
    setDrawerOpen(false);
  };

  const onHeaderBlur = (event: FocusEvent<HTMLElement>) => {
    const next = event.relatedTarget as Node | null;
    if (!next) return;
    if (headerRef.current && !headerRef.current.contains(next)) {
      setOpenMenu(null);
    }
  };

  const selectCampus = (nextCampus: string) => {
    setCampus(nextCampus);
    closeAll();

    if (pathname === "/browse") {
      const params = new URLSearchParams(window.location.search);
      if (nextCampus === ALL_CAMPUSES) {
        params.delete("campus");
      } else {
        params.set("campus", nextCampus);
      }
      const query = params.toString();
      router.push(`/browse${query ? `?${query}` : ""}`);
    }
  };

  const browseHref = isAllCampuses
    ? "/browse"
    : `/browse?campus=${encodeURIComponent(campus)}`;

  const categoryHref = (category: string) => {
    const params = new URLSearchParams({ category });
    if (!isAllCampuses) params.set("campus", campus);
    return `/browse?${params.toString()}`;
  };

  const campusMenu = openMenu === "campus" && (
    <div
      id="campus-menu"
      role="dialog"
      aria-label="Choose your campus"
      className="fixed left-3 right-3 top-[68px] z-50 overflow-hidden rounded-2xl border border-white/10 bg-nca-card shadow-2xl shadow-black/50 animate-drop-in sm:absolute sm:left-0 sm:right-auto sm:top-full sm:mt-3 sm:w-80"
    >
      <div className="border-b border-white/[0.08] bg-white/[0.02] px-4 py-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
          Your campus
        </p>
        <p className="mt-0.5 text-sm font-semibold text-white">
          Filter what you see nearby
        </p>
      </div>
      <div className="no-scrollbar max-h-[58vh] overflow-y-auto p-1.5">
        {CAMPUSES.map((item) => {
          const selected = item.name === campus;
          return (
            <button
              key={item.name}
              type="button"
              onClick={() => selectCampus(item.name)}
              aria-pressed={selected}
              className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2.5 text-left transition-colors ${
                selected
                  ? "bg-white/[0.08] text-white"
                  : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
              }`}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-slate-300">
                {item.name === ALL_CAMPUSES ? (
                  <Icon name="grid" className="h-4 w-4" />
                ) : (
                  <span className="text-[9px] font-black tracking-wide text-slate-300">
                    {item.short.slice(0, 4)}
                  </span>
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-semibold text-white">
                  {item.name}
                </span>
                <span className="block text-[11px] text-slate-400">
                  {item.state ? `${item.state} State` : "Browse every campus"}
                </span>
              </span>
              {selected && <Icon name="check" className="h-4 w-4 shrink-0 text-nca-red" />}
            </button>
          );
        })}
      </div>
      <div className="border-t border-white/[0.08] bg-white/[0.02] px-4 py-2.5 text-[11px] text-slate-400">
        We&apos;ll remember your campus on this device.
      </div>
    </div>
  );

  const categoriesMenu = openMenu === "categories" && (
    <div
      id="categories-menu"
      role="dialog"
      aria-label="Browse categories"
      className="absolute left-1/2 top-full z-50 mt-3 w-[560px] max-w-[calc(100vw-2rem)] -translate-x-1/2 overflow-hidden rounded-2xl border border-white/10 bg-nca-card shadow-2xl shadow-black/50 animate-drop-in"
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-5 py-3.5">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
            Explore the marketplace
          </p>
          <p className="mt-0.5 text-sm font-semibold text-white">Shop by category</p>
        </div>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-semibold text-slate-400">
          {CATEGORIES.length} categories
        </span>
      </div>

      <div className="grid grid-cols-2 gap-1.5 p-2">
        {CATEGORIES.map((category) => (
          <Link
            key={category.name}
            href={categoryHref(category.name)}
            onClick={closeAll}
            className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-white/[0.06]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-300 ring-1 ring-blue-400/20 transition-colors group-hover:bg-blue-500/20 group-hover:text-blue-200">
              <Icon name={category.icon} className="h-4 w-4" />
            </span>
            <span className="min-w-0">
              <span className="block text-[13px] font-semibold text-slate-100 group-hover:text-white">
                {category.name}
              </span>
              <span className="mt-0.5 block text-[11px] leading-snug text-slate-400">
                {category.blurb}
              </span>
            </span>
          </Link>
        ))}
      </div>

      <Link
        href="/categories"
        onClick={closeAll}
        className="flex items-center justify-between border-t border-white/[0.08] bg-white/[0.01] px-5 py-3 text-[12px] font-semibold text-blue-300 transition-colors hover:bg-white/[0.04] hover:text-blue-200"
      >
        View all categories
        <Icon name="arrowRight" className="h-4 w-4" />
      </Link>
    </div>
  );

  const savedMenu = openMenu === "saved" && (
    <div
      id="saved-menu"
      role="dialog"
      aria-label="Saved items"
      className={`${panelClass} w-80`}
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-3">
        <p className="text-sm font-semibold text-white">Saved items</p>
        <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] font-semibold text-slate-400">
          {saved.items.length} {saved.items.length === 1 ? "item" : "items"}
        </span>
      </div>

      {saved.items.length === 0 ? (
        <div className="px-4 py-6 text-center">
          <Icon name="bookmark" className="mx-auto h-5 w-5 text-slate-500" />
          <p className="mt-2 text-[12.5px] font-semibold text-slate-200">
            Nothing saved yet
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
            Tap the bookmark on a listing to keep it here.
          </p>
          <Link
            href="/browse"
            onClick={closeAll}
            className="mt-3 inline-flex rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[11px] font-semibold text-slate-200 hover:bg-white/10 hover:text-white"
          >
            Browse listings
          </Link>
        </div>
      ) : (
        <div className="p-1.5">
          {saved.items.slice(0, 3).map((item) => {
            const category = getCategory(item.category);
            return (
              <Link
                key={item.id}
                href={`/adverts/${item.slug || item.id}`}
                onClick={closeAll}
                className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-white/[0.05]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-300">
                  <Icon name={category?.icon ?? "bookmark"} className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[12.5px] font-semibold text-slate-100">
                    {item.isDemo ? `Example: ${item.title}` : item.title}
                  </span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-[11px]">
                    <span className="font-bold text-white">{priceLabel(item.price)}</span>
                    <span className="text-slate-600">·</span>
                    <span className="truncate text-slate-400">{item.campus}</span>
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      )}

      <Link
        href="/saved"
        onClick={closeAll}
        className="flex items-center justify-between border-t border-white/[0.08] bg-white/[0.01] px-4 py-3 text-[12px] font-semibold text-blue-300 transition-colors hover:bg-white/[0.03] hover:text-blue-200"
      >
        View all saved items
        <Icon name="arrowRight" className="h-4 w-4" />
      </Link>
    </div>
  );

  const messagesMenu = openMenu === "messages" && (
    <div
      id="messages-menu"
      role="dialog"
      aria-label="Messages"
      className={`${panelClass} w-[340px]`}
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-3">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-white">Messages</p>
          <span className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-[0.12em] text-slate-400">
            Preview
          </span>
        </div>
        <span className="rounded-full bg-nca-red/15 px-2 py-0.5 text-[10px] font-semibold text-red-300 ring-1 ring-nca-red/30">
          {UNREAD_MESSAGE_COUNT} unread
        </span>
      </div>
      <div className="p-1.5">
        {INBOX_CONVERSATIONS.map((conversation) => {
          const last = conversation.messages[conversation.messages.length - 1];
          return (
            <Link
              key={conversation.id}
              href={`/messages?chat=${conversation.id}`}
              onClick={closeAll}
              className="flex w-full items-start gap-3 rounded-xl p-2.5 text-left transition-colors hover:bg-white/[0.05]"
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${conversation.tone}`}
              >
                {conversation.initials}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate text-[12.5px] font-semibold text-slate-100">
                    {conversation.name}
                  </span>
                  <span className="shrink-0 text-[10px] text-slate-400">
                    {conversation.time}
                  </span>
                </span>
                <span className="mt-0.5 flex items-center gap-1.5">
                  <span className="truncate text-[11.5px] text-slate-400">
                    {last?.text ?? conversation.item}
                  </span>
                  {conversation.unread > 0 && (
                    <span className="ml-auto flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full bg-nca-red px-1 text-[9px] font-bold text-white">
                      {conversation.unread}
                    </span>
                  )}
                </span>
              </span>
            </Link>
          );
        })}
      </div>
      <Link
        href="/messages"
        onClick={closeAll}
        className="flex items-center justify-between border-t border-white/[0.08] bg-white/[0.01] px-4 py-3 text-[12px] font-semibold text-blue-300 transition-colors hover:bg-white/[0.03] hover:text-blue-200"
      >
        Open inbox
        <Icon name="arrowRight" className="h-4 w-4" />
      </Link>
    </div>
  );

  const notificationsMenu = openMenu === "notifications" && (
    <div
      id="notifications-menu"
      role="dialog"
      aria-label="Notifications"
      className={`${panelClass} w-[360px]`}
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-3">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-white">Notifications</p>
          <span className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-[0.12em] text-slate-400">
            Preview
          </span>
        </div>
        <span className="text-[10px] font-semibold text-slate-400">
          {unreadNotificationCount} unread
        </span>
      </div>
      <div className="p-1.5">
        {notifications.visible.length === 0 && <p className="px-4 py-5 text-center text-sm text-slate-400">No notifications to show.</p>}
        {notifications.visible.slice(0, 3).map((notification) => (
          <Link
            key={notification.id}
            href={notification.href}
            onClick={() => { notifications.markRead(notification.id); closeAll(); }}
            className="flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-white/[0.05]"
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${notification.tone}`}
            >
              <Icon name={notification.icon} className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-start justify-between gap-2">
                <span className="block text-[12.5px] font-semibold text-slate-100">
                  {notification.title}
                </span>
                {notification.unread && !notifications.isRead(notification.id) && (
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-nca-red" />
                )}
              </span>
              <span className="mt-0.5 block text-[11px] leading-snug text-slate-400">
                {notification.body}
              </span>
            </span>
            <span className="shrink-0 text-[10px] text-slate-400">{notification.time}</span>
          </Link>
        ))}
      </div>
      <Link
        href="/notifications"
        onClick={closeAll}
        className="flex items-center justify-between border-t border-white/[0.08] bg-white/[0.01] px-4 py-3 text-[12px] font-semibold text-blue-300 transition-colors hover:bg-white/[0.03] hover:text-blue-200"
      >
        View all notifications
        <Icon name="arrowRight" className="h-4 w-4" />
      </Link>
    </div>
  );

  const profileMenu = openMenu === "profile" && (
    <div
      id="profile-menu"
      role="dialog"
      aria-label="Account menu"
      className={`${panelClass} w-64`}
    >
      <div className="border-b border-white/[0.08] bg-white/[0.02] px-4 py-3.5">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-700 text-sm font-bold text-white ring-1 ring-white/15">
            <Icon name="user" className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{demoProfile.signedIn ? "Ada Student" : "Your account"}</p>
            <p className="mt-0.5 text-[10.5px] text-slate-400">{demoProfile.signedIn ? "Example account" : "Sign-in not connected"}</p>
            {demoProfile.verifiedPreview && <span className="mt-1.5 inline-flex"><PreviewVerifiedBadge /></span>}
          </div>
        </div>
        <p className="mt-2.5 flex items-center gap-1 text-[11px] text-slate-400">
          <Icon name="pin" className="h-3 w-3 text-nca-red" />
          {isAllCampuses ? "All campuses" : `${campusInfo.short}, ${campusInfo.state}`}
        </p>
      </div>

      <div className="p-1.5">
        <Link href="/account" onClick={closeAll} className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-slate-300 hover:bg-white/[0.06] hover:text-white"><Icon name="user" className="h-4 w-4 text-slate-400" /> {demoProfile.signedIn ? "Your account" : "Sign in / Create account"}</Link>
        <Link href="/verification" onClick={closeAll} className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-slate-300 hover:bg-white/[0.06] hover:text-white"><Icon name="shield" className="h-4 w-4 text-slate-400" /> Student verification</Link>
        <Link href="/safety" onClick={closeAll} className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-slate-300 hover:bg-white/[0.06] hover:text-white"><Icon name="help" className="h-4 w-4 text-slate-400" /> Trust &amp; safety</Link>
        <Link
          href="/seller"
          onClick={closeAll}
          className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
        >
          <Icon name="tag" className="h-4 w-4 text-slate-400" />
          My listings
        </Link>
        <Link
          href="/saved"
          onClick={closeAll}
          className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
        >
          <Icon name="bookmark" className="h-4 w-4 text-slate-400" />
          Saved items
        </Link>
        <Link
          href="/seller#demo-listing"
          onClick={closeAll}
          className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
        >
          <Icon name="plus" className="h-4 w-4 text-slate-400" />
          Post an advert
        </Link>
        <Link
          href="/requests"
          onClick={closeAll}
          className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
        >
          <Icon name="help" className="h-4 w-4 text-slate-400" />
          My requests
        </Link>
      </div>

      <div className="border-t border-white/[0.08] px-4 py-2.5 text-[10.5px] leading-relaxed text-slate-500">
        Sign-in and account settings are not connected in this preview.
      </div>
    </div>
  );

  return (
    <>
      <header
        ref={headerRef}
        onBlur={onHeaderBlur}
        className="sticky top-0 z-50 border-b border-white/[0.06] bg-nca-canvas/[0.97] backdrop-blur-xl"
      >
        <div className="relative mx-auto flex h-16 max-w-7xl items-center gap-2 px-2.5 sm:gap-3 sm:px-6 lg:h-[70px]">
          <Link
            href="/"
            onClick={closeAll}
            className="group flex min-w-0 shrink-0 items-center gap-2.5"
            aria-label="NCA Campus Market home"
          >
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-[1.03] min-[360px]:h-12 min-[360px]:w-12">
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.32),transparent_68%)] blur-[2px]"
              />
              <NcaLogo
                alt=""
                className="relative h-full w-full object-contain drop-shadow-[0_2px_10px_rgba(37,99,235,0.4)]"
                width={48}
                height={48}
                priority
              />
            </span>
            <span className="hidden min-w-0 flex-col leading-none sm:flex lg:hidden xl:flex">
              <span className="whitespace-nowrap text-[15px] font-extrabold tracking-tight text-white">
                NCA Campus <span className="text-nca-red">Market</span>
              </span>
              <span className="mt-1 text-[8.5px] font-bold uppercase tracking-[0.22em] text-slate-400">
                Buy · Sell · Connect
              </span>
            </span>
          </Link>

          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => toggleMenu("campus")}
              aria-haspopup="dialog"
              aria-controls="campus-menu"
              aria-expanded={openMenu === "campus"}
              aria-label={`Choose campus. Current campus: ${
                isAllCampuses ? ALL_CAMPUSES : campus
              }`}
              className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[12px] font-medium transition-colors sm:px-3 ${
                openMenu === "campus"
                  ? "border-nca-red/50 bg-nca-red/10 text-white"
                  : "border-white/10 bg-white/[0.05] text-slate-200 hover:border-white/20 hover:bg-white/[0.08]"
              }`}
              title={campus}
            >
              <Icon name="pin" className="h-3.5 w-3.5 shrink-0 text-nca-red" />
              <span className="max-w-[78px] truncate sm:max-w-[130px]">
                {isAllCampuses ? (
                  <>
                    <span className="min-[360px]:hidden">All</span>
                    <span className="hidden min-[360px]:inline">All Campuses</span>
                  </>
                ) : (
                  campusInfo.short
                )}
                {!isAllCampuses && (
                  <span className="hidden text-slate-400 md:inline">, {campusInfo.state}</span>
                )}
              </span>
              <Icon
                name="chevronDown"
                className={`h-3 w-3 shrink-0 text-slate-400 transition-transform ${
                  openMenu === "campus" ? "rotate-180" : ""
                }`}
              />
            </button>
            {campusMenu}
          </div>

          <div className="relative hidden min-w-0 flex-1 items-center justify-center gap-2 lg:flex">
            <nav
              className="flex shrink-0 items-center gap-0.5"
              aria-label="Main navigation"
            >
              <Link
                href={browseHref}
                className={navLinkClass(pathname === "/browse")}
              >
                Browse
              </Link>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleMenu("categories")}
                  aria-haspopup="dialog"
                  aria-controls="categories-menu"
                  aria-expanded={openMenu === "categories"}
                  className={`${navLinkClass(openMenu === "categories")}`}
                >
                  Categories
                  <Icon
                    name="chevronDown"
                    className={`h-3.5 w-3.5 text-slate-400 transition-transform ${
                      openMenu === "categories" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {categoriesMenu}
              </div>

              <Link
                href="/requests"
                className={navLinkClass(pathname === "/requests")}
              >
                Requests
                <span className="ml-1 rounded-full bg-emerald-400/10 px-1.5 py-0.5 text-[8.5px] font-black uppercase tracking-[0.12em] text-emerald-300 ring-1 ring-emerald-400/20">
                  ISO
                </span>
              </Link>
            </nav>

            <form
              action="/browse"
              method="get"
              role="search"
              className="flex min-w-0 max-w-44 flex-1 items-center gap-1 rounded-xl border border-white/10 bg-white/[0.06] pl-2 pr-1 focus-within:border-blue-400/60 focus-within:ring-2 focus-within:ring-blue-400/20"
            >
              <input
                type="search"
                name="q"
                placeholder="Search campus listings..."
                aria-label="Search campus listings"
                autoComplete="off"
                className="h-9 w-full min-w-0 bg-transparent px-1 text-[13px] text-white placeholder:text-slate-400 focus:outline-none"
              />
              {!isAllCampuses && <input type="hidden" name="campus" value={campus} />}
              <button
                type="submit"
                aria-label="Submit search"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <Icon name="search" className="h-4 w-4" />
              </button>
            </form>
          </div>

          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <div className="hidden items-center gap-0.5 lg:flex">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleMenu("saved")}
                  aria-label={`Saved items, ${saved.items.length} saved`}
                  aria-haspopup="dialog"
                  aria-controls="saved-menu"
                  aria-expanded={openMenu === "saved"}
                  className={`relative flex h-11 w-11 items-center justify-center rounded-lg transition-colors ${
                    openMenu === "saved"
                      ? "bg-white/10 text-white"
                      : "text-slate-400 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  <Icon name="bookmark" className="h-[18px] w-[18px]" />
                  {saved.items.length > 0 && (
                    <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-nca-red px-1 text-[9px] font-bold leading-none text-white ring-2 ring-nca-canvas">
                      {saved.items.length > 9 ? "9+" : saved.items.length}
                    </span>
                  )}
                </button>
                {savedMenu}
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleMenu("messages")}
                  aria-label={`Messages, ${UNREAD_MESSAGE_COUNT} unread`}
                  aria-haspopup="dialog"
                  aria-controls="messages-menu"
                  aria-expanded={openMenu === "messages"}
                  className={`relative flex h-11 w-11 items-center justify-center rounded-lg transition-colors ${
                    openMenu === "messages"
                      ? "bg-white/10 text-white"
                      : "text-slate-400 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  <Icon name="chat" className="h-[18px] w-[18px]" />
                  {UNREAD_MESSAGE_COUNT > 0 && (
                    <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-nca-red px-1 text-[9px] font-bold leading-none text-white ring-2 ring-nca-canvas">
                      {UNREAD_MESSAGE_COUNT}
                    </span>
                  )}
                </button>
                {messagesMenu}
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleMenu("notifications")}
                  aria-label={`Notifications, ${unreadNotificationCount} unread`}
                  aria-haspopup="dialog"
                  aria-controls="notifications-menu"
                  aria-expanded={openMenu === "notifications"}
                  className={`relative flex h-11 w-11 items-center justify-center rounded-lg transition-colors ${
                    openMenu === "notifications"
                      ? "bg-white/10 text-white"
                      : "text-slate-400 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  <Icon name="bell" className="h-[18px] w-[18px]" />
                  {unreadNotificationCount > 0 && (
                    <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-nca-red ring-2 ring-nca-canvas" />
                  )}
                </button>
                {notificationsMenu}
              </div>

              <div className="relative ml-0.5">
                <button
                  type="button"
                  onClick={() => toggleMenu("profile")}
                  aria-label="Open account menu"
                  aria-haspopup="dialog"
                  aria-controls="profile-menu"
                  aria-expanded={openMenu === "profile"}
                  className={`flex h-9 items-center gap-1.5 rounded-full p-0.5 transition-all ${
                    openMenu === "profile"
                      ? "bg-white/10 ring-2 ring-white/20"
                      : "hover:ring-1 hover:ring-white/20"
                  }`}
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-700 text-[11px] font-bold text-slate-100 ring-1 ring-white/15">
                    A
                  </span>
                  <Icon
                    name="chevronDown"
                    className={`hidden h-3 w-3 pr-1 text-slate-400 transition-transform xl:block ${
                      openMenu === "profile" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {profileMenu}
              </div>
            </div>

            <Link
              href="/seller"
              className="flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-nca-red px-3 py-2 text-[12.5px] font-bold text-white shadow-[0_2px_14px_rgba(217,35,35,0.28)] transition-colors hover:bg-nca-red-dark active:scale-[0.98] sm:px-4 sm:py-2.5 sm:text-[13px]"
            >
              <Icon name="plus" className="h-4 w-4" strokeWidth={2.4} />
              <span className="hidden sm:inline">Sell / Post Ad</span>
              <span className="sm:hidden">Sell</span>
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-menu"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-200 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
            >
              <Icon name="menu" className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[70] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-menu-title"
        >
          <div
            aria-hidden="true"
            onClick={closeAll}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <aside
            ref={drawerRef}
            className="absolute right-0 top-0 flex h-full w-[92%] max-w-sm flex-col overflow-y-auto border-l border-white/10 bg-nca-canvas p-5 shadow-2xl animate-drawer-in"
          >
            <h2 id="mobile-menu-title" className="sr-only">
              Site menu
            </h2>

            <div className="flex items-center justify-between">
              <Link
                href="/"
                onClick={closeAll}
                className="flex items-center gap-2.5"
                aria-label="NCA Campus Market home"
              >
                <span className="relative flex h-10 w-10 items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.3),transparent_68%)] blur-[2px]"
                  />
                  <NcaLogo
                    alt=""
                    className="relative h-full w-full object-contain drop-shadow-[0_2px_8px_rgba(37,99,235,0.4)]"
                    width={40}
                    height={40}
                  />
                </span>
                <span className="text-sm font-extrabold tracking-tight text-white">
                  NCA Campus <span className="text-nca-red">Market</span>
                </span>
              </Link>
              <button
                type="button"
                data-drawer-close
                onClick={closeAll}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Icon name="close" className="h-4 w-4" />
              </button>
            </div>

            <form
              action="/browse"
              method="get"
              role="search"
              className="mt-5 flex items-center gap-2 rounded-xl border border-white/10 bg-[#0A1526] p-1.5 focus-within:border-sky-300/50 focus-within:ring-2 focus-within:ring-sky-300/20"
            >
              <Icon name="search" className="ml-1 h-4 w-4 shrink-0 text-slate-400" />
              <input
                type="search"
                name="q"
                placeholder="Search textbooks, laptops..."
                aria-label="Search campus listings"
                autoComplete="off"
                className="h-9 min-w-0 flex-1 bg-transparent text-[13px] text-white placeholder:text-slate-500 focus:outline-none"
              />
              {!isAllCampuses && <input type="hidden" name="campus" value={campus} />}
              <button
                type="submit"
                className="rounded-lg bg-nca-red px-3 py-2 text-[11px] font-bold text-white hover:bg-nca-red-dark"
              >
                Search
              </button>
            </form>

            <div className="mt-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                Your campus
              </p>
              <div className="no-scrollbar mt-2 grid max-h-44 grid-cols-2 gap-1.5 overflow-y-auto">
                {CAMPUSES.map((item) => {
                  const selected = item.name === campus;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => selectCampus(item.name)}
                      aria-pressed={selected}
                      className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-left text-[11px] font-semibold transition-colors ${
                        selected
                          ? "border-nca-red/50 bg-nca-red/15 text-white"
                          : "border-white/5 bg-white/[0.03] text-slate-300 hover:bg-white/[0.06]"
                      }`}
                    >
                      <Icon
                        name={item.name === ALL_CAMPUSES ? "grid" : "pin"}
                        className={`h-3.5 w-3.5 shrink-0 ${
                          selected ? "text-nca-red" : "text-slate-400"
                        }`}
                      />
                      <span className="truncate">
                        {item.name === ALL_CAMPUSES ? "All Campuses" : item.short}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <nav className="mt-5 border-t border-white/[0.08] pt-4" aria-label="Mobile navigation">
              <Link
                href={browseHref}
                onClick={closeAll}
                className="flex items-center justify-between rounded-xl px-2 py-2.5 text-sm font-semibold text-slate-200 hover:bg-white/[0.05] hover:text-white"
              >
                Browse listings
                <Icon name="chevronRight" className="h-4 w-4 text-slate-500" />
              </Link>
              <Link
                href="/requests"
                onClick={closeAll}
                className="flex items-center justify-between rounded-xl px-2 py-2.5 text-sm font-semibold text-slate-200 hover:bg-white/[0.05] hover:text-white"
              >
                <span className="flex items-center gap-2">
                  Requests / ISO
                  <span className="rounded-full bg-emerald-400/10 px-1.5 py-0.5 text-[8.5px] font-black uppercase tracking-[0.12em] text-emerald-300 ring-1 ring-emerald-400/20">
                    New
                  </span>
                </span>
                <Icon name="chevronRight" className="h-4 w-4 text-slate-500" />
              </Link>
              <Link
                href="/categories"
                onClick={closeAll}
                className="flex items-center justify-between rounded-xl px-2 py-2.5 text-sm font-semibold text-slate-200 hover:bg-white/[0.05] hover:text-white"
              >
                All categories
                <Icon name="chevronRight" className="h-4 w-4 text-slate-500" />
              </Link>
            </nav>

            <div className="mt-4 border-t border-white/[0.08] pt-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                Categories
              </p>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {CATEGORIES.map((category) => (
                  <Link
                    key={category.name}
                    href={categoryHref(category.name)}
                    onClick={closeAll}
                    className="flex items-center gap-2 rounded-lg px-2 py-2 text-[11px] font-medium text-slate-400 transition-colors hover:bg-white/[0.05] hover:text-white"
                  >
                    <Icon name={category.icon} className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span className="truncate">{category.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-1.5 border-t border-white/[0.08] pt-4">
              <Link
                href="/saved"
                onClick={closeAll}
                className="flex items-center gap-2 rounded-lg px-2 py-2 text-[12px] font-medium text-slate-300 hover:bg-white/[0.05] hover:text-white"
              >
                <Icon name="bookmark" className="h-4 w-4 text-slate-400" />
                Saved
                {saved.items.length > 0 && (
                  <span className="ml-auto text-[11px] font-semibold text-slate-400">
                    {saved.items.length}
                  </span>
                )}
              </Link>
              <Link
                href="/messages"
                onClick={closeAll}
                className="flex items-center gap-2 rounded-lg px-2 py-2 text-[12px] font-medium text-slate-300 hover:bg-white/[0.05] hover:text-white"
              >
                <Icon name="chat" className="h-4 w-4 text-slate-400" />
                Messages
                <span className="ml-auto flex h-4 min-w-4 items-center justify-center rounded-full bg-nca-red px-1 text-[9px] font-bold text-white">
                  {UNREAD_MESSAGE_COUNT}
                </span>
              </Link>
              <Link
                href="/notifications"
                onClick={closeAll}
                className="flex items-center gap-2 rounded-lg px-2 py-2 text-[12px] font-medium text-slate-300 hover:bg-white/[0.05] hover:text-white"
              >
                <Icon name="bell" className="h-4 w-4 text-slate-400" />
                Notifications
                {unreadNotificationCount > 0 && (
                  <span className="ml-auto h-2 w-2 rounded-full bg-nca-red" />
                )}
              </Link>
              <Link href="/account" onClick={closeAll} className="flex items-center gap-2 rounded-lg px-2 py-2 text-[12px] font-medium text-slate-300 hover:bg-white/[0.05] hover:text-white"><Icon name="user" className="h-4 w-4 text-slate-400" /> {demoProfile.signedIn ? "Your account" : "Sign in / Create account"}</Link>
              {demoProfile.verifiedPreview && <Link href="/account" onClick={closeAll} className="col-span-2 inline-flex w-fit rounded-lg px-2 py-1"><PreviewVerifiedBadge /></Link>}
              <Link href="/verification" onClick={closeAll} className="flex items-center gap-2 rounded-lg px-2 py-2 text-[12px] font-medium text-slate-300 hover:bg-white/[0.05] hover:text-white"><Icon name="shield" className="h-4 w-4 text-slate-400" /> Student verification</Link>
              <Link href="/safety" onClick={closeAll} className="flex items-center gap-2 rounded-lg px-2 py-2 text-[12px] font-medium text-slate-300 hover:bg-white/[0.05] hover:text-white"><Icon name="help" className="h-4 w-4 text-slate-400" /> Trust &amp; safety</Link>
              <Link
                href="/seller"
                onClick={closeAll}
                className="flex items-center gap-2 rounded-lg px-2 py-2 text-[12px] font-medium text-slate-300 hover:bg-white/[0.05] hover:text-white"
              >
                <Icon name="user" className="h-4 w-4 text-slate-400" />
                Seller dashboard
              </Link>
            </div>

            <Link
              href="/seller#demo-listing"
              onClick={closeAll}
              className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-nca-red px-4 py-3 text-sm font-bold text-white shadow-lg shadow-nca-red/20 transition-colors hover:bg-nca-red-dark active:scale-[0.98]"
            >
              <Icon name="plus" className="h-4 w-4" strokeWidth={2.4} />
              Post an advert
            </Link>

            <p className="mt-auto pt-6 text-center text-[10px] text-slate-500">
              NCA Campus Market · Buy · Sell · Connect
            </p>
          </aside>
        </div>
      )}
    </>
  );
}
