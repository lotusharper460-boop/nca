"use client";

import { useCallback, useEffect, useState } from "react";
import { NOTIFICATIONS } from "./inbox-data";

const STORAGE_KEY = "nca-read-notifications";
const CHANGE_EVENT = "nca-notifications-change";

function readStoredIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((value): value is string => typeof value === "string")
      : [];
  } catch {
    return [];
  }
}

function writeIds(ids: string[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // In-memory state still works when storage is unavailable.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/**
 * Local read-state for the preview notification feed. It keeps the header
 * badge and the notifications page consistent without a fake account API.
 */
export function useReadNotifications() {
  const [readIds, setReadIds] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => setReadIds(readStoredIds());
    sync();
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const isRead = useCallback(
    (id: string) => readIds.includes(id),
    [readIds],
  );

  const markRead = useCallback((id: string) => {
    const current = readStoredIds();
    if (current.includes(id)) return;
    writeIds([...current, id]);
    setReadIds([...current, id]);
  }, []);

  const markAllRead = useCallback(() => {
    const next = NOTIFICATIONS.map((notification) => notification.id);
    writeIds(next);
    setReadIds(next);
  }, []);

  const unreadCount = NOTIFICATIONS.filter(
    (notification) => notification.unread && !readIds.includes(notification.id),
  ).length;

  return { readIds, isRead, markRead, markAllRead, unreadCount };
}
