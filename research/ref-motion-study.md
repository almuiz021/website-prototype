# Motion Study: How the Best Sites Move (for "the site is the proof")

**Date:** 28 November 2026. **Why:** the founder's top note for Phase 5: the website must itself be irrefutable proof that StraViTech builds the best websites, so no section is a plain static list or card grid. **Method:** the raw HTML, CSS and JS of each site were downloaded and read. Motion was not watched in a browser, so the feel is inferred from code. Reference only (hard rule 2): we take mechanisms, never designs or copy.

---

## 1. The three named references

| Site | What it really is | Take | Leave |
|---|---|---|---|
| **netguru.com** | Restrained. Nearly all motion is **native CSS scroll-driven animation** (`view-timeline`, `animation-timeline: view()`) on one shared parallax rule: each element sets only `--parallax-ratio` (0.05–0.4). Lists slide in from the right, scrubbed by scroll, with a hard ease-out. Grid columns drift apart at different speeds. Hero content rises faster than the page and fades out. No GSAP, no pins, no WebGL | The architecture: one parallax primitive, global reduced-motion kill switch, content complete without JS | Its ambition: every section is a heading plus tiles, there is no signature moment, and problems are shown as plain numbered text |
| **pronttera.com** | Premium through restraint: one heavy typeface with tight tracking, lots of space, soft long shadows. Motion highlights: **stacked sticky cards** ("How we work": each card sticks 18 px lower than the last and they pile up like a deck), **word-by-word colour reveal** on scroll, a hover-slowed logo marquee (GSAP), list with a matching panel | Type and spacing discipline; the sticky card deck | Placeholder hero slides, auto-rotation with no pause, no reduced-motion support, decorative stock video |
| **localplus.co** | One in-view helper (`data-live`) drives CSS keyframes. **Every keyframe's start and end equal the finished picture**, so no-JS, reduced motion and the end state all show the complete illustration. Coded live UI mocks tell mini-stories (a chat answer naming the business, a map pack where "You" climbs from page 3 to #1, wireframe → live). Six tiles share a 13.2 s cycle so **one plays at a time** | The four habits: finished state as default · one story at a time · stop off screen · reduced motion = finished picture. Before → after shown as motion, not words | Too many endless loops on one page; a scroll snap that fights the user; heavy HTML (190–230 KB) |

## 2. Wider search: sites that show a business situation as a story

| Site | Mechanism | Relevance |
|---|---|---|
| **ramp.com** "Systems that never spoke" | Pinned scroll story: 200–300 vh wrapper, a sticky full-screen stage, a chaos scene cross-fading into an order scene | Closest match to "Where is my approval?" |
| **cal.com** "Finding a time took a week of emails" | Three-beat accordion story beside a live inbox mock whose rows reorder (450 ms) | One sign told as a coded mini-story |
| **monday.com** | GSAP ScrollTrigger pin + scrub; a routed workflow (ticket → check → notify) built step by step | Approval routing |
| **superhuman.com**, **factorial.co**, **tines.com** | CSS view-timeline: sticky media swapping as text scrolls past; reveals and parallax guarded by `@supports` and reduced motion | Pure-CSS sticky stage and depth |
| **clay.com**, **lattice.com**, **payhawk.com**, **clickup.com**, **airtable.com** | GSAP 3.15 with ScrollTrigger, SplitText, DrawSVG, MorphSVG in production | Shows the toolset is standard; ClickUp's unsourced statistic is an anti-pattern |
| **apple.com/airpods-pro** | Scroll-scrubbed video, sticky containers, staggered reveals | Ceiling benchmark for scrubbed media |

(locomotive.ca and rippling.com refused automated fetches; Notion, Front and Lattice sections looked static.)

## 3. Mechanism patterns for showing three or four situations

1. **Sticky stage + scrolling list** (Superhuman/Factorial): text on the left scrolls at normal speed; a sticky stage on the right swaps to each sign's live scene. Phones: each sign with its own scene inline. Readable, mobile-safe, reusable on service pages.
2. **Pinned chaos → order** (Ramp): one long pin, chaos scene then order scene. Strong, but one per page at most.
3. **Accordion mini-story with a live mock** (Cal.com): beats expand while the mock's rows reorder.
4. **Scroll-scrubbed SVG flow** (Monday): a route draws, nodes pop, a queue builds at one node.
5. **Stacked sticky cards** (Pronttera): each card sticks a little lower; the previous scales to 0.94 and dims.
6. **Text reveal** (Clay): line-by-line reveal for one statement, never body copy.
7. **Parallax depth layers** (Tines, Netguru): decorative depth at small ratios.

## 4. Premium versus gimmicky

- **Premium:** one motion idea per section; the state change *is* the message; real-looking UI or drawing over decoration; one easing curve and duration scale; a calm settle; motion tied to scroll position, not theatre.
- **Gimmicky:** everything fading up; motion on every element; changed scroll speed; long pins; endless loops everywhere.
- **Evidence:** NN/g, *Scrolljacking 101* and *Parallax usability* (strong): never change the scroll rate, keep pins short (≤ 1.5–2 screens), text tied to scroll speed may go unread. WCAG 2.2.2: anything moving longer than 5 s needs a pause; 2.3.3: honour reduced motion.

## 5. Tech for the prototype

- **CSS scroll-driven animations** (Baseline: Chrome 115+, Safari 26; Firefox support reported but not independently confirmed): reveals, parallax, stacking cards, wrapped in `@supports` and `prefers-reduced-motion: no-preference`. They run off the main thread.
- **GSAP 3.15.x + ScrollTrigger** (free, pinned version on a CDN): only for pinned, scrubbed timelines.
- **Smooth scroll (Lenis):** not used; it adds scroll-jacking risk for little gain.
- **Scene art:** hand-coded SVG and HTML mocks on the one in-view primitive (Local Plus model), not Lottie or video.
