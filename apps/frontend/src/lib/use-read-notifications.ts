"use client";

import { useCallback, useEffect, useState } from "react";
import { NOTIFICATIONS } from "./inbox-data";

const READ_KEY = "nca-read-notifications";
const DISMISSED_KEY = "nca-dismissed-notifications";
const CHANGE_EVENT = "nca-notifications-change";
let memoryRead: string[] = [];
let memoryDismissed: string[] = [];
let storageWritable = true;

function readIds(key: string, fallback: string[]): string[] {
  if (!storageWritable) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return fallback;
  }
}

function snapshot() {
  memoryRead = readIds(READ_KEY, memoryRead);
  memoryDismissed = readIds(DISMISSED_KEY, memoryDismissed);
  return { read: memoryRead, dismissed: memoryDismissed };
}

function writeIds(key: string, value: string[]) {
  if (key === READ_KEY) memoryRead = value;
  else memoryDismissed = value;
  try { window.localStorage.setItem(key, JSON.stringify(value)); } catch { storageWritable = false; /* Keep the in-memory state. */ }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Preview read and dismissal state; shared locally between the page and header. */
export function useReadNotifications() {
  const [state, setState] = useState<{ read: string[]; dismissed: string[] }>({ read: [], dismissed: [] });
  useEffect(() => {
    const sync = () => setState(snapshot());
    sync();
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener(CHANGE_EVENT, sync); window.removeEventListener("storage", sync); };
  }, []);

  const isRead = useCallback((id: string) => state.read.includes(id), [state.read]);
  const markRead = useCallback((id: string) => {
    const current = snapshot().read;
    if (!current.includes(id)) writeIds(READ_KEY, [...current, id]);
  }, []);
  const markAllRead = useCallback(() => {
    const current = snapshot();
    const next = new Set(current.read);
    NOTIFICATIONS.filter((item) => !current.dismissed.includes(item.id)).forEach((item) => next.add(item.id));
    writeIds(READ_KEY, [...next]);
  }, []);
  const dismiss = useCallback((id: string) => {
    const current = snapshot().dismissed;
    if (!current.includes(id)) writeIds(DISMISSED_KEY, [...current, id]);
  }, []);
  const restoreDismissed = useCallback(() => writeIds(DISMISSED_KEY, []), []);
  const visible = NOTIFICATIONS.filter((item) => !state.dismissed.includes(item.id));
  const unreadCount = visible.filter((item) => item.unread && !state.read.includes(item.id)).length;
  return { readIds: state.read, dismissedIds: state.dismissed, visible, isRead, markRead, markAllRead, dismiss, restoreDismissed, unreadCount };
}
