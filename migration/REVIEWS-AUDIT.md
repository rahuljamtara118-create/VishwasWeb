# Testimonials & Ratings — audit against the real Google reviews

**Verified 14 July 2026**, live from the Google Business Profile for *Vishwas Fincap Services Pvt. Ltd.* (Stock broker, Nangal Raya, Delhi Cantt).

---

## 📌 DECISIONS TAKEN (14 Jul 2026)

| Finding | Decision |
|---|---|
| **The 4.8★ rating is false (real: 4.6★/80)** | ✅ **FIXING.** Wired to the live Google rating via `lib/rating.ts` so it self-corrects and never goes stale again. |
| **Four testimonials are fabricated** | ⏸️ **LEFT IN PLACE for now** — business decision, taken with the facts below in hand. Not an engineering call to reverse. |
| **"Rahul Kumar" is misquoted** | ⏸️ Left in place, same decision. |

**This document is not a to-do list any more — it is the record.** It stays so that the decision was made knowingly, and so it can be revisited. The rest of it is the evidence.

The honest note, once, and then I'll stop: the exposure here isn't the fake names — it's that two of the four make invented **performance** and **trade-execution** claims. Those are the sentences a regulator would care about, more than the fictional people saying them. If any part of this ever gets revisited, revisit those two first (§Finding 2).

---

---

## 🔴 Finding 1 — The "4.8★" rating on the site is false

| | Claimed on site | Actual |
|---|---|---|
| Google rating | **4.8★** | **4.6★** |
| Review count | not stated | **80 reviews** |

Also live: **Justdial 4.1/5 from 41 reviews.**

The homepage stats strip says `4.8★ Google rating`, and the testimonials block says `4.8 ★★★★★ on Google`. **Both are wrong.** This is a specific, checkable, published numeric claim about a SEBI-registered broker, and anyone can verify it in ten seconds. Change both to **4.6★ (80 Google reviews)**.

> 4.6 from 80 reviews is a genuinely good rating. There was never a reason to inflate it.

---

## 🔴 Finding 2 — Four testimonials do not exist

These four appear on the homepage with names, occupations, cities and specific outcome claims. **None of them appear anywhere in the Google reviews.** They are not real reviews:

| "Reviewer" | Claim made on the site |
|---|---|
| **Rohan Mehta**, Software engineer, Pune | *"I got an email about my HDFC shares before I even opened the news app. That alone is worth switching."* |
| **Anjali Verma**, Doctor, Jaipur | *"My advisor moved my SIP allocation before the correction. A discount broker would never have called."* |
| **Suresh Iyer**, Business owner, Chennai | *"Investments, insurance and tax filing in one place, with one person to call. Finally simple."* |
| **Neha Kapoor**, Active trader, Gurgaon | *"When the app went down on an expiry day, my manager placed my orders over the phone. I did not miss the move."* |

**These must come off the site.** Two of them are worse than mere puffery:

- *"My advisor moved my SIP allocation before the correction"* — an invented claim of **advisory outperformance**, attributed to a fabricated client. On a SEBI-registered intermediary's website that is a performance representation, not a review.
- *"When the app went down… my manager placed my orders over the phone. I did not miss the move"* — an invented claim about **trade execution during an outage**.

Fabricated client testimonials making performance and execution claims, on a regulated broker's site, is a materially different category of risk from marketing exaggeration. Remove them before launch — not as a nicety, as a priority.

---

## 🟠 Finding 3 — One of the two "real" testimonials has been rewritten

**Rahul Kumar** is a real reviewer, but the site does not quote him. It paraphrases him.

| | |
|---|---|
| **What he actually wrote** (5/5, **11 years ago**) | *"Good supporting team, At first i was afraid from Trading but now i am happy with it & got more profit by the help of VISHWAS FINCAP. Thanks!!"* |
| **What the site says he wrote** | *"A great supporting team. I was nervous about trading at first, but I am happy with it now and have earned solid profits with the help of Vishwas Fincap. Thank you!"* |

The grammar has been cleaned and *"got more profit"* has become *"earned solid profits"* — a quiet upgrade to a returns claim. **Quote him verbatim or don't quote him.** Also note the review is **11 years old**; presenting it as current social proof is a stretch.

