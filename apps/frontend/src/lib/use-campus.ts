"use client";

import { useSyncExternalStore } from "react";
import { ALL_CAMPUSES } from "./campuses";

const STORAGE_KEY = "nca-selected-campus";
const CHANGE_EVENT = "nca-campus-change";

let memoryCampus: string | null = null;

function readCampus() {
  if (memoryCampus !== null) return memoryCampus;

  try {
    memoryCampus =
      window.localStorage.getItem(STORAGE_KEY) || ALL_CAMPUSES;
  } catch {
    memoryCampus = ALL_CAMPUSES;
  }

  return memoryCampus;
}

function subscribe(onChange: () => void) {
  const onStorage = () => {
    // Let the next snapshot read the value written by the other tab.
    memoryCampus = null;
    onChange();
  };

  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);

  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  return readCampus();
}

function getServerSnapshot() {
  return ALL_CAMPUSES;
}

/**
 * Keeps the selected campus in one shared store so every client component
 * switches campus in the same render, and remembers it for the next visit.
 */
export function useCampus() {
  const campus = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setCampus = (nextCampus: string) => {
    memoryCampus = nextCampus;
    try {
      window.localStorage.setItem(STORAGE_KEY, nextCampus);
    } catch {
      // Storage can be unavailable in private mode - the in-memory state still works.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  return { campus, setCampus };
}
