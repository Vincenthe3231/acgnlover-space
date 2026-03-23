"use client";

import { useEffect, useState } from "react";

/**
 * Returns false on the server and first client render, then true after mount.
 * Use to gate client-only UI (theme, localStorage, browser APIs) and avoid hydration mismatches.
 */
export function useHydration(): boolean {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Post-mount flag for client-only UI; intentional after SSR.
    queueMicrotask(() => setHydrated(true));
  }, []);

  return hydrated;
}
