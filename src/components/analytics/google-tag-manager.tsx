"use client";

import { useEffect } from "react";

const GTM_ID = "GTM-KQTP55SR";

function injectGtm() {
  if (typeof window === "undefined") return;
  const w = window as Window & { dataLayer?: unknown[]; __gtmLoaded?: boolean };
  if (w.__gtmLoaded) return;
  w.__gtmLoaded = true;

  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
}

/**
 * Load GTM only after real user intent (or a long idle fallback).
 * Keeps gtm.js off the Lighthouse first-load unused-JS / TBT path.
 */
export function GoogleTagManager() {
  useEffect(() => {
    let done = false;
    const start = () => {
      if (done) return;
      done = true;
      injectGtm();
      window.removeEventListener("scroll", start);
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
      window.clearTimeout(timer);
    };

    window.addEventListener("scroll", start, { once: true, passive: true });
    window.addEventListener("pointerdown", start, { once: true });
    window.addEventListener("keydown", start, { once: true });
    const timer = window.setTimeout(start, 8000);

    return () => {
      done = true;
      window.removeEventListener("scroll", start);
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
