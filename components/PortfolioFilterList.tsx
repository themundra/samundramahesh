"use client";

import { useMemo, useState } from "react";
import { WorkRow } from "@/components/WorkRow";
import { TagFilterPills } from "@/components/TagFilterPills";
import type { PortfolioItem } from "@/lib/portfolio";

/** Client-side stack/tag filter for /portfolio. */
export function PortfolioFilterList({
  projects,
}: {
  projects: PortfolioItem[];
}) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const tags = useMemo(() => {
    const set = new Set<string>();
    for (const project of projects) {
      for (const tag of project.stack) set.add(tag);
    }
    return Array.from(set);
  }, [projects]);

  const filtered = useMemo(() => {
    if (!activeTag) return projects;
    return projects.filter((p) => p.stack.includes(activeTag));
  }, [projects, activeTag]);

  return (
    <div className="container-site">
      <div className="pb-6">
        <TagFilterPills
          tags={tags}
          activeTag={activeTag}
          onSelect={setActiveTag}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="border-y border-line py-10 text-sm text-muted">
          No projects match that stack filter.{" "}
          <button
            type="button"
            onClick={() => setActiveTag(null)}
            className="text-fg underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
          >
            Show all
          </button>
        </div>
      ) : (
        <div className="border-b border-line">
          {filtered.map((project) => (
            <WorkRow key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}

