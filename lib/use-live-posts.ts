"use client";
import { useEffect, useState } from "react";
import type { BlogPost } from "./blog-types";

/** Start with the SSR seed, then swap in the live feed from /api/blog when it arrives. */
export function useLivePosts(initial: BlogPost[], limit = 6): BlogPost[] {
  const [posts, setPosts] = useState<BlogPost[]>(initial);
  useEffect(() => {
    let alive = true;
    fetch(`/api/blog?limit=${limit}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (alive && d && Array.isArray(d.posts) && d.posts.length) setPosts(d.posts);
      })
      .catch(() => {});
    return () => { alive = false; };
  }, [limit]);
  return posts;
}
