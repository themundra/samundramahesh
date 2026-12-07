"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type ScrollMetrics = {
  canScroll: boolean;
  thumbWidthPct: number;
  thumbLeftPct: number;
};

const INITIAL_METRICS: ScrollMetrics = {
  canScroll: false,
  thumbWidthPct: 100,
  thumbLeftPct: 0,
};

function measure(el: HTMLElement): ScrollMetrics {
  const { scrollWidth, clientWidth, scrollLeft } = el;
  if (scrollWidth <= clientWidth + 2) {
    return INITIAL_METRICS;
  }
  const thumbWidthPct = Math.max(12, (clientWidth / scrollWidth) * 100);
  const maxScroll = scrollWidth - clientWidth;
  const maxLeftPct = 100 - thumbWidthPct;
  const thumbLeftPct =
    maxScroll > 0 ? Math.min(maxLeftPct, (scrollLeft / maxScroll) * maxLeftPct) : 0;
  return {
    canScroll: true,
    thumbWidthPct,
    thumbLeftPct,
  };
}

/**
 * Horizontal list container that renders a proportional scroll bar + cue
 * on mobile whenever items overflow horizontally.
 */
export function HorizontalScrollRail({
  children,
  className,
  as = "ul",
  enabled = true,
  showLabel = true,
  hideIndicatorFrom = "md",
}: {
  children: ReactNode;
  className: string;
  as?: "ul" | "div";
  enabled?: boolean;
  showLabel?: boolean;
  hideIndicatorFrom?: "sm" | "md";
}) {
  const containerRef = useRef<HTMLElement>(null);
  const [metrics, setMetrics] = useState<ScrollMetrics>(INITIAL_METRICS);

  useEffect(() => {
    if (!enabled) return;
    const el = containerRef.current;
    if (!el) return;

    const update = () => setMetrics(measure(el));
    const raf = window.requestAnimationFrame(update);
    const ro = new ResizeObserver(update);
    ro.observe(el);

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [enabled]);

  function onScroll() {
    if (!enabled || !containerRef.current) return;
    setMetrics(measure(containerRef.current));
  }

  const hideClass = hideIndicatorFrom === "sm" ? "sm:hidden" : "md:hidden";
  const computedClass = `${className}${enabled ? " [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" : ""}`;

  return (
    <>
      {as === "div" ? (
        <div
          ref={containerRef as React.RefObject<HTMLDivElement>}
          onScroll={enabled ? onScroll : undefined}
          className={computedClass}
        >
          {children}
        </div>
      ) : (
        <ul
          ref={containerRef as React.RefObject<HTMLUListElement>}
          onScroll={enabled ? onScroll : undefined}
          className={computedClass}
        >
          {children}
        </ul>
      )}
      {enabled && metrics.canScroll ? (
        <div
          aria-hidden="true"
          className={`mt-2 flex items-center gap-3 ${hideClass}`}
        >
          <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-line">
            <div
              className="absolute inset-y-0 rounded-full bg-accent transition-[left] duration-75"
              style={{
                width: `${metrics.thumbWidthPct}%`,
                left: `${metrics.thumbLeftPct}%`,
              }}
            />
          </div>
          {showLabel ? (
            <span className="font-mono-meta shrink-0 text-[0.62rem] uppercase tracking-[0.14em] text-muted">
              Scroll →
            </span>
          ) : null}
        </div>
      ) : null}
    </>
  );
}

