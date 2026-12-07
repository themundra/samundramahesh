"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-site py-16 md:py-20">
      <h1 className="font-display text-3xl text-fg md:text-4xl">
        Something went wrong
      </h1>
      <p className="mt-4 text-muted">
        An unexpected error occurred while rendering this page.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-11 items-center rounded-sm bg-fg px-5 text-sm text-bg transition hover:opacity-90"
        >
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-sm text-accent underline underline-offset-4"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}

