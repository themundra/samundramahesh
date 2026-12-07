import type { ReactNode } from "react";

export function Prose({
  children,
  fullWidth = false,
  className = "",
}: {
  children: ReactNode;
  fullWidth?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`${fullWidth ? "max-w-none" : "prose-width"} space-y-4 text-base leading-relaxed text-fg/90 [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 [&_code]:rounded-sm [&_code]:bg-bg-elevated [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.875em] [&_code]:text-fg [&_h2]:font-display [&_h2]:pt-6 [&_h2]:text-2xl [&_h2]:tracking-tight [&_h2]:text-fg [&_h3]:pt-4 [&_h3]:text-lg [&_h3]:text-fg [&_img]:my-6 [&_img]:max-h-[28rem] [&_img]:w-auto [&_img]:max-w-full [&_img]:rounded-sm [&_img]:border [&_img]:border-line [&_li]:ml-5 [&_ol]:space-y-2 [&_ol>li]:list-decimal [&_p]:text-justify [&_p]:text-fg/85 [&_pre]:overflow-x-auto [&_pre]:rounded-sm [&_pre]:border [&_pre]:border-line [&_pre]:bg-bg-elevated [&_pre]:p-4 [&_pre]:text-sm [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-inherit [&_strong]:text-fg [&_table]:my-6 [&_table]:block [&_table]:w-full [&_table]:border-collapse [&_table]:overflow-x-auto [&_table]:text-sm [&_td]:border [&_td]:border-line [&_td]:px-3.5 [&_td]:py-2.5 [&_td]:align-top [&_td]:text-fg/80 [&_th]:border [&_th]:border-line [&_th]:bg-bg-elevated [&_th]:px-3.5 [&_th]:py-2.5 [&_th]:text-left [&_th]:font-medium [&_th]:text-fg [&_ul]:space-y-2 [&_ul>li]:list-disc [&>.not-prose]:max-w-none ${className}`}
    >
      {children}
    </div>
  );
}
