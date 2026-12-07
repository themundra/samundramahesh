import type { ComponentPropsWithoutRef } from "react";
import { HorizontalScrollRail } from "@/components/HorizontalScrollRail";

/**
 * MDX table wrapper — renders a persistent blue scroll bar on mobile
 * when the table overflows horizontally, without a "Scroll →" text label.
 */
export function MdxTable({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="my-6">
      <HorizontalScrollRail
        as="div"
        showLabel={false}
        hideIndicatorFrom="md"
        className="w-full overflow-x-auto"
      >
        <table
          {...props}
          className={`!my-0 !table w-full border-collapse !overflow-visible text-sm ${className}`}
        />
      </HorizontalScrollRail>
    </div>
  );
}

/**
 * MDX code-block wrapper — renders a persistent blue scroll bar on mobile
 * when code lines overflow horizontally, without a "Scroll →" text label.
 */
export function MdxPre({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"pre">) {
  return (
    <div className="my-4">
      <HorizontalScrollRail
        as="div"
        showLabel={false}
        hideIndicatorFrom="md"
        className="w-full overflow-x-auto rounded-sm border border-line bg-bg-elevated"
      >
        <pre
          {...props}
          className={`!m-0 !border-0 !bg-transparent !overflow-visible p-4 text-sm ${className}`}
        />
      </HorizontalScrollRail>
    </div>
  );
}

