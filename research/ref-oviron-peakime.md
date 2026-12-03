# Reference Study: Oviron and Peakime (animations, storytelling, mechanisms)

**Date:** 30 November 2026. **Asked by:** the founder, to note every animation, storytelling device and mechanism on the two sites, break down how each one is delivered, and suggest what fits StraViTech's content.
**Method:** each site's HTML, CSS and JS were downloaded and read; both pages were then served locally and captured at about 40 scroll positions (1440 × 900). Motion was read from the code; the feel of transitions is inferred, not watched. Reference only (hard rule 2): we take mechanisms, never designs, copy or colours.

| Site | What it is | Built with |
|---|---|---|
| **oviron.framer.website** | A Framer template for a consulting firm ("Strategy · Solutions · Growth"): photo-led, lime and near-black, big type | Framer (React, Framer Motion springs, scroll-linked transforms), ~790 KB HTML |
| **peakime.com** (`/showcase/` and the home page it belongs to) | A creator platform with hand-coded motion: an illustrated character, a scroll story, a full-screen farm story | Plain ES modules, no libraries: `motion.js`, `stage.js`, `home.js`, `cosmos.js` (WebGL), `smooth.js`, `intro.js`; one CSS file |

---

## 1. Peakime: every mechanism, and how it is delivered

### 1.1 The architecture
- **One shared scroll loop** (`motion.js`): a single `requestAnimationFrame` loop reads `scrollY` once per frame, smooths a **scroll velocity**, and calls every registered "ticker". Everything that reacts to scroll hangs off this one loop.
- **Everything degrades to the finished state:** every module checks `prefers-reduced-motion` and, if set, jumps to the end (`--p: 1`, all steps on, all words lit). Without JS the content is plain HTML.
- **Attribute-driven:** behaviour is switched on by data attributes (`data-scrub`, `data-split`, `data-stagger`, `data-story`, `data-chapter`, `data-marquee`…), so the HTML says what moves.

### 1.2 Mechanisms

