"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Post } from "@/lib/api";
import { PostCard } from "./post-card";
import { Author } from "@/lib/api";

export function PostSearch({
  posts,
  authors,
}: {
  posts: Post[];
  authors: Record<number, Author>;
}) {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return posts;
    return posts.filter(
      (p) => p.title.toLowerCase().includes(needle) || p.body.toLowerCase().includes(needle),
    );
  }, [q, posts]);

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search posts by title or body…"
          className="h-11 pl-9"
          aria-label="Search posts"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border/60 p-10 text-center text-sm text-muted-foreground">
          No posts match “{q}”.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <PostCard key={post.id} post={post} author={authors[post.userId]} />
          ))}
        </div>
      )}

      <p className="text-center text-xs text-muted-foreground">
        Showing {filtered.length} of {posts.length} posts
      </p>
    </div>
  );
}
