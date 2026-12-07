"use client";

import { useState } from "react";

/** One-click clipboard copy button with transient confirmation. */
export function CopyButton({
  value,
  label = "Copy",
  className = "",
}: {
  value: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. non-secure context); ignore silently.
    }
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={`Copy ${value}`}
      className={`font-mono-meta inline-flex min-h-8 items-center border border-line px-2.5 py-1 text-[0.7rem] uppercase tracking-[0.12em] text-muted transition hover:border-fg hover:text-fg active:opacity-75 ${className}`}
    >
      {copied ? "Copied ✓" : label}
    </button>
  );
}