| # | Mechanism | What the visitor sees | How it is delivered (code) |
|---|---|---|---|
| P1 | **Scroll story with a recurring character** (home "Your Creator Journey", 12 chapters) | A sticky stage on the left with a small illustrated person (the "dreamer") who stays in every scene and changes pose (writing, reading, sketching, clapping, watching). Each chapter's motion graphic (book, network, comic panels, clapperboard, TV) sits behind them. Chapter text scrolls on the right | `.story__stage { position: sticky; height: 100vh }`. A **reading line at 55% of the screen**: the chapter whose top has passed it is active. The active chapter sets `data-pose` on the stage, and CSS swaps the character's pose. The scenes are stacked absolutely; only the active one is visible |
| P2 | **Scroll-scrubbed scenes** | Each chapter's graphic plays **in step with the scroll**, forwards and backwards, like scrubbing a film | Scenes are authored as ordinary CSS keyframe animations with one loop length `--T`. `stage.js` collects them with `svg.getAnimations({subtree:true})`, **pauses them**, and sets `animation.currentTime = progress × T` on every scroll. Short idle loops (sway, twinkle) keep playing on their own. *This is the key trick: write time-based CSS once, drive it by scroll* |
| P3 | **Portal transition between chapters** | When the chapter changes, a magenta four-point spark spins and grows, and the next scene opens as an expanding circle from the centre | The new scene animates `clip-path: circle(0%) → circle(75%)` over 0.7 s `cubic-bezier(.76,0,.24,1)`, with a 0.25 s delay. A spark element runs a 0.95 s keyframe (scale .2 → 1.6 → 1 → 5, rotate 0 → 270°, fade out). Retriggered on each change by removing and re-adding the class |
| P4 | **Progress rail** | A thin vertical line beside the stage fills as you move through the whole story | `--p` on a bar element = progress through the story body; `transform: scaleY(var(--p))` |
| P5 | **Full-screen farm story** (WealthFarmer, 12 chapters) | One continuous illustrated world: a field goes from seed to harvest, a farmer changes pose, a trader appears for the sale, a lorry drives in, a ledger fills. Captions change per chapter ("Planting the seeds" → "Checking today's price on WealthFarmer" → "Paid in cash — ledger marked paid"). **Problem and solution live in the same world:** chapter 2 "Selling blind", chapter 3 "Know today's price" | **The stage grows from a card to the full screen as the section arrives:** `--x = 1 − top/innerHeight` drives a `clip-path: inset(…)` that opens to full bleed. Then each chapter carries `data-t` (a moment in the season, 0–1), `data-pose`, `data-tpose` (trader), `data-cap` (caption) and `data-k` (which UI panel shows). The field's timeline **moves towards the next chapter's moment** as that chapter approaches, so the world follows the story rather than raw scroll. Event props (sacks pop, lorry drives) are one-shot keyframes keyed on `[data-k]` |
| P6 | **Horizontal journey** (pinned) | Chapter cards slide sideways as you scroll down; a counter shows "03 / 12"; a progress bar fills; the card nearest the centre is active and its small graphic plays | The section's height is set to `innerHeight + track overflow`; the inner block is sticky; the track's `translate3d(-p × distance)` follows vertical scroll. **Desktop only:** on narrow screens or reduced motion it becomes a native horizontal scroller with scroll-snap |
| P7 | **Manifesto: words light up as you read** | A long paragraph starts at 35% grey; words turn full white (and accent words magenta) in reading order as you scroll | JS wraps each word in a span; progress through the block decides how many are `.is-lit`; CSS transitions colour and opacity (0.45 s) |
| P8 | **Masked word-rise headings** | Each word of a heading rises up from behind a mask, one after another | Words wrapped in `.w` (overflow hidden) > span; span moves `translateY(105%) → 0` over 1.1 s `cubic-bezier(.16,1,.3,1)`, delay `word index × 55 ms`. The heading keeps an `aria-label` with the full sentence; the fragments are `aria-hidden` |
| P9 | **Scrubbed step list** ("From draft to production") | A vertical line fills in magenta as you scroll; each step's number badge turns solid when it passes 70% of the screen | `[data-scrub][data-steps]`: `--p` drives `.steps::after { height: calc(var(--p) * 100%) }`; each item toggles `.is-on` by position |
| P10 | **Clip reveals** | Panels and images wipe open from the top | `clip-path: inset(0 0 99% 0) → inset(0)` over 1.3 s on entering the screen |
| P11 | **Stagger groups** | Children of a group appear one after another | `--si` index set per child; CSS delay `calc(var(--si) * …)` |
| P12 | **Velocity marquee** | Logo/word bands that **speed up when you scroll fast and reverse with scroll direction** | Marquee x-position updated every frame: `speed = 0.6 + min(|velocity| × 0.25, 9)`, direction from the velocity's sign |
| P13 | **Pointer tilt and light on stages** | Desktop: the story stage tilts slightly towards the cursor (≤ 7° / 6°) and a soft light follows it | Pointer position eased (×0.08 per frame) into `perspective(1400px) rotateY/rotateX`; a radial gradient positioned at `--mx/--my` |
| P14 | **Spotlight art in empty states** | "The first masterpieces are on their way": a beam from a point lights a four-point star above an ellipse | Static SVG + gradient; an empty state turned into a designed moment |
| P15 | **CTA panel with a rotating burst** | A magenta panel with a large white spark and rays that turn as you scroll; headline with one outlined line | `[data-spin]`: `rotate = scrollY × 0.08°` |
| P16 | **WebGL "cosmos" background** | Hero: a glowing planet rising out of dark with star dust; inner pages: faint stars | One full-screen fragment shader (noise, fbm, star layers), reacting to time, mouse and scroll |
| P17 | **First-visit intro** | A spark draws the logo, the name rises letter by letter, a curtain lifts; once per session, skippable | Session flag; SVG stroke drawing; 2.5 s cap |
| P18 | Also present | Magnetic buttons (follow the cursor slightly), card tilt with spotlight, custom magenta cursor, click sparks, wheel smoothing, theme toggle with View Transitions, ⌘K search | Small pointer handlers |

