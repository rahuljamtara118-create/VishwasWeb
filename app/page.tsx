import SiteShell from "@/components/SiteShell";
import HomePage from "@/components/home/HomePage";
import { getSeedPosts } from "@/lib/blog";
import { getRating } from "@/lib/rating";
import { JsonLd, faqLd } from "@/lib/seo";
import { FAQS } from "@/lib/content";

// Re-render daily: the Google rating (lib/rating.ts) is cached 24h — this
// keeps the page and the rating on the same daily cadence.
export const revalidate = 86400;

export default async function Page() {
  // Live Google rating (cached 24h server-side; falls back to the last
  // VERIFIED value — never an aspirational number). Kills the hardcoded 4.8★.
  const rating = await getRating();
  // Instant seed for first paint; live posts swap in client-side via /api/blog.
  return (
    <>
      <JsonLd data={faqLd(FAQS)} />
      <SiteShell>
        <HomePage posts={getSeedPosts(6)} rating={rating} />
      </SiteShell>
    </>
  );
}
