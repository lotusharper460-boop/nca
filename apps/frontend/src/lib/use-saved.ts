"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "nca-saved-items";
const CHANGE_EVENT = "nca-saved-change";

export interface SavedProduct {
  id: string;
  slug?: string;
  title: string;
  price: number;
  campus: string;
  category: string;
  image?: string;
  isFeatured?: boolean;
  isSponsored?: boolean;
  condition?: string;
  isDemo?: boolean;
}

function isSavedProduct(value: unknown): value is SavedProduct {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.title === "string" &&
    typeof item.price === "number" &&
    typeof item.campus === "string" &&
    typeof item.category === "string"
  );
}

function readSaved(): SavedProduct[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isSavedProduct) : [];
  } catch {
    return [];
  }
}

function writeSaved(items: SavedProduct[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage may be unavailable (private mode). The in-memory state still works.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/**
 * A real, browser-local saved list. It keeps the header, cards, details and
 * saved page in sync without pretending there is a logged-in account API.
 */
export function useSaved() {
  const [items, setItems] = useState<SavedProduct[]>([]);

  useEffect(() => {
    const sync = () => setItems(readSaved());
    sync();
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggle = useCallback((product: SavedProduct) => {
    const current = readSaved();
    const exists = current.some((item) => item.id === product.id);
    const next = exists
      ? current.filter((item) => item.id !== product.id)
      : [product, ...current];
    writeSaved(next);
    setItems(next);
    return !exists;
  }, []);

  const remove = useCallback((id: string) => {
    const next = readSaved().filter((item) => item.id !== id);
    writeSaved(next);
    setItems(next);
  }, []);

  const isSaved = useCallback(
    (id: string) => items.some((item) => item.id === id),
    [items],
  );

  return { items, toggle, remove, isSaved };
}