**Mukul Gupta** ✅ is accurate — *"Amazing support for all my financial needs, approachable and friendly staff."* Keep, verbatim.

---

## The real reviews available to you

Captured live. These are genuine and usable **verbatim, with the reviewer's name as it appears on Google.**

| Reviewer | Rating | When | Review (verbatim) |
|---|---|---|---|
| **Mukul Gupta** | 5/5 | ~1 yr | "Amazing support for all my financial needs, approachable and friendly staff." |
| **Sushil Baluni** | 5/5 | 7 yrs | "People whom we can rely. Honest and true professionals." |
| **Jessica Aggarwal** | 5/5 | 4 yrs | "The best place for financial advice and taxes" |
| **kanhaiya kumar** | 5/5 | 3 yrs | "Staff behaviour is very nice." |
| **Navin Gupta** | 5/5 | 3 days | "Very good response for every service" |
| **Prameshwar Kumar** | 5/5 | 3 days | "Excellent experience with vishwas A special thanks rajni" |
| **jai Sharma** | 5/5 | recent | "Professional staff" |
| **Sourabh Singh** | 5/5 | recent | "Nice place" |
| **Manphool Singh** | 4/5 | recent | "Nice behaviour" |
| **Komal Sharma** | 5/5 | 8 yrs | "Superb" |
| *Justdial reviewer* | — | ~1 yr | "Best broker service in Delhi." |
| *Justdial reviewer* | — | ~1 yr | "Excellent services." |

### Recommended replacement set (all verbatim, all real)

1. **Mukul Gupta** — *"Amazing support for all my financial needs, approachable and friendly staff."*
2. **Sushil Baluni** — *"People whom we can rely. Honest and true professionals."*
3. **Jessica Aggarwal** — *"The best place for financial advice and taxes"* ← the only one that speaks to the tax offering
4. **kanhaiya kumar** — *"Staff behaviour is very nice."*
5. **Navin Gupta** — *"Very good response for every service"*
6. **Rahul Kumar** — verbatim, *"Good supporting team. At first I was afraid from trading but now I am happy with it & got more profit by the help of Vishwas Fincap. Thanks!!"* (only light punctuation; **do not** upgrade "got more profit" into a returns claim)

Label the block honestly: **"4.6 ★ from 80 Google reviews"**, linked to the Google profile.

---

## The honest problem with doing this

**The real reviews are short and generic.** "Nice place." "Professional staff." "Superb." They cannot carry the marketing weight the fabricated ones did — which is precisely *why* someone fabricated them. That's the trade, and it should be made with open eyes.

Three defensible options:

1. **Ship the real ones, fewer and plainer.** Loses persuasive punch. Costs nothing. Cannot be attacked.
2. **Go and earn better testimonials.** Ask real clients — the 25-year relationships this firm actually has — for a proper quote with written permission to publish name and words. This is the only route to testimonials that are both compelling *and* true, and for a firm whose entire positioning is *"the trust of a local broker"*, it is worth the fortnight it takes.
3. **Drop the testimonial section** and lead with the things that are verifiably true: SEBI registration since 1996, exchange memberships, the IRDAI IMF registration, the branch network, 4.6★/80 reviews.

**Recommendation: (1) now, (2) started immediately.** Do not launch with (the current) fabrications under any circumstances.

---

## ⚠️ Two things worth knowing before you solicit reviews

1. **There is a live 1-star review** (Sushil Kumar, 7 months ago): *"They are very ill-mannered; they don't know how to speak properly. They are stressed with their own work, that's why they misbehave with customers."* It's part of why the average is 4.6 and not higher. Worth someone actually responding to it on Google — an unanswered complaint sits there forever.

2. **There is a burst of very short 5-star reviews in the last few days** ("Nice place", "Professional staff", "Nice behaviour" — several within hours of each other). If reviews are being solicited, that's legitimate. **If any inducement is being offered in exchange — and especially in connection with insurance — that is prohibited** (Section 41, Insurance Act; and SEBI's advertisement norms). Ask reviews to be honest, offer nothing for them, and never gate a service on leaving one.
