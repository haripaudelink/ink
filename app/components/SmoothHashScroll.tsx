"use client";

import { useEffect } from "react";

export default function SmoothHashScroll() {
  useEffect(() => {
    function scrollToHash() {
      try {
        const { hash } = window.location;
        if (!hash) return;
        const id = hash.startsWith("#") ? hash : `#${hash}`;
        const el = document.querySelector(id);
        if (el && typeof el.scrollIntoView === "function") {
          // give browser a tick to ensure layout is ready
          setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
        }
      } catch (e) {
        // ignore
      }
    }

    // scroll on initial load if there is a hash
    scrollToHash();

    // listen for subsequent hash changes
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, []);

  return null;
}
