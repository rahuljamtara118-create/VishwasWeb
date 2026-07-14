# Mobile responsiveness — audit & fixes

**Audited 14 July 2026** against live production. Reproduced and diagnosed the clipping bug Vishwas photographed, then swept all 11 routes for the same pattern.

---

## The root cause (read this first — it explains every bug below)

This site's components use **inline styles ported 1:1 from the design for pixel fidelity**. There are **904 inline `style` attributes on the homepage alone**.

**Inline styles cannot respond to media queries.** A `@media (max-width: 768px)` rule in a stylesheet can never override `style="padding:34px 40px"` on the element. So every fixed pixel value baked into an inline style is, by construction, the same on a 1710px desktop and a 390px phone.

**The good news:** you don't need to rewrite the architecture. CSS `clamp()` and `min()` are *functions*, not media queries — **they work perfectly inside inline styles** and are fluid by nature. Every fix below is a one-line, in-place edit that keeps the design system exactly as it is.

---

## 🔴 BUG 1 — Text is clipped off-screen (the one in the screenshot)

**Two instances. Identical pattern. Both clip content that a user can never scroll to.**

### Instance A — homepage, "INVESTOR-FIRST" card

```
Parent: padding:34px 40px; display:flex; gap:28px; flex-wrap:wrap; overflow:hidden
Child:  flex:1; min-width:280px            ← the culprit
```

**The arithmetic at 390px:**

| | |
|---|---|
| Viewport | 390px |
| − container padding (`0 32px`) | −64px → **326px** |
| − card padding (`34px 40px`) | −80px → **246px available** |
| Child refuses to shrink below | **280px** |
| **Overflow** | **~34px** |

And because the parent has **`overflow:hidden`**, that 34px is **clipped, not scrollable**. The user simply never sees the end of the sentence — exactly as photographed: *"An outage should neve… lock you out of your ow… money"*.

### Instance B — `/fund-transfer`, "Pay instantly via UPI" card

```
Parent: padding:32px 36px; display:flex; gap:24px; flex-wrap:wrap; overflow:hidden
Child:  flex:1; min-width:260px            ← same bug
```

246px available, 260px minimum → clipped. **Same bug, different page. Nobody had noticed this one.**

### The fix

Change the child's `min-width` so it can shrink on narrow screens:

```diff
- flex:1; min-width:280px
+ flex:1; min-width:min(280px, 100%)
```

```diff
- flex:1; min-width:260px
+ flex:1; min-width:min(260px, 100%)
```

`min(280px, 100%)` keeps the 280px floor on desktop (where the card is wide) and lets it collapse to the container width on a phone. The `flex-wrap:wrap` then does its job and the icon stacks above the text, which is what the design intended.

**Also soften the card padding** so the text isn't squeezed into a sliver:

```diff
- padding:34px 40px
+ padding:clamp(22px, 6vw, 34px) clamp(18px, 6vw, 40px)
```
```diff
- padding:32px 36px
+ padding:clamp(20px, 6vw, 32px) clamp(18px, 6vw, 36px)
```

> **Why not just delete `overflow:hidden`?** It's load-bearing — it clips the decorative radial-gradient glow (`position:absolute; top:-50px; right:-30px; width:260px`) to the card's rounded corners. Remove it and the glow bleeds out and creates page-wide horizontal scroll. **Fix the `min-width`, keep the `overflow`.**

---

## 🟠 BUG 2 — The page gutter is a fixed 32px

Every page wraps content in:

```
max-width:1240px; margin:0 auto; padding:0 32px
```

64px of a 390px screen — **16% of the viewport** — is gutter. That's generous on desktop and wasteful on a phone, and it's what pushes the cards above over the edge.

```diff
- max-width:1240px; margin:0 auto; padding:0 32px
+ max-width:1240px; margin:0 auto; padding:0 clamp(16px, 4vw, 32px)
```

At 390px this yields ~16px gutters (358px of content instead of 326px) and stays at 32px from ~800px up. **This one change alone buys back 32px and would have prevented Bug 1 on its own.** Do both anyway.

---

## 🟠 BUG 3 — Hero headings are fixed at 46–53px

Inline `font-size:53px` (homepage hero) and `font-size:44–48px` on `/about`, `/broking`, `/insurance`, `/tax`, `/contact`, `/blog`, `/downloads`, `/fund-transfer`, `/privacy`, `/terms`.

53px on a 390px screen means roughly 6 characters per line. It wraps rather than overflows, so it isn't *broken* — but it's ugly and pushes real content below the fold.