### 1.3 Peakime's storytelling art
- **A protagonist.** One small, friendly character appears in every chapter. The reader follows *someone* through the journey, so twelve product cards read as one story.
- **One world per story.** WealthFarmer never cuts away: the same field, the same farmer, the season advancing. The problem ("selling blind") and the fix ("know today's price") happen in the same place, so the change is felt, not told.
- **Each chapter = pose + scene + one caption + one UI panel.** The structure is strict; the variety comes from the drawings.
- **Flat, bold illustration** with one accent colour (magenta, or green for the farm), thick strokes, consistent line weight (`vector-effect: non-scaling-stroke`).
- **Captions as live status lines** ("Listing seen by buyers within 165 km"), written like the app's own notifications.

## 2. Oviron: every mechanism, and how it is delivered

| # | Mechanism | What the visitor sees | How it is delivered |
|---|---|---|---|
| O1 | **Hero entrance with springs** | The nav drops in from above (y −150 → 0); the full-bleed photo settles from scale 1.2 to 1 and dims to 75%; the headline, subline and buttons rise 40 px in sequence (0.4 s, then 1 s) | Framer "appear" animations: spring physics (damping 40, mass 1–4) rather than fixed durations, so movement eases in naturally |
| O2 | **Sticky hero background** | The hero photo stays put while the next section scrolls up over it, like a curtain | `position: sticky` on the BG image layer |
| O3 | **Photo ticker** | A row of photos along the foot of the hero slides slowly sideways | Framer Ticker component (marquee) |
| O4 | **Media that grows to full width** | After the hero, a small inset video frame grows to the full screen width as you scroll, then shows a large play button | Scroll-linked scale/width on the "Video Container" (sticky wrapper, transform tied to scroll progress) |
| O5 | **Rotating card stack** (Services) | Large lime cards, each **tilted a few degrees**, slide up and pile on one another; as a card settles it rotates flat while the one beneath stays tilted, so the stack fans | Sticky cards with scroll-linked `rotate` and `y`; numbered "1 / 2 / 3"; each card holds title, tag, short text, a button and an image with floating label chips ("AI-Powered Insights", "Automate Workflows") |
| O6 | **Sticky section headings** | In Services and Process, the eyebrow + title block stays pinned while the content scrolls past | `position: sticky` on the heading container ("Sticky" layers) |
| O7 | **Letter-by-letter headings** | Headings appear character by character | Every character is a separate span, animated in sequence on entering the screen |
| O8 | **Text roll on hover** | Nav links and buttons: the label rolls up and an identical copy rolls in from below | Each label rendered twice ("Top" / "Bottom") inside a clipped box; hover translates both by 100% |
| O9 | **Stat cards with a growing bar chart** | "08+ years", "500+ clients", "98% success" with a seven-bar chart | Count-up numbers; bars scale up on view |
| O10 | **Floating testimonials** | "Driven by client success" centred; dark quote cards scattered around it drift at different speeds as you scroll | Absolutely placed cards with different scroll-linked `y` (parallax) |
| O11 | **Process row** | Four dark columns (Discover · Design · Build · Scale), icon + number + text, revealing in sequence | Stagger on view |

**Oviron's storytelling:** almost none. It is a well-produced template: stock photography, generic AI-consulting copy, and **unsourced statistics** (500+ clients, 98% success). The craft is in the **physics** (springs, stacks that rotate, media that grows), not in what the motion says. Lesson: motion polish without a story still looks premium but says nothing; StraViTech needs both.

---

## 3. What fits StraViTech (mapped to our content)

Judged against `principles.md` (especially 24–31, 45–50), D71–D72 (light site, dark story panels, cyan = the change), D77 (flat front-elevation illustration), D81 (no video) and the no-scroll-jacking rule (D100).

