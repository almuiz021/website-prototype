# Build Queue (planner → implementer)

> **ON HOLD (2026-12-01, D117):** the founder paused the planner/implementer loop. Take no tickets. `prototype/` stays as v1. A whole-page dark Home rebuild is being planned separately.


The single hand-over point between the two sessions (D102). **Planner** writes the ticket body and sets `ready`. **Implementer** changes only the **Status** and **Build notes** fields. Oldest `ready` ticket first. Never delete tickets; done ones stay as the build log.

**Status flow:** `ready` → `building` → `built` (waiting for the founder's review) → `done` (founder satisfied). `blocked` = the implementer needs an answer (question in Build notes). `change` tickets follow the same flow.

## Ticket template
```
### T<n> · <page> §<n> <section name> · <new | change>
- **Status:** ready
- **Spec:** content/<page>.md §<n> (decisions D…)
- **Build:** what is new or changed, in a few lines (the spec has the detail)
- **Open:** anything in [brackets]; build a visible placeholder
- **Checks:** desktop 1440 · phone 375 · reduced motion · no JS · <section-specific>
- **Build notes:** (implementer)
```

---

### T1 · Home §1 Hero + §2 Trusted by · new
- **Status:** done
- **Spec:** content/home.md §1–2 (D84–D99)
- **Build notes:** built in earlier sessions; see `prototype/README.md`.

### T2 · Home §3 Signs · new
- **Status:** built (waiting for the founder's review)
- **Spec:** content/home.md §3 (D100, D101)
- **Build:** sticky stage with four coded scenes (demand, decisions, numbers, versions)
- **Open:** the four scene captions were written during the build and the founder has not reviewed them yet ("New work arrives faster than it can leave." · "Four ways in, one desk, no record." · "The answers come once a month." · "Four copies. One of them is current.")
- **Checks:** desktop 1440 · phone 375 · no JS done by screenshot (scenes frozen with `?signs=scene@s`). Not yet checked: live scroll feel, reduced motion.
- **Build notes:** `css/signs.css`, `js/signs.js`, §3 markup in `index.html`; review hook `?signs=decisions@6`; `tools/frame.html` gained `&sel=` / `&y=` scrolling.

### T3 · Home §3 Signs · change (visual upgrade to the scene kit)
- **Status:** built (waiting for the founder's review)
- **Spec:** `docs/04-visual-motion/scene-kit.md` (all of it, D105) + `content/home.md` §3 "Visual upgrade (D105)" table (per-scene compositions)
- **Build:** keep the mechanism and timings. Change the look: (1) lit panel: two radial glows, grid fading to the edges, inner hairline, outer shadow, radius 24; (2) mock cards: off-white `#F3F6F9`, radius 14, layered shadow, header row with glyph tile + label + meta, initials avatars, status chips, two-layer depth; (3) one inline SVG line-icon sprite (list in scene kit §3), reusable by §4; (4) caption bar with a four-segment progress track + caption Sora 20 + control restyled; (5) scene motion: rise + scale + blur settle, rolling tabular counters, scene cross-fade at .98 scale; (6) per-scene compositions from the §3 table: Demand overflowing and fading at the foot, Decisions with a centre desk card, Numbers with real calendar and "Compiling detail · 38%", Versions filling the panel on a loose diamond; (7) page: split header (H2 left 7, lede right 5), sign items with 40 px glyph tiles, vertically centred to the panel when active, rail segment filling over the scene's length; white-to-tint fade at the section top. Build the panel, card, chip, avatar, icon and caption-bar styles as **shared scene-kit classes** (T4 and service pages reuse them)
- **Open:** the four captions are still unreviewed by the founder (keep as built)
- **Checks:** desktop 1440 · phone 375 · reduced motion · no JS · each scene frozen at its end (`?signs=<scene>@10`) shows a full, balanced composition with no empty band · no red, green, amber or cyan in §3 · the active sign sits level with the panel's centre
- **Build notes:** (implementer, 2026-11-30)
  - **Files:** new `css/scenes.css` (shared scene kit: `.sk-panel` + `.sk-fix`, `.sk-bar`/`.sk-track`/`.sk-caption`, `.sk-card`/`.sk-back`, `.sk-head`/`.sk-tile`/`.sk-src`/`.sk-meta`, `.sk-av`, `.sk-chip`, `.sk-ico`, `.sk-roll`, `.sk-in`, keyframes); `css/signs.css` rewritten (layout + four compositions); new `tools/build_signs.py` generates the §3 markup (run it after edits); `js/signs.js` (control lives in the caption bar, sign mirrors play/pause for the rail, activation line = panel centre, hook scrolls the sign level); `index.html` (§3 regenerated, 23 `k-*` icons added to the sprite, `scenes.css` linked); README.
  - **Checked** (Windows Chrome headless through `tools/frame.html`, every screenshot looked at): desktop 1440 and phone 375, each scene frozen at `@10`, and Demand at `@3` and Versions at `@1.2` mid-scene; no JS at 1440 (four signs + finished frames stacked); live scroll positions for text spacing; grep for cyan/red/green/amber in §3: none (only story greys, navy, off-white; the focus ring stays the site's standard). At `@10` the active sign's text sits level with the panel's centre (sticky text, centre 490 px on a 900 px window, panel 190–790 px).
  - **Not checked:** the scene cross-fade, entrance and live scroll feel, and reduced motion end to end. Headless Chrome does not run CSS transitions, so live-scrolled and reduced-motion screenshots catch the incoming scene at opacity 0. The logic for reduced motion is the same as before (final frame + Play). Please review in a real browser.
  - **Deviations / judgement calls (no new content):** counters roll the whole number rather than digit by digit; extra icons the compositions needed (people, files, inbox for the "desk" tile, board, laptop, bank, ticks, pointer for §4); channel labels shortened to fit ("Chat" with meta "Accounts", "Call" with "Production head · ended", "Email" on Versions); illustrative names in cards (role initials ST / OW, customer initials, "Edited by Sales · Mon", "Month-end figures"). Each scene still runs about 10 s. Between signs the text blocks have a gap of about 28vh, so one sign's text leaves before the next arrives.
  - **Hooks:** `?signs=<scene>@<s>` (unchanged; on desktop it now scrolls the sign level with the panel).

### T4 · Home §4 The four areas · new
- **Status:** built (waiting for the founder's review)
- **Spec:** `content/home.md` §4 (D103, D104, D105, D106) + `docs/04-visual-motion/scene-kit.md` (§4 = white cards, cyan accent)
- **Build:** split header; **stacked card deck** of four sticky area cards (offset header + 24 px + 14 px × index; underneath card scales to .95 with a navy 8% veil via scroll-driven animation in `@supports`); card = index strip of four small emblems (own one lit, cyan underline, links) · large emblem · label · descriptor · We design / We build lines · service pill links · area link · scene panel (7 cols); four new scenes per the §4 storyboard (Vision cascade, Structure approval with pointer, Operations two beats with caption swap, Presence found); scene plays when its card settles, emblem cyan element draws at the same time; replay on return (D96)
- **Added (D109):** a "Solves:" line at the top of the Structure and Operations scene panels (spec: `content/home.md` §4 "Solves" row and "Solves line" UI item)
- **Open:** "[your service]" in the Presence search stays as written (a cyan chip, deliberately generic); service and How-we-work links point to pages that do not exist yet (keep the real URLs from `sitemap.md`)
- **Checks:** desktop 1440 · phone 375 (cards auto height, scene under the lines) · reduced motion · no JS (four plain cards, final frames) · no pinning or scroll-speed change · Operations' nine pills ≤ 3 rows on desktop · Presence shows no rank number · one cyan accent family only
- **Build notes:** (implementer, 2026-11-30)
  - **Files:** new `tools/build_areas.py` (generates §4 and injects it after §3; edit there, then run it), `css/areas.css` (deck, card, four scenes), `js/areas.js` (deck controller); `css/scenes.css` gained the fix-theme parts (`.sk-solves`, `.sk-tick`, `.sk-lit`, `.sk-tree` connectors, `.sk-meter`, `.sk-pointer`, `.sk-draw`) and per-panel control icons; `css/components.css` gained a shared `.split-head` (§3 now uses it too); sprite gained `k-arrow`, `k-spark`, `k-globe`, `k-pin`; `index.html` links `areas.css` and `areas.js`.
  - **Mechanism:** sticky cards at header + 24 px + 14 px × index (phones 12 px). The card underneath scales to .95 under an 8% navy veil through a scroll-driven animation (named view timelines, inside `@supports`). A card's scene plays when its top reaches its sticky position, and the previous card holds its final frame. Replay only after a card has left the screen completely (D96). Each panel has its own Pause / Play / Replay. The emblem's cyan element draws as the scene starts. If any card is taller than the screen (phones), or with reduced motion, the deck switches to flow: no sticking, and a scene plays when 55% of its panel is visible. No JS gives four plain cards with final frames.
  - **Checked** (headless Chrome via `tools/frame.html`, every screenshot looked at): desktop 1440 × 900, each card at `?areas=<key>@12` (final frame) plus mid-scene frames (Structure @1.7 form and pointer, Operations @4.2 expanded order, Vision @4.6 cascade, Presence @1.0 typing); phone 375 for all four cards; no JS at 1440; reduced motion at 1440 (flow, final frames, Play). Operations' nine pills sit in 2 rows. Presence shows no rank number. Cyan is the only accent (Cyan 500/600/300 family).
  - **Not checked:** live scroll feel of the deck, the scale/veil timing and scene starts in a real browser (headless doesn't run them in real time).
  - **Deviations (please confirm or correct):** (1) Desktop card height is `min(720px, the screen height below its sticky offset)`, not 78vh / max 640: the scenes, and Operations with its Solves line and nine pills, did not fit 640. Scene type also scales with panel height, so a short screen shrinks the scene rather than clipping it. (2) **Operations only:** the service pills and area link run across the full card width under the text and scene, because nine pills cannot make ≤ 3 rows in the 5-column text column. (3) Connectors are thin HTML lines that grow (stem → bar → drops) rather than SVG strokes, because SVG with `non-scaling-stroke` breaks into dashes. No travelling dot. (4) Illustrative data chosen in the build: initials, Apr/May/Jun, W1–W4, "40% → 42% reached", figures 184,200 / 62,750 / 21.4% (no currency), "Order 4467" margin 18.6% · 60% received · Thu, "Provider B / C", "yourbusiness.com", "Company profile, reviews and contact details".
  - **Hooks:** `?areas=<vision|structure|operations|presence>@<s>` scrolls that card into place and freezes its scene at s seconds.

- **Planner check (2026-11-30):** frozen frames at 1440 checked; all four scenes read as product-grade. The three deviations are accepted: card height min(720 px, available screen), Operations pills full width in 2 rows, HTML connector lines without the travelling dot. Waiting for the founder to check the live scroll feel.
### T3.1 · Home §3 Signs · change (two composition fixes after the planner's check)
- **Status:** built (waiting for the founder's review)
- **Spec:** `docs/04-visual-motion/scene-kit.md` §2 "Fill" and §3 "Depth"
- **Build:** (1) **Versions** final frame sits in the right two-thirds of the panel, leaving the left third empty: centre the diamond on the panel (optically, slightly above centre) so it fills about 80% of the width. (2) **Decisions** desktop: the centre desk card covers the inner edges of the Email and Chat cards, so it reads as a collision rather than a designed layer. Either shrink the four channel cards' inner width so the desk overlaps by 8–16 px only, or set the channel cards back a layer (scale .96, 85% opacity, `.sk-back`) so the desk clearly sits in front
- **Open:** —
- **Checks:** `?signs=versions@10` and `?signs=decisions@10` at 1440 and 375; no empty band; overlap reads as depth
- **Build notes:** (implementer, 2026-11-30)
  - **Versions** (`css/signs.css`, `tools/build_signs.py`): a true diamond centred on the panel: top and bottom cards centred, left and right cards at the edges, level with each other. Cards are 31% wide, and the question pill sits in the open middle (two lines, up to 37% wide), so nothing covers a card. Spread is about 84% of the width. File names break after underscores (`<wbr>`), and their titles are .93em so they don't break mid-word. Phone: unchanged 2 × 2 with the pill between.
  - **Decisions** (desktop): the channel cards stay `.sk-back` (scale .96, now 80% opacity) and scale towards their outer edge. The desk overlaps each by about 12 px and carries a 6 px Navy 950 cut-out ring plus a deeper shadow, so it reads as a layer in front. Phone: no overlap, plain shadow.
  - **Checked:** `?signs=versions@10` and `?signs=decisions@10` at 1440 and 375, screenshots looked at: no empty band, the overlap reads as depth.

### T5 · Home §5 The outcome · new
- **Status:** built (waiting for the founder's review)
- **Spec:** `content/home.md` §5 (D107, D108) + `docs/04-visual-motion/scene-kit.md`
- **Build:** centred header (H2 with "yes" in Cyan 600, support line); section ~250vh with a sticky inner block for 150vh (phones 120vh); full-width scene-kit panel: emblem row (dim → lit per phase) + the §3 Demand board (reuse its markup) + caption bar with a six-segment track; one scroll-progress value (0→1) drives six phases (before · Vision reorders the queue · Structure owner avatars · Operations capacity 4 of 4 → 7 of 8, cards flow, Delivered 3 → 18 · Presence new "via website" cards while waiting settles at "6 waiting · on schedule" · settle), fully reversible; greys turn white + cyan phase by phase
- **Open:** —
- **Checks:** desktop 1440 · phone 375 · reduced motion and no JS (no sticking, final frame) · scrubbing back restores each phase exactly · scroll speed never altered · heading visible throughout · demand never drops (Coming in keeps receiving cards) · a review hook to freeze progress (e.g. `?outcome=0.6`)
- **Build notes:** (implementer, 2026-11-30)
  - **Files:** new `tools/build_outcome.py` simulates the board phase by phase (Vision reorder, Structure owners, Operations flow, Presence demand) and generates the §5 markup plus `css/outcome-cards.css` (per-card paths, 26 KB); new `css/outcome.css` and `js/outcome.js`; `index.html` links them.
  - **Mechanism:** a passive scroll → progress mapper with rAF. All CSS animations in the panel are paused and set to progress × 10 s, so every state comes from one value and scrolling back is exact. The section is 250vh (phones 220vh) and the heading + panel stick under the header. No scroll-speed change, no hijack. Counts follow D107 exactly: 14 → 15 waiting at the start, then 6 waiting · on schedule; In progress 4 of 4 → 7 of 8; Delivered 3 → 18. Demand never falls: nine "New · via website" orders arrive during Presence.
  - **Checked** (headless Chrome via `tools/frame.html`, every screenshot looked at): desktop 1440 at `?outcome=0 / 0.2 / 0.45 / 0.65 / 0.85 / 1`; phone 375 at 0.3 and 1; no JS at 1440 (no sticking, final frame); reduced motion at 375 (final frame).
  - **Not checked:** the feel of scrubbing in a real browser (headless renders only the frame at each hook value).
  - **Notes / judgement calls:** (1) No timed fallback: the JS mapper works in every browser that runs JS, and without JS the final frame shows (the spec's fallback covered "no scroll-timeline and no JS mapper"). (2) Cards are single-line (avatar · order · due/chip) so the eight-slot In progress column fits within 56vh. Cards start light grey and turn white as their phase touches them. (3) Illustrative orders 4468–4500, due days Mon–Fri, initials.
  - **Hook:** `?outcome=<0–1>` scrolls to that progress and pins the board exactly there.
- **Planner check (2026-11-30):** frames at 0, 0.45, 0.65 and 1 (1440) and 0.65 (375) checked; the counts and phases match the spec. Both judgement calls are accepted (no timed fallback; single-line cards). Waiting for the founder to check the scrubbing feel. Possible follow-ups depend on the founder's decision on `research/ref-oviron-peakime.md` R1/R4 (building companion, stage expanding to full width).

### T6 · Home §3 Problems and solutions (replaces Signs) + §4 heading + remove §5 · change
- **Status:** built (waiting for the founder's review)
- **Spec:** `content/home.md` §3 (D110, D111), §4 H2 (D112), §5 removal (D113); look: `docs/04-visual-motion/scene-kit.md`; source beats: `research/team-animations/README.md` (v1–v4)
- **Build:**
  1. **§3 rebuilt as a sticky split stage:** pair strip (01 Approvals · 02 Approval record · 03 Versions · 04 Access) with filling underline; pair titles above the panels (problem → solution); **problem panel left** (grey, §3 look) and **solution panel right** (white cards + cyan, §4 look) with label chips "The problem" / "The solution"; a seam node between them. Per pair (≈ 13 s): the problem plays (0.4–6 s), the seam node turns cyan and a cyan line runs into the solution panel (6 s), the solution plays (6.4–12.6 s), both hold. The solution panel shows a dim skeleton with "Solution next" until its turn. Iris transition between pairs (circle, 0.6 s). One Pause/Play/Replay for the stage. Phones: stacked per pair, the solution starts after the problem ends
  2. **Reuse:** pair 01 problem = current Decisions scene (shortened); pair 01 solution = the §4 Structure scene's first part; pair 03 problem = current Versions scene; pair 03 solution = the hub + §4 Operations beat-2 version rail. **New:** pair 02 problem/solution and pair 04 problem/solution (beats in the spec)
  3. **Remove** the Demand and Numbers scenes and the single-panel signs stage from §3
  4. **§4:** H2 → "Every solution sits in one of four areas."; remove both "Solves:" lines
  5. **Remove §5 The outcome** (markup, CSS, JS, `?outcome=` hook) entirely
  6. Review hook, e.g. `?pairs=2@9` (pair 2 frozen at 9 s)
- **Open:** —
- **Checks:** desktop 1440 · phone 375 · reduced motion and no JS (four rows, both final frames side by side; stacked on phones) · problem never shows cyan, solution uses cyan only · problem always finishes before the solution starts · no scroll-speed change · nothing outside the four videos' content · the page flows §2 → §3 → §4 → footer with no gap where §5 was
- **Build notes:** (implementer, 2026-11-30)
  - **Files:** new `tools/build_pairs.py`, `css/pairs.css`, `js/pairs.js`; `tools/scenes_problem.py` (the Decisions and Versions sources, taken from the old generator); `tools/build_areas.py` is importable now (its injection sits under `__main__`), §4 H2 changed and Solves lines removed; `css/scenes.css`: panels are a named container (`sk`) so scene layouts follow the panel, not a size container inside it; sprite gained `k-eye`, `k-x`. Removed: `css/signs.css`, `js/signs.js`, `tools/build_signs.py`, and all of §5 (`css/outcome*.css`, `js/outcome.js`, `tools/build_outcome.py`, markup, links, hook). README updated.
  - **Timing:** one stage clock per pair (13 s). Every animation in the pair is paused and set from it: panel time = (clock − offset) × speed. Problem offset 0.4 s, solution 6.4 s, seam 6.0 s. Speeds: pair 01 problem 1.43 (Decisions fits 5.6 s), pair 01 solution 1.53 (Structure first part fits 6.2 s), pair 03 problem 1.05, the rest 1.0. The problem always ends before 6.0 s.
  - **Checked** (headless Chrome, every screenshot looked at): desktop 1440 final frames of all four pairs (`?pairs=N@13`), plus pair 1 @3.5 (problem mid, solution skeleton), pair 3 @5.0 (problem ending, "Solution next" skeleton), pair 4 @8.4 (solution mid); phone 375 for pairs 1 and 4 (stacked order: problem title · problem · seam · solution title · solution); no JS at 1440 and 375 (four rows of final frames); reduced motion at 1440 (rows, final frames); §4 runs straight into the footer. The problem panels use greys only; cyan appears only in the solution panels, the seam node and the strip underline.
  - **Not checked:** the iris and the title swap (CSS transitions; headless doesn't run them, so the hook turns them off), and live scroll feel.
  - **Judgement calls:** the reused Decisions and Structure scenes are sped up (×1.43, ×1.53) rather than re-timed beat by beat. Pair 01's solution hides the Structure scene's History card, which belongs to pair 02. Illustrative copy added inside cards: "Audit question · Today", "Pricing 2025.xlsx", "Drawings · Project 18.pdf", "Salaries.xlsx", "1,280 → 1,284 documents · quotations, drawings, contracts", "Quotation #2417 · v4 · Sales · Latest version", "Logged · 10:42". Pair 03's problem pill now reads "Which one is final?" (spec).
  - **Hook:** `?pairs=<1–4>@<s>`.
- **Planner check (2026-11-30):** final frames of all four pairs (1440) and pair 04 (375) checked; the problem/solution pairing reads clearly. The judgement calls are accepted (speeded-up reused scenes, History hidden in pair 01). Two fixes in T6.1.

### T6.1 · Home §3 Problems and solutions · change (two fixes after the planner's check)
- **Status:** built (waiting for the founder's review)
- **Spec:** `content/home.md` §3 UI "Solution panel" (dim skeleton before its turn) + `docs/04-visual-motion/scene-kit.md` §2 "Fill"
- **Build:** (1) **Solution panel missing before the hand-over:** at `?pairs=1@3.5` the right half of the stage is empty (no panel at all), so the stage looks broken while the problem plays. The solution panel must be visible from the start of each pair: its frame, "The solution" chip, and a **dim skeleton** of the coming cards (outlines at about 30%) with the caption "Solution next"; it brightens at the hand-over. (2) **Solution compositions leave large empty bands** (pair 01 especially: the content is about 200 px tall in a panel about 560 px tall; pairs 02–04 also sit small). Scale each solution composition up (cards and type about 1.15–1.25×, or more spacing between cards) so it fills 70–80% of the panel height, optically centred, matching the problem panel's visual weight beside it
- **Open:** —
- **Checks:** `?pairs=N@3.5` shows both panels (solution as a skeleton) for all four pairs; `?pairs=N@13` shows both compositions at similar size and fill; desktop 1440 and phone 375
- **Build notes:** (implementer, 2026-11-30)
  - **(1) Missing solution panel:** a review-hook artefact, not the live page. The hook loaded with the iris transition still running, so pair 1's solution panel was frozen at `clip-path: circle(0%)`. The hook now turns transitions off from page load (`js/pairs.js`). In live use the panel irises open at the pair's start with its chip, dashed skeleton and "Solution next". Checked at `?pairs=1@3.5`, `2@3.5`, `3@5`, `4@3.5`: both panels are visible and the solution waits as a skeleton.
  - **(2) Fill:** solution scenes scale with a per-panel `--zoom` (`css/pairs.css`): solutions ×1.24, pair 01 ×1.42 (with more card spacing), pair 02 solution ×1.34; pairs 02 and 04 problems ×1.1 so the two sides stay balanced. Pairs 03 and 04 solutions got more padding and gaps. Repeated labels dropped where cramped (pair 02's history meta and the problem card labels, which the title repeats). Checked `?pairs=N@13` at 1440 for all four: both sides fill about 60–75% of the panel height at a similar weight. Phone 375 checked for pair 01.
  - **Not checked:** the live iris (headless).
- **Planner check (2026-11-30):** `?pairs=1@3.5` shows the skeleton and "Solution next"; `?pairs=1@13` and `4@13` show balanced compositions. Fixed. Waiting for the founder's live review.

### T7 · Home §4 The four areas · remove
- **Status:** built (waiting for the founder's review)
- **Spec:** D114 (`content/home.md`: §3 is followed directly by §4 How we work, still to be planned)
- **Build:** remove the four-areas section completely from Home (markup, its CSS and JS, the `?areas=` hook). **Keep** the shared scene-kit classes and the area scene code in a reusable form (or note where they live), because How we work will reuse them. Until §4 How we work arrives, §3 runs straight into the footer
- **Open:** —
- **Checks:** desktop 1440 · phone 375 · no gap or leftover spacing after §3 · no console errors · no unused JS left running
- **Build notes:** (implementer, 2026-11-30)
  - **Removed:** the four-areas section markup from `index.html`, `js/areas.js` (deck controller and the `?areas=` hook), and the deck and card CSS (sticky stack, scroll-driven scale/veil, index strip, card layout, pills). Home is now §1 → §2 → §3 → footer.
  - **Kept for How we work:** `css/area-scenes.css` (all four area scenes, emblem cyan draw, caption swap) and `tools/scenes_fix.py` (their markup sources plus the inline emblems, `SCENES` dict). The scene-kit classes in `css/scenes.css` are unchanged. §3 still needs these: pair 01's solution is the Structure scene, and pair 03 uses the Operations version rail.
  - **Checked:** `?pairs=1@13` at 1440 (reused Structure scene intact); end of §3 into the footer at 1440 (via the new `frame.html &wait=` option, after the hook) and at 375: section spacing only, no gap; headless console log shows no page errors. No areas script remains on the page.
  - The deck pattern itself (sticky cards and scale/veil) is not kept as code. It is described in this ticket's history (T4) and in `content/home.md` (D104) if How we work wants it back.

### T8 · Home §4 How we work (short) · new
- **Status:** built (waiting for the founder's review)
- **Spec:** `content/home.md` §4 (D115, D116) + `docs/04-visual-motion/scene-kit.md` (cards: white + cyan)
- **Build:** centred header (H2 with "free" in Cyan 600, lede); **filling path**: a central vertical line (desktop) through five numbered dots, filled in Cyan 500 by scroll progress (scrubbed both ways), each dot lighting when the fill reaches it; stages alternate text/card sides; each stage's text fades up as its dot lights; stage 1 has a "Free" chip. Five small live cards on Navy 950 mini panels, each playing once (≈ 3.5 s) when its dot lights: consultation booked + "Confirmed within 24 hours" · flow map with three gaps · plan priorities re-sorting with measure chips · three systems In build → Live + Team trained · progress line rising to a dashed goal + "Weekly review · done". "See how we work →" link under the path. Phones: line on the left edge, card under each stage's text
- **Open:** —
- **Checks:** desktop 1440 · phone 375 · reduced motion and no JS (line full, dots lit, final frames) · nothing sticks, scroll speed unchanged · scrolling back unlights dots exactly · no axis numbers on the chart · a review hook (e.g. `?path=0.6`)
- **Build notes:** (implementer, 2026-11-30)
  - **Files:** new `tools/build_path.py`, `css/path.css`, `js/path.js`; `index.html` (section after §3, links); README.
  - **Mechanism:** progress = (scroll + 70% of the screen − first dot centre) ÷ (last dot − first dot), scrubbed both ways. The cyan fill scales on the line between the first and last dot centres, and a dot lights when the fill reaches its centre (navy fill, cyan ring pulse, text 40% → full). A card plays once when its dot lights. Scrolling back above a dot unlights it and rewinds its card to the start, ready to replay. Cards pause off screen and in a hidden tab. Nothing sticks.
  - **Checked** (headless, screenshots looked at): desktop 1440 at `?path=0.45` (stages 1–2 lit, 3 unlit); no JS at 1440 (full line, all dots lit, all final frames); phone 375 at `?path=0.3` and `0.5`; reduced motion at 375 (everything finished). No axis numbers on the chart.
  - **Not checked:** the cards' play-on-light timing and dot pulses live (headless).
  - **Judgement calls:** (1) Before its dot lights, a card shows its frame and header at 45% (contents waiting), so no empty dark boxes appear down the page. (2) Desktop text shows the number beside the name as the spec says. Phones hide that copy because the dot sits right next to it. (3) Flow-map labels alternate above and below on phones so they don't overlap. (4) Illustrative card data: "45 min", "With · Your leadership team", plan priorities "Approvals routed in one system / One place for every document / Weekly scorecard for each team / Live view of orders and payments" with Weekly/Monthly measures, systems Approvals / Documents / Dashboard, "This quarter".
  - **Hook:** `?path=<0–1>`.
- **Planner check (2026-11-30):** `?path=0.45` and `1` (1440) and `0.3` (375) checked; the path, dots and cards work as specified. Judgement calls accepted. Polish note for later: an unlit card reads as a heavy grey slab (stage 3 at 0.45); a faint outline skeleton like §3's "Solution next" would be lighter. Not ticketed yet; waiting for the founder's review.
