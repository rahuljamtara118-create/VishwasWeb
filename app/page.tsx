import SiteShell from "@/components/SiteShell";
import HomePage from "@/components/home/HomePage";
import { getSeedPosts } from "@/lib/blog";

export default function Page() {
  // Instant seed for first paint; live posts swap in client-side via /api/blog.
  return (
    <SiteShell>
      <HomePage posts={getSeedPosts(6)} />
    </SiteShell>
  );
}