### 3.1 Recommended
| # | Take | From | Where on our site | Why it fits |
|---|---|---|---|---|
| **R1** | **The building as a recurring protagonist** in every story panel: a small building in the panel corner whose state follows the story. §3: grey building showing each sign's strain (queue at the door for Demand, one lit desk on the top floor for Decisions, dark windows for Numbers, papers piling for Versions). §4: the area's part turns cyan (blueprint, frame, lit floors, sign). §5: the building completes as the board resolves | Peakime P1 (character with poses) | §3, §4, §5 (later service pages) | Turns separate scenes into **one story from hero to outcome**; the building is already our method visual (D79), so no new character; links every scene back to the hero |
| **R2** | **Scroll-scrubbed scenes**: keep the scenes as CSS keyframes, but drive them by scroll position (`getAnimations()` + `currentTime`) instead of playing them on a timer | Peakime P2 | §3 (and §5 already scroll-driven) | The reader controls the pace, can't miss a beat, and scrolling back reverses it. Same CSS, so the build cost is low. Removes the need for Pause/Play buttons on scrubbed panels (nothing moves by itself) |
| **R3** | **Iris transition between scenes**: the next scene opens as a circle from the centre (0.7 s), with a small white-to-cyan spark | Peakime P3 | §3 scene changes (grey/white spark); §4 not needed (deck) | A designed moment at each change instead of a cross-fade |
| **R4** | **Stage grows to full width on arrival** for the climax: §5's panel starts at card size and opens to a full-bleed Navy 950 stage as the section scrolls in | Peakime P5 (`clip-path: inset`), Oviron O4 | §5 The outcome | Marks §5 as the payoff; dark story panels are allowed (D71) |
| **R5** | **Masked word-rise on every H2**, site-wide (one primitive) | Peakime P8 | All section headings | Subtle, premium, cheap; keeps the full sentence for screen readers |
| **R6** | **Scrubbed step rail** for the five engagement stages: a line fills as you scroll, each stage badge lights when reached | Peakime P9 | §6 How we work (short) | Exactly our five-stage process, shown as progress |
| **R7** | **Gentle pointer tilt and light** on story panels (desktop, ≤ 3°, off for reduced motion and touch) | Peakime P13 | §3, §4, §5 panels | Makes panels feel physical; tiny cost |
| **R8** | **Velocity-reactive logo loop**: §2 row speeds up slightly with fast scrolling and follows scroll direction | Peakime P12 | §2 Trusted by | Small delight on an existing component |
| **R9** | **Tilt-in for §4 cards**: each card enters tilted about 3° and settles flat as it sticks | Oviron O5 | §4 deck | Adds physicality to the deck without changing it |
| **R10** | **Words light up for one statement only** | Peakime P7 | §8 Why StraViTech (one positioning statement) | Strong for one short statement; never for body copy (motion study §3.6) |

### 3.2 Considered for later sections
- **Horizontal journey** (P6) for How we work or case studies: strong, but vertical scrolling moving content sideways borders on scroll-jacking (NN/g). Only if a section genuinely is a sequence, with the native-scroller fallback.
- **Floating testimonials** (O10) for §9: conflicts with D69 (swipeable row, never auto-moving) only if the cards move by themselves; parallax tied to scroll is acceptable. Decide in §9.
- **One-world story** (P5) for a flagship service page (for example the approval workflow page: one office, the request travelling through it).

### 3.3 Not adopted
| Item | Why not |
|---|---|
| Wheel smoothing (`smooth.js`) | Changes how the wheel scrolls: scroll-jacking (D100 guardrail, NN/g strong evidence) |
| Custom cursor, click sparks, magnetic buttons | Decoration, not story (principle 24); hurts accessibility |
| WebGL background, first-visit logo intro | Heavy for LCP (principle 39); our hero already has a guided sequence (D89–D93) |
| Stock photography, photo tickers, full-bleed video | D77 illustration, D81 no video |
| Count-up "500+ clients / 98% success" | Unsourced statistics (banned, principle 18) |
| Letter-by-letter headings, text roll on every link | Letter splitting reads slower than word reveal; one heading primitive is enough (R5) |
| Lime/magenta loudness, all-caps display type | Brand palette (D74), Sora sentence case (D75) |
