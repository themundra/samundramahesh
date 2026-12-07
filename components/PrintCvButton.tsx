"use client";

/** Triggers browser print / Save as PDF on /cv. */
export function PrintCvButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-11 items-center justify-center border border-line px-5 py-3 text-sm tracking-wide text-fg transition hover:border-fg active:scale-[0.99] print:hidden"
    >
      Print / Save PDF
    </button>
  );
}

