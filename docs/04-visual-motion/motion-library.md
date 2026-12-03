# 4.4 Motion Library

**Status:** ⏸ paused (2026-11-27). Draft kept; finalised during Phase 5, once the sections show which motion pieces are actually used.
**What this is:** the small set of reusable motion pieces that every animation in `animation-inventory.md` is built from, with their timing, easing and accessibility behaviour. Built as CSS plus one tiny script, no animation library (principles 25–30). Tokens carry into the final stack unchanged.

---

## 1. How motion should feel

**Settle, don't bounce.** Things arrive quickly and come to rest gently, like a drawing being completed. No overshoot, no elastic or springy effects, no spinning, no parallax. Fast enough never to make the reader wait; slow enough to follow.

## 2. Timing and easing tokens

| Token | Value | Use |
|---|---|---|
| `--dur-fast` | 150 ms | Hover, focus, colour changes |
| `--dur-base` | 200 ms | Menus, FAQ, header, sticky bar, tab indicator |
| `--dur-moderate` | 300 ms | Carousel move, label fades |
| `--dur-reveal` | 400 ms | Section reveals |
| `--dur-draw` | 600 ms | Cyan elements drawing in, bars growing |
| `--dur-slide` | 1000 ms | Hero text centre → left |
| `--stagger` | 60 ms (cards) · 120 ms (emblems) | Delay between items in a group |
| `--ease-settle` | `cubic-bezier(0.22, 1, 0.36, 1)` | Default: anything arriving or moving into place |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Things moving from one place to another on screen (story parts, carousel) |
| `--ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Things leaving (menu closing, sticky bar hiding); exits are 25% shorter than entries |
| `--ease-linear` | `linear` | Ambient loops and drawing lines at constant speed |

## 3. The engine

### 3.1 The in-view switch (`motion.js`, about 1 KB)
One script sets `data-live` on any element marked `data-motion` only while all of these are true (principle 26):
- at least 35% of it is on screen (IntersectionObserver, no scroll listeners);
- the browser tab is visible;
- the reader has not asked for reduced motion;
- the page is not being printed.

It removes `data-live` otherwise, so everything pauses off-screen. Elements that play **once** also get `data-played` after their first run, so they don't replay when scrolled back.

### 3.2 The finished frame is the default
Every animated element's **normal CSS is its final state.** Animations only run under `[data-live]` and start from an earlier state (`animation-fill-mode: backwards`). So with JavaScript off, with reduced motion, or in print, the reader sees the finished picture (principle 28).

### 3.3 Reduced motion
Under `prefers-reduced-motion: reduce`: no reveals, slides or drawing; stories show their final frame; carousel moves jump instantly. Stories keep a **Play** button so a reader can choose to watch.

## 4. The components

| # | Component | What it does | Used by (inventory) | Duration / easing | Notes |
|---|---|---|---|---|---|
| M1 | **Reveal** | Fades in and rises 12 px, once | G1, W4 cards | `--dur-reveal`, `--ease-settle`, `--stagger` | Never on hero text or content visible on load |
| M2 | **Draw** | A line or shape draws itself along its path, once | H5, W2, W3, W4 line, W6, S2 (cyan emblem elements, stage line) | `--dur-draw`, `--ease-linear` | SVG `pathLength="1"` with stroke-dashoffset; paint-only on small SVGs, accepted exception to rule 6 |
| M3 | **Grow** | A bar scales from zero to its length, once | W5 | `--dur-draw`, `--ease-settle`, staggered | `transform: scaleX`, origin left |
| M4 | **Slide-settle** | An element starts offset and settles into its final place | H1 hero text | `--dur-slide`, `--ease-settle` | Text is fully visible from the first frame (LCP); final place is its normal layout position |
| M5 | **Story timeline** | Plays a multi-beat story on one shared timeline; then rests on the final frame | H2, H2m, S1 | Home ≤ 15 s; service 10–12 s | See §5 |
| M6 | **Ambient** | Slow, quiet life after a story ends (window lights, a walking figure) | H2 after its story | Cycles 8–20 s, `--ease-in-out` or linear | Stops with the pause button and off-screen; opacity and transform only |
| M7 | **Mock beat** | Small changes inside an HTML system mock: a row slides in, a status changes, a value swaps, an item gets a brief cyan highlight | S1-sys | 300–600 ms per change, inside M5's timeline | Final values are in the HTML; swaps are cross-fades, never counting numbers |
| M8 | **Disclosure** | Opens and closes panels | G3 menu, G4 mobile menu, G7 FAQ | `--dur-base`, `--ease-settle` in, `--ease-exit` out | Fade plus 4 px; accordion height via `grid-template-rows` (small panels only) |
| M9 | **Carousel** | Moves the testimonial row one card at a time | H7 | `--dur-moderate`, `--ease-in-out` | Native scroll-snap; buttons, dots, keyboard and swipe; never moves by itself |
| M10 | **Hover and focus** | Colour change; arrow nudges 2 px | G6, H8 | `--dur-fast`, `--ease-settle` | Focus ring appears instantly, never animated |
| M11 | **Scroll state** | Toggles a state when the reader passes a point: header compacts, sticky bar shows or hides, tab indicator moves | G2, G5, W2 | `--dur-base` | Driven by IntersectionObserver markers, not scroll events |

## 5. The story timeline (M5) in detail

Stories are the largest motion on the site: the Home building story and the 16 service stories.

**Structure**
- One container per story sets the story length (`--story-dur`). Every part inside uses keyframes written as **percentages of that one timeline**, so all parts stay in step without extra code (principle 27).
- **Beats** are named moments on the timeline (for example Vision 13–33%, Structure 33–53%). Captions appear and fade within their beat.
- Parts are drawn in one shared SVG viewBox per story (or HTML for system mocks) and reused across stories: the building pieces, the mock card, people, the cyan "change" effects (construction line, node dot, highlight ring).

**States**
| State | What the reader sees |
|---|---|
| **Playing** | The story runs once from the start when it first comes into view |
| **Resting** | The final frame (the result), held still |
| **Ambient** (Home only) | The final frame with M6 quiet life |
| **Paused** | Everything stops where it is |
| **Off-screen** | Paused automatically; resumes when back in view |

**Controls** (every story)
- One button in the panel's lower corner: **Pause** while moving, **Replay** when resting, **Play** under reduced motion. At least 44 × 44 px, visible label for screen readers, keyboard reachable, visible focus ring.
- Replay restarts the timeline from the beginning.

**Accessibility**
- The story's root is `role="img"` with a full-sentence `aria-label` describing what it shows and how it ends; inner parts are `aria-hidden` (principle 29).
- Captions are visible text but repeated in the label, so screen readers hear the story once.
- Mock text carries `data-nosnippet` (principle 29).
- In forced-colours mode (Windows high contrast), lines and the cyan elements switch to system colours so the drawing stays visible.

## 6. Performance budget

| Item | Budget |
|---|---|
| Motion script (`motion.js` + carousel + menu) | ≤ 3 KB compressed in total |
| Animation library | None |
| Home hero story (inline SVG + CSS) | ≤ 60 KB uncompressed |
| Each service story | ≤ 30 KB uncompressed |
| Properties animated | `transform` and `opacity`; the two named exceptions (M2 stroke drawing on small SVGs, M8 accordion height on small panels) |
| `will-change` | Only while an element is animating, removed after |

## 7. Handoff
Tokens (§2) and the state names (§5) are used unchanged in the final stack. Each component is specified here by behaviour, so it can be rebuilt in any framework without changing how the site moves.
