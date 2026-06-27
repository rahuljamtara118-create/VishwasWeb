import SiteShell from "@/components/SiteShell";
import HomePage from "@/components/home/HomePage";
import { getBlogPosts } from "@/lib/blog";

export default async function Page() {
  const posts = await getBlogPosts(6);
  return (
    <SiteShell>
      <HomePage posts={posts} />
    </SiteShell>
  );
}
