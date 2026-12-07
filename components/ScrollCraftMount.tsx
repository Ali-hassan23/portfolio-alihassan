"use client";

import Script from "next/script";

type ScrollCraftGlobal = { ScrollCraft?: { mount: (root: HTMLElement) => void } };

// Loads the (untouched) scroll-craft engine and mounts it against the page's
// data-sc-* markup once it's ready. The engine itself is never edited here.
//
// mount() is not idempotent: every call adds another set of scroll listeners
// and another rAF loop, all writing to the same elements. next/script fires
// both onReady and onLoad on first load, so mount exactly once.
let mounted = false;

function mountOnce() {
  if (mounted) return;
  const sc = (window as unknown as ScrollCraftGlobal).ScrollCraft;
  if (!sc) return;
  mounted = true;
  sc.mount(document.body);
}

export function ScrollCraftMount() {
  return <Script src="/scrollcraft/scrollcraft.js" strategy="afterInteractive" onReady={mountOnce} onLoad={mountOnce} />;
}
