"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Always open each route from the top (hero), not mid-page. */
export function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    // Hash links (e.g. /#capabilities) keep native jump; plain routes start at hero
    if (window.location.hash) return;

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}
