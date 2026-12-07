"use client";

/** Shared tag filter pill bar for index pages (/blog, /portfolio). */
export function TagFilterPills({
  tags,
  activeTag,
  onSelect,
}: {
  tags: string[];
  activeTag: string | null;
  onSelect: (tag: string | null) => void;
}) {
  if (tags.length === 0) return null;

  const pillClass = (active: boolean) =>
    `font-mono-meta min-h-9 px-3 py-1.5 text-xs uppercase tracking-[0.12em] border transition ${
      active
        ? "border-fg bg-fg text-bg"
        : "border-line text-muted hover:border-fg hover:text-fg"
    }`;

  return (
    <div
      role="group"
      aria-label="Filter by topic"
      className="flex flex-wrap gap-2"
    >
      <button
        type="button"
        onClick={() => onSelect(null)}
        aria-pressed={activeTag === null}
        className={pillClass(activeTag === null)}
      >
        All
      </button>
      {tags.map((tag) => (
        <button
          key={tag}
          type="button"
          onClick={() => onSelect(activeTag === tag ? null : tag)}
          aria-pressed={activeTag === tag}
          className={pillClass(activeTag === tag)}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}