```diff
- font-size:53px
+ font-size:clamp(32px, 8vw, 53px)
```
```diff
- font-size:46px          (repeat per page; values vary 44–48)
+ font-size:clamp(28px, 7vw, 46px)
```

---

## 🟠 BUG 4 — Two floating buttons compete for the same corner

| Button | Size | Position |
|---|---|---|
| WhatsApp | 56×56 | `bottom:24px; right:24px` |
| Accessibility toggle | 52×52 | `bottom:24px; left:24px` |

Both `position:fixed`, `z-index:80`. **Visible in Vishwas's screenshot: the accessibility button is sitting on top of the "PORTFOLIO PULSE" heading.**

Tap-target sizes are fine (both exceed the 44px WCAG minimum). The problem is **occlusion**: on a 390px screen these two eat both bottom corners permanently, and they will sit on top of form submit buttons and CTAs at the bottom of a section.

**Fix:** add bottom padding to the page on small screens so content can always clear them.

```css
/* globals.css */
@media (max-width: 640px) {
  main { padding-bottom: 96px; }
}
```

**Consider also:** shrinking both to 48px below 640px, and reviewing whether two persistent floating buttons is the right call on a phone at all. The accessibility toggle in particular is a niche control occupying prime real estate on every single screen.

---

## 🟠 BUG 5 — Stat counters animate through negative numbers

Caught mid-animation on the homepage hero:

> **`-0+ yrs`** · **`₹-2 Cr+`** · **`-176+`**

The count-up animation starts **below zero** and counts up through negative values before settling on `25+ yrs` / `₹110 Cr+` / `10,000+`.

On a fast desktop this flashes past. **On a mid-range Android phone it is plainly visible** — and "₹-2 Cr+ Assets invested" on a stockbroker's homepage is not the first impression you want.

**Fix:** clamp the animated value to zero, and start the animation from 0, not from a negative offset:

```ts
const display = Math.max(0, Math.round(animatedValue));
```

Also gate the animation on `prefers-reduced-motion` if it isn't already — a number rapidly counting up is exactly the kind of motion that rule exists for.

---

## What is NOT broken (checked, so nobody re-raises it)

- **`width:480px` (homepage) and `width:340px` (8 pages)** — these look alarming in a grep, but all are `position:absolute` decorative gradient glows inside `overflow:hidden` parents. **They do not affect layout.** Leave them.
- **Tap targets** — WhatsApp 56px, accessibility 52px. Both clear the 44px WCAG minimum.
- **The ticker's `white-space:nowrap`** — intentional; it's a marquee.
- **Page-level horizontal scroll** — the document itself does not overflow. The clipping is contained *inside* the two cards. That's why it went unnoticed: no tell-tale horizontal scrollbar, just silently amputated sentences.

---

## Priority

| # | Bug | Severity | Effort |
|---|---|---|---|
| 1 | Clipped text — homepage + `/fund-transfer` | 🔴 Content unreachable | 2 lines |
| 2 | Fixed 32px gutter | 🟠 Cramped; root enabler of #1 | 1 line |
| 5 | Negative stat counters | 🟠 Embarrassing on a broker site | 1 line |
| 4 | Floating buttons occluding content | 🟠 Blocks CTAs | 1 CSS block |
| 3 | Fixed hero font sizes | 🟠 Cosmetic | ~10 lines |

**Bugs 1, 2 and 5 are four lines of code between them.**

---

## Verification — do not skip this

You **cannot** verify these from a desktop browser window, and `resize_window` does not work reliably here (the OS window stays fullscreen and `innerWidth` never changes — this is how the bug survived to production).

**Verify in Chrome DevTools device emulation** (Cmd+Shift+M → iPhone SE / 375px, and a 360px Android), on **every** page. Then:

```js
// paste in the console at mobile width — must return 0 on every page
document.documentElement.scrollWidth - window.innerWidth

// find any element clipped inside an overflow:hidden parent
[...document.querySelectorAll('*')].filter(el => {
  const p = el.parentElement;
  if (!p || getComputedStyle(p).overflow !== 'hidden') return false;
  return el.getBoundingClientRect().right > p.getBoundingClientRect().right + 2;
}).map(el => el.textContent.trim().slice(0, 40));
```

**That second snippet is the one that catches this bug class** — it finds content clipped *inside* a container, which produces no page scrollbar and therefore no visible symptom. Run it on every route before calling this done.
