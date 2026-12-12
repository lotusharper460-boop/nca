"use client";
import { useCallback, useEffect, useState } from "react";
import { seed, type Item } from "./admin-data";
export type AuditEntry = { id: string; time: string; item: string; section: string; action: string; note: string };
type State = { items: Item[]; audit: AuditEntry[] };
const KEY = "nca-admin-preview-v1";
const EVENT = "nca-admin-preview-change";
const initial = (): State => ({ items: seed, audit: [] });
function read(): State {
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) || "null");
    if (saved && Array.isArray(saved.items) && Array.isArray(saved.audit)) {
      // Definitions and actions remain code-owned; only preview statuses and audit entries are restored.
      return { items: seed.map(item => ({ ...item, status: typeof saved.items.find((x: Item) => x.id === item.id)?.status === "string" ? saved.items.find((x: Item) => x.id === item.id).status : item.status })), audit: saved.audit.filter((x: AuditEntry) => x && typeof x.id === "string" && typeof x.note === "string").slice(0, 100) };
    }
  } catch { /* Start from example data if storage cannot be read. */ }
  return initial();
}
export function useAdminPreview() {
  const [state, setState] = useState<State>(initial);
  const [ready, setReady] = useState(false);
  useEffect(() => { const sync = () => { setState(read()); setReady(true); }; sync(); window.addEventListener(EVENT, sync); return () => window.removeEventListener(EVENT, sync); }, []);
  const store = useCallback((next: State) => { try { sessionStorage.setItem(KEY, JSON.stringify(next)); setState(next); window.dispatchEvent(new Event(EVENT)); return true; } catch { return false; } }, []);
  const act = useCallback((item: Item, action: { label: string; status: string }, note: string) => {
    const current = read();
    const entry: AuditEntry = { id: `${Date.now()}-${Math.random()}`, time: new Date().toISOString(), item: item.title, section: item.section, action: action.label, note };
    return store({ items: current.items.map(x => x.id === item.id ? { ...x, status: action.status } : x), audit: [entry, ...current.audit].slice(0, 100) });
  }, [store]);
  const reset = useCallback(() => store(initial()), [store]);
  return { ...state, ready, act, reset };
}
