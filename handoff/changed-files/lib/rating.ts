import "server-only";

/**
 * Live Google rating for Vishwas Fincap Services Pvt. Ltd.
 *
 * WHY THIS EXISTS
 *   The site published "4.8★" as a hardcoded string. The real Google rating is 4.6★
 *   from 80 reviews. A published, checkable numeric claim on a SEBI-registered broker's
 *   website that anyone can disprove in ten seconds is not a risk worth carrying —
 *   especially when 4.6 from 80 reviews is a perfectly good number.
 *
 *   Hardcoding a rating means it is wrong the moment it changes. So we don't hardcode it.
 *   We read it from Google, cache it for a day, and let it move on its own.
 *
 * THE SEED RULE (learned the hard way on this project)
 *   The fallback below must be the LAST KNOWN TRUE value — never an aspirational one.
 *   The market ticker on this site once shipped invented seed prices that rendered
 *   before the live feed arrived, which meant crawlers indexed fabricated numbers.
 *   Do not repeat that pattern here. If the API fails, we show the last verified truth
 *   (4.6 / 80, verified 14 Jul 2026), not a number we'd like to be true.
 *
 * SETUP (one-time)
 *   1. Google Cloud Console → new project → enable **Places API (New)**.
 *   2. Create an API key. RESTRICT IT: "IP addresses" (server-side only) or at minimum
 *      restrict to the Places API. An unrestricted key in a public repo is a billing hole.
 *   3. Find the Place ID:
 *      https://developers.google.com/maps/documentation/places/web-service/place-id
 *      Search "Vishwas Fincap Services Pvt. Ltd., Nangal Raya, Delhi Cantt".
 *      It looks like `ChIJ...`.
 *   4. Vercel env (Production + Preview):
 *        GOOGLE_PLACES_API_KEY   (sensitive)
 *        GOOGLE_PLACE_ID
 *
 * COST
 *   Cached 24h → ~30 calls/month. Comfortably inside Google's free tier.
 */

export interface Rating {
  /** e.g. 4.6 */
  value: number;
  /** e.g. 80 */
  count: number;
  /** true if this came from Google just now; false if we fell back to the seed */
  live: boolean;
}

/**
 * Last verified truth — Google Business Profile, 18 July 2026 (knowledge
 * panel: 4.7★, 96 Google reviews).
 * If you update this, VERIFY IT FIRST. Do not round up. Do not "improve" it.
 */
export const RATING_SEED: Rating = { value: 4.7, count: 96, live: false };

export const GOOGLE_REVIEWS_URL = "https://share.google/RsAgiINEmdAkU61Kf";

export async function getRating(): Promise<Rating> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!key || !placeId) return RATING_SEED;

  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${placeId}`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "rating,userRatingCount",
      },
      // Revalidate daily. A rating does not need to be fresher than that, and it keeps
      // us far inside the free tier.
      next: { revalidate: 86_400 },
      signal: AbortSignal.timeout(6000),
    });

    if (!res.ok) {
      console.error(`[rating] Places API ${res.status} — falling back to seed`);
      return RATING_SEED;
    }

    const body = (await res.json()) as { rating?: number; userRatingCount?: number };

    if (typeof body.rating !== "number" || typeof body.userRatingCount !== "number") {
      console.error("[rating] Places API returned no rating — falling back to seed");
      return RATING_SEED;
    }

    return {
      // One decimal, matching how Google itself displays it.
      value: Math.round(body.rating * 10) / 10,
      count: body.userRatingCount,
      live: true,
    };
  } catch (err) {
    console.error("[rating] fetch failed — falling back to seed", err);
    return RATING_SEED;
  }
}
