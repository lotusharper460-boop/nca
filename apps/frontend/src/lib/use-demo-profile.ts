"use client";

import { useEffect, useState } from "react";

const PROFILE_EVENT = "nca-demo-profile-change";

export function notifyDemoProfileChanged() {
  window.dispatchEvent(new Event(PROFILE_EVENT));
}

export function useDemoProfile() {
  const [profile, setProfile] = useState({ signedIn: false, verifiedPreview: false });
  useEffect(() => {
    const sync = () => {
      try {
        const signedIn = sessionStorage.getItem("nca-demo-account") === "active";
        const verifiedPreview = signedIn && sessionStorage.getItem("nca-demo-verification-v2") === "4";
        setProfile({ signedIn, verifiedPreview });
      } catch {
        setProfile({ signedIn: false, verifiedPreview: false });
      }
    };
    sync();
    window.addEventListener(PROFILE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener(PROFILE_EVENT, sync); window.removeEventListener("storage", sync); };
  }, []);
  return profile;
}
