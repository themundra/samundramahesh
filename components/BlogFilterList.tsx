"use client";

import { useMemo, useState } from "react";
import { BlogRow } from "@/components/BlogRow";
import { TagFilterPills } from "@/components/TagFilterPills";
import type { BlogPost } from "@/lib/blog";

/** Client-side tag filter and keyword search for /blog. */
export function BlogFilterList({ posts }: { posts: BlogPost[] }) {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const tags = useMemo(() => {
    const set = new Set<string>();
    for (const post of posts) {
      for (const tag of post.tags) set.add(tag);
    }
    return Array.from(set);
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (activeTag && !post.tags.includes(activeTag)) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, activeTag, query]);

  return (
    <div className="container-site">
      <div className="flex flex-col gap-4 pb-6 md:flex-row md:items-center md:justify-between">
        <TagFilterPills
          tags={tags}
          activeTag={activeTag}
          onSelect={setActiveTag}
        />
        <label className="block w-full md:w-64">
          <span className="sr-only">Search articles</span>
          <input
            type="search"
            enterKeyHint="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes…"
            className="min-h-10 w-full border border-line bg-bg-elevated px-3 py-2 text-base text-fg placeholder:text-muted focus:border-fg focus:outline-none md:text-sm"
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="border-y border-line py-10 text-sm text-muted">
          No notes match that filter.{" "}
          <button
            type="button"
            onClick={() => {
              setActiveTag(null);
              setQuery("");
            }}
            className="text-fg underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="border-b border-line">
          {filtered.map((post) => (
            <BlogRow key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}

