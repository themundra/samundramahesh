"use client";

import { useState } from "react";

/** Shares via Web Share API when available, otherwise copies current URL. */
export function ShareLinkButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  async function onShare() {
    const url = window.location.href;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // User cancelled or share failed; fall back to clipboard.
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard unavailable.
    }
  }

  return (
    <button
      type="button"
      onClick={onShare}
      className="font-mono-meta inline-flex min-h-9 items-center border border-line px-3 py-1.5 text-xs uppercase tracking-[0.12em] text-muted transition hover:border-fg hover:text-fg active:opacity-75"
    >
      {copied ? "Link copied ✓" : "Share"}
    </button>
  );
}

