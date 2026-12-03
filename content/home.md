# Home (`/`): Page Copy

**Status:** ◐ in progress. §1–§4 built. Next to plan: §5 Case studies (client facts needed). Sections 5–9 not started.
**Template:** `docs/03-templates/home.md` (D59–D61). **Reader:** the founder or MD (D27). **No place names anywhere** (D49).
**How to read this file:** one block per section, each in three parts: **Content** (the words), **UI** (how it is shown, from `visual-direction.md` and `components.md`), **Motion** (whether it moves and how, from `animation-inventory.md` and `motion-library.md`). Text in `[brackets]` is still open.

---

## Page head (draft, settled with section 1)

| Item | Draft |
|---|---|
| **Title tag** (≤ 60–65 characters shown) | StraViTech \| Business Growth Consulting, Software and Marketing |
| **Meta description** (≤ 155) | StraViTech plans and builds the systems established businesses grow on: strategy, structure, operations and digital presence. Schedule a free consultation. |
| **H1** | The hero headline (below) |
| **Schema** | Organization, WebSite, ProfessionalService, FAQPage (`seo-spec.md` §3) |

---

## 1. Hero

### Content

| Element | Copy | Notes |
|---|---|---|
| **Eyebrow** | Business growth firm | The category (D22), so a first-time visitor knows what StraViTech is in one look (D85) |
| **Headline (H1)** | Growth does not happen by chance, it is by choice. | Founder wording (D60, confirmed by D84). The page's only H1 |
| **Subline, line 1** | It requires a structured system. | Lede style |
| **Subline, line 2 (accent)** | We design and build it. | Accent style (see UI). This is the core claim (D23) in its shortest form |
| **Primary button** | Schedule a free consultation | D43. Leads to the contact form |
| **Secondary button** | Message us on WhatsApp | D44. Pre-filled message: "Hi StraViTech, I'd like to schedule a free consultation about my business." |
| **Microcopy** (under the buttons) | Pick a time that suits you. We confirm within 24 hours. | D44, D15 |
| **Story captions** | Step cards: Your business today [confirm] · Vision → Direction · Structure → Accountability · Operations → Execution · Presence → Visibility, each with its area descriptor (D19). Final frame: Direction + Accountability + Execution + Visibility → Growth, area names small above each term | D59, D91, D92. Never numbered (D7) |
| **Story label** (screen readers, `aria-label`) | A business grows, one area at a time. It starts as an established office building. Vision brings direction: a cyan blueprint of a bigger building is drawn. Structure brings accountability: a steel frame rises inside it. Operations bring execution: the floors fill and light up as work moves through them. Presence brings visibility: the sign lights up and people arrive. The finished building stands complete: direction, accountability, execution and visibility, together, lead to growth. | Full sentences; inner parts `aria-hidden`; captions `data-nosnippet` |
| **Control labels** | Pause story · Replay story · Play story | Visible icon, text label for screen readers |

**Voice check (`voice-guide.md` §3.9):** headline about the result, not "we" ✔ · lines ≤ 12 words ✔ · no banned words or structures ✔ · negation set-up in the H1 accepted as a founder override (D60, D84) · size-, sector- and location-neutral ✔ · British spelling, sentence case ✔.

### UI

```
DESKTOP (≥ 960 px)
① opening (0–1.5 s)                         ② final layout (buttons appear after the story)
┌──────────────────────────────────────┐    ┌──────────────────────────────────────┐
│                                      │    │ BUSINESS GROWTH FIRM  ┌────────────┐ │
│  Growth does not happen by chance,   │ →  │ Growth does not       │ story      │ │
│          it is by choice.            │    │ happen by chance,     │ panel      │ │
│                                      │    │ it is by choice.      │            │ │
│                                      │    │ It requires a …       │            │ │
│                                      │    │ We design and build it└────────────┘ │
│                                      │    │ [Schedule a free consultation] [◯ WhatsApp]  │
│                                      │    │ Pick a time that suits you. …        │
└──────────────────────────────────────┘    └──────────────────────────────────────┘
 headline alone, centred                       text 6 cols (buttons under the subline) · panel 6 cols

PHONE (375 px): eyebrow · headline (3 lines) · subline · stacked buttons · microcopy · story panel
```

| Item | Spec |
|---|---|
| **Surface** | Light (white) section; the story sits in a **Navy 950 story panel** (C30) with the blueprint grid (D71, D77). Not a full dark hero |
| **Layout** | Desktop: the hero fills the first screen (viewport height minus the header). Text 6 columns, story panel 6, vertically centred; the buttons and microcopy sit **in the left column under the subline**. Phones: text, buttons, then the panel |
| **Eyebrow** | `--text-label` (Inter 600, uppercase, +0.08em), Grey 600 |
| **Headline** | Sora 600, Navy 800, with **"Growth" and "choice" in Cyan 600** (`#0E93B4`, the cyan for large display words on light, D94), tracking −0.03em, line height 1.04. Final layout: three lines ("Growth does not / happen by chance, / it is by choice."), sized so the longest line fills the text column (up to 64 px). Opening state: two lines, centred, sized to the page width (up to 112 px), tracking −0.035em. Phones: 34 → 48 px |
| **Subline** | **70% of the headline size**, Sora, line height 1.2 (D95). Line 1 Sora 500, Navy 800. Line 2 "We design and build it." Sora 600 in **Cyan 600**, the same cyan as "choice" (D94), with a short Cyan 500 line (2 px, 64 px wide) drawn under it |
| **Buttons** | C9 primary (Navy 800) and secondary (navy outline, single-colour WhatsApp glyph). Desktop: large size (56 px high), side by side in the left column under the subline; hidden during the opening and the story, then they grow from their centres (H1). Phones: stacked full width under the subline |
| **Microcopy** | `--text-small`, Grey 600, under the buttons |
| **Story panel** | Aspect 4:3 desktop and phone. Building in flat front elevation (D77). Captions sit along the panel's foot: four slots in fixed order (Vision · Structure · Operations · Presence), `--text-label`, each with a small cyan dot; a slot is dim until its beat, then lights and **stays lit**, so the final frame shows all four. Layout: two rows of two (tablet and desktop; one row from 1440 px), one per line on phones |
| **Control** | One 44 × 44 px button inside the panel, lower right (top right on phones, clear of the captions): Pause / Play / Replay (M5) |
| **Finished frame in HTML** | The panel ships with the finished building and all four captions lit (no JS, reduced motion, print) |
| **Mobile sticky bar** | Appears only after the hero leaves the screen (G5) |

### Motion

**H1 Hero sequence (desktop, D89, D93).** A guided flow, one thing at a time:

| Time | What happens |
|---|---|
| 0.0 s | The headline stands alone, large and centred on two lines ("Growth" and "choice" in cyan). It is the LCP element, never faded |
| 1.5 s | It moves and scales into the left column over 1.0 s (FLIP, transform only, `--ease-in-out`) |
| 2.5 s | "Business growth firm" fades in above it |
| 2.6 s | "It requires a structured system." slides in from the left (24 px, 600 ms) |
| 2.8 s | "We design and build it." slides in after it; the cyan line draws under it at 3.2 s |
| 3.3 s | The story panel fades in (600 ms) |
| 3.6 s | The building story starts (H2) |
| ≈ 32 s | When the story ends, the two buttons **grow from their own centres** (scale 0 → 1, 450 ms, no bounce, the second 100 ms after the first); the microcopy fades in after them |

**The buttons appear earlier** the moment the visitor moves on: scrolls more than 80 px, presses the story's pause button, or reaches them with the keyboard (they stay focusable while hidden). Their space is kept from the start, so nothing shifts. The header's "Schedule a free consultation" stays visible throughout.

**Phones (D93):** no centred opening; buttons visible from the start, under the text. The two subline lines slide in from the left (0.3 s, 0.45 s), then the cyan line draws. **Reduced motion and no JS:** the final layout at once, buttons visible. Built in `prototype/js/hero.js`.

**H2 Building story (desktop, 28.5 s, plays once, step by step, D91, D92).** M5 Story timeline. The story introduces **one area at a time**: a step card in the caption area names the step ("Vision → Direction" plus the area's fixed descriptor, D19), then the drawing for that area plays, then it holds so the reader takes it in. Colours follow D72: the existing building in story greys, everything StraViTech adds in cyan, the result in Navy 800, Soft Tint and Cyan 300 with cyan accents. Starts after the hero opening settles (D89).

| Time | Step card (caption area) | What the drawing does |
|---|---|---|
| 0.0–3.0 s | **Your business today** [confirm wording] | The established four-floor building fades in, in story greys; at 1.5 s one window light changes, so it reads as occupied |
| 3.0–8.6 s | **Vision → Direction** · Where the business is going, and the targets that get it there | 3.8 s a cyan dimension line rises beside the building · 4.2–6.4 s a dashed cyan outline of the taller, wider building draws around it, node dots at its corners · 6.4 s dimension ticks mark the new height (no numbers) · hold |
| 8.6–14.4 s | **Structure → Accountability** · Who owns what, who decides, how leadership reviews progress | 9.3 s steel columns rise from the ground, one after another · 10.5 s beams set in floor by floor; the existing floors sit inside the new frame · 12.2 s one cyan diagonal brace locks in · 12.6 s the blueprint fades to a faint trace · hold |
| 14.4–20.4 s | **Operations → Execution** · How work, documents, approvals and money move | 15.0 s the floors fill bottom to top and the old grey building hands over to them; the lift shaft appears · 16.6 s windows light floor by floor · 17.4 s the lift runs up · 18.2 s cyan dots move along the floors: work moving through the business · hold |
| 20.4–26.0 s | **Presence → Visibility** · How the market finds, judges and contacts the business | 21.1 s the roof sign appears and lights in cyan (no text, no logo) · 22.1 s a soft light passes across the glass · 22.5 s two or three people walk in towards the entrance · hold |
| 26.0–28.5 s | **The sum** (D92) | The caption area builds the equation term by term: **Direction + Accountability + Execution + Visibility**, each with its area name small above it, then **→ Growth** on its own line in Cyan 300 |
| 28.5 s → | | Ambient (M6) until paused or off screen: window lights change, the lift moves, a person walks past |

**Step card style:** area name and outcome word in Sora 600 (18 → 22 px), the area name white, the arrow and outcome in Cyan 300; the descriptor below in small text. One card at a time, each rising in and fading out within its step; the caption area keeps one height throughout. The finished frame (no JS, reduced motion) shows the full sum: Direction + Accountability + Execution + Visibility → Growth.

**H2m Building story (phone, about 23 s).** The same timeline at 0.8×. Simpler drawing: one wide window per bay, one walking figure fewer, no glass light.

**Replay on return (D96):** once played, if the panel leaves the screen completely (the reader has scrolled a section away) and later comes back into view, the story starts again from the beginning. Small scrolls that keep any part of it on screen do not restart it, and a story the reader paused stays paused.

**Rules (all from 4.3 / 4.4):** pauses off screen and in a hidden tab; Pause/Replay control throughout (WCAG 2.2.2); transform and opacity only, plus M2 stroke drawing on small paths; silent; reduced motion shows the finished frame with a Play button; inline SVG + CSS ≤ 60 KB (about 27 KB).

### Decisions for section 1
- **D84:** headline and subline stay in the founder's wording (Q5.1-a, option A).
- **D85:** the category "Business growth firm" shows as an eyebrow above the H1 (Q5.1-b, option A).

### Facts still needed (not blocking section 1)
- None for the hero. Before section 2: client names and logo files (SVG preferred).

---

### Build notes (prototype)
- Files: `prototype/index.html` (§1 markup), `prototype/css/home.css` (hero layout and story timeline), shared foundation in `prototype/css/tokens.css`, `base.css`, `components.css`, `prototype/js/motion.js`, `site.js`.
- The building SVG is generated by `prototype/tools/build_hero_story.py` (edit timings there, then run it). Story SVG: about 25 KB (budget 60 KB).
- Phones use the same timeline at 0.8× (12 s) with one wide window per bay, one walking figure fewer and no glass band.

## 2. Client names: "Trusted by" (D98)

**One point (principle 45):** real businesses run on what StraViTech built. Scan-layer proof: names and logos, no sentences.

### Content
| Element | Copy | Notes |
|---|---|---|
| **Label** (H2, label style) | Trusted by | Founder wording (D98) |
| **Clients** (in this order) | Krisha Mechatronics · Marriotz (MEEP: Marriotz Electromech & Engineering Projects) · Sara Optics · Offertag · Reform (Business & Financial Services) · Dalal · U in sUccess · Bulbule Enterprise | All eight, permission granted (D9). No industry labels (D29). Each links to its case study once one exists |
| **Alt text** | The client's name as they write it | Sara Optics and Dalal supply icons only, so their names are set in type beside the icon (the text is the name; the icon is decorative) |
| **Row label** (screen readers) | Client logos. Focus or hover to pause. | The row itself is focusable |

### UI
| Item | Spec |
|---|---|
| **Place** | Directly under the hero, white surface, `--space-7` above and `--space-8` below |
| **Label** | Centred, Sora 600, 1.3 rem, Navy 800: the same style and size as the header name (D99) |
| **Logos** | In their own colours (D99). Heights set per logo for equal visual weight (base 34 px phone, 40 px desktop). Files in `prototype/img/clients/` prepared for a light background: white or black backgrounds removed, white lettering (Reform, Marriotz) set in Navy 800, trimmed, WebP at 2× |
| **Loop** | One row across the container, edges fading out (mask), seamless endless loop |
| **No JS / reduced motion** | A still, centred, wrapping row showing all eight |

### Motion
- **Endless loop** at 36 px/s, leftwards. It **eases** to a stop and back (no jerks).
- **Pauses** on mouse hover, on press-and-hold (touch), on keyboard focus (the row itself is focusable), and when off screen or the tab is hidden. No pause button (D99).
- **Drag and swipe:** mouse drag or touch swipe moves the row; on release it keeps the fling speed and glides back to its normal speed. A drag never triggers a click. Vertical page scrolling on phones stays native.
- Built in `prototype/js/logos.js`.

### Facts still needed
- A larger Bulbule Enterprise logo (the file supplied is 115 × 36 px and looks soft on high-resolution screens).
- What was built for Reform, U in sUccess, Bulbule Enterprise and Offertag (for case studies, proof inventory §5).

## 3. Problems and solutions (D110, D111)

**One point (principle 45):** the reader sees a problem they recognise play out, then sees the same thing working once the system is in place. Problem and solution sit side by side.

**Source (D110):** the problems and solutions come **only** from the team's four videos (`research/team-animations/`: v2 approvals problem, v1 approvals solution, v4 documents problem, v3 documents solution). Nothing outside them. Rebuilt as coded scenes, never embedded video (D81); calm, company-level wording (D33, D4): no "Sir, please approve", no pen drives or cupboards.

### Content
| Element | Copy | Notes |
|---|---|---|
| **H2** | Problems you may be facing, and how they get solved. | Heading chain → §4 "It starts with a free conversation." |
| **Lede** | Each one as it happens today, then as it works once the system is in place. | |
| **Panel labels** | The problem · The solution | Small label chips on each panel |

**The four pairs** (numbered 01–04; these are problems, not areas, so numbers are fine):

| # | Problem (title · line) | From | Solution (title · line) | From |
|---|---|---|---|---|
| **01** | **Approvals wait in four places.** Requests arrive by email, chat, call and in person, and sit until someone chases them. | v2 beats 1–5 | **Every approval is routed and reminded.** Raised once, sent to the right person in order, with an automatic reminder when it stalls. | v1 beats 1–5 |
| **02** | **No one can say who approved what.** Decisions made on calls and in passing leave no trace to check later. | v2 beats 6–7 | **Every decision leaves a record.** Each step is logged with a name and a time, and the week's approvals are visible to management. | v1 beats 3–7 |
| **03** | **Every file has four versions.** Documents live in email, chats, laptops and shared drives, and no one is sure which copy is final. | v4 beats 1–3 | **One place, one version.** Every document in one system, with its history and the latest version marked. | v3 beats 1–3 |
| **04** | **Sensitive files are open to anyone, and slow to find.** Pricing and drawings reach people who should not see them, and a search takes minutes. | v4 beats 4–5 | **Access by role, found in seconds.** Each role sees what it should, every opening is logged, and search finds the file at once. | v3 beats 4–5 |

**Scene captions** (one per beat, in each panel's caption bar):

| # | Problem panel captions | Solution panel captions |
|---|---|---|
| 01 | Unread for three days. · Seen, no reply. · Agreed on a call, then gone. · Pending, day six. | Raised once. · Routed in order. · Reminder sent automatically. · Approved in one day. |
| 02 | Who approved the vendor payment in January? · No record, no reminder, no view. | Every step logged. · Visible to management, every week. |
| 03 | One file, six places. · Four copies. Which one is final? | Everything in one place. · One version, always the latest. |
| 04 | Open to anyone with the link. · Minutes lost on every search. | Access by role. · Every opening logged. · Found in seconds. |

**Scene labels** (screen readers): one full sentence per pair describing the problem and then the solution, e.g. "A purchase request arrives by email, chat, call and in person and stays pending for six days; then the same request is raised once, routed through four approvers with an automatic reminder, and approved in a day." Inner parts `aria-hidden`, `data-nosnippet`.

### UI
```
DESKTOP (≥ 960 px), Soft Tint section; the stage sticks while the four pairs pass (~1 screen of scroll per pair)
 Problems you may be facing,                  Each one as it happens today, then as it
 and how they get solved.                     works once the system is in place.
┌──────────────────────────────────────────────────────────────────────────────┐
│  01 Approvals ▬▬▬   02 Approval record   03 Versions   04 Access             │ pair strip + progress
│  Approvals wait in four places.     →     Every approval is routed and reminded.│ pair titles
│ ┌──────────────────────────────┐ (→) ┌──────────────────────────────┐        │
│ │ THE PROBLEM          (grey)  │     │ THE SOLUTION         (cyan)  │        │
│ │  grey scene plays first      │     │  waits dim, then plays       │        │
│ │ ▬▬▭▭ Unread for three days.  │     │ ▭▭▭▭ Solution next           │        │
│ └──────────────────────────────┘     └──────────────────────────────┘        │
└──────────────────────────────────────────────────────────────────────────────┘
PHONE (375 px): per pair: number + problem title · problem panel · arrow · solution title · solution panel
```

| Item | Spec |
|---|---|
| **Surface** | Soft Tint section; both panels are scene-kit panels (`docs/04-visual-motion/scene-kit.md`), Navy 950 |
| **Mechanism** | **Sticky split stage.** The section is about 100vh + 4 × 100vh tall; the stage (pair strip, pair titles, two panels) is `position: sticky` under the header. A reading position (as in §3 before) decides the active pair: pair 1 for the first quarter of the run, pair 2 for the second… Scroll speed is never changed; nothing is hijacked. Clicking a pair in the strip scrolls to it |
| **Pair strip** | Four items "01 Approvals · 02 Approval record · 03 Versions · 04 Access" (Inter 600, 14 px); active item Navy 800 with a Cyan 500 underline that fills over the pair's run; the others Grey 600 |
| **Pair titles** | Above the panels, one line each side: problem title in Sora 600 22 px Navy 800; solution title the same size, with a small cyan arrow between them. Titles swap with the pair (word-rise, scene kit §5) |
| **Problem panel** (left, 6 columns) | Scene-kit panel, §3 look: story greys, off-white cards, no cyan. Label chip "The problem" (grey) top-left |
| **Solution panel** (right, 6 columns) | Scene-kit panel, §4 look: white cards, Cyan the only accent, faint cyan glow in the panel's lower right. Label chip "The solution" (Cyan 300 on white 10%) top-left. **Before its turn** it shows a dim skeleton of the solution (cards as outlines at 30%) with the caption "Solution next" |
| **Seam node** | A 44 px circle on the seam between the panels, Navy 950 with a white 15% ring and an arrow icon; it fills cyan at the hand-over |
| **Control** | One Pause / Play / Replay button for the stage (caption bar of the solution panel); pauses both panels |
| **Phones** | No sticking. Each pair stacks: number and problem title · problem panel · seam node (rotated to point down) · solution title · solution panel. The problem plays when its panel is on screen; the solution starts after the problem ends if it is on screen, otherwise when it scrolls into view |
| **No JS / reduced motion** | Four rows, each the two panels side by side (stacked on phones) in their **final frames**; strip and titles static |

### Motion (per pair, about 13 s, starts when the pair becomes active)
| Time | What happens |
|---|---|
| 0.0 s | New pair: the previous pair's panels close with an **iris** (circle from the centre, 0.6 s, `cubic-bezier(.76,0,.24,1)`) and the new ones open the same way; the solution panel opens into its dim skeleton |
| 0.4–6.0 s | **The problem plays** in the left panel, beat by beat (below), caption bar advancing |
| 6.0 s | **Hand-over:** the seam node fills cyan and pulses once; a cyan line runs from the node into the solution panel (400 ms); the skeleton brightens |
| 6.4–12.6 s | **The solution plays** in the right panel, beat by beat |
| 12.6 s → | Both panels hold their final frames, so the reader can compare them side by side |

If the reader moves on before the hand-over, the next pair starts; scrolling back to a pair replays it from 0 (D96). Phones use the same beats.

**Beats per pair** (reuse what is already built where noted):

| # | Problem panel beats | Solution panel beats |
|---|---|---|
| 01 | *Reuse the current §3 Decisions scene, shortened to 5.6 s:* four channel cards around the "Your desk" card: Email "Unread · today → 3 days"; Chat two bubbles "Seen 11:02", "Seen 16:40"; Call "Go ahead, approve it." blurs away, "No record"; In person "Fine, go ahead." blurs away; the request ticket's day-dots fill to "Pending · day 6" | *Reuse the §4 Structure scene's first part, 6.2 s:* the request card fills itself (Purchase request · for Accounts · raised by Stores · Mon 10:05) and the pointer taps Submit · the chain draws (Manager → Department head → Accounts → Owner) and ticks land in turn · Accounts "Pending 4 h" → bell "Reminder sent" → tick · the ticket turns white: "Approved · Tue 11:05 · 1 day" |
| 02 | A question card rises in the centre: "Who approved the vendor payment in January?"; around it three small cards land one by one, each greying out: **No record** (a blank log with a dashed outline) · **No reminder** (a calendar with "0 reminders sent") · **No view** (a status card blurred behind frosted glass) | A **History** card with a lock icon fills line by line ("Submitted · Stores · Mon 10:05", "Approved · Manager · Mon 11:20" …) · then a dashboard card "This week, in the system" rises beside it: Requests tracked 42/42 · Decisions logged 42/42 · Reminders sent 5 · Status: Live (a small pulsing dot) — figures marked illustrative, `data-nosnippet` |
| 03 | *Reuse the current §3 Versions scene:* "Quotation #2417" splits to email, chat, laptop and shared drive; four names (Quotation_final.xlsx, Quotation_FINAL_new.xlsx, Quotation_final_v2.xlsx, Quotation final (corrected).pdf); "Which one is final?" settles in the centre | The four file cards fly into one **document hub** card ("All documents · one system", a file count rolling up to 1,284) · the quotation opens with a version rail v1 · v2 · v3 · **v4** (cyan dot, "Latest") · *reuse §4 Operations beat 2 for the rail* |
| 04 | A "Confidential" folder card (salaries, pricing, drawings) marked "Open to all"; four people chips light up around it with an eye icon: Intern · Vendor · Former employee · Anyone with the link · then a search card with a timer ring running 0 → 45 min, the result list still empty | The folder locks (lock icon closes); role chips: Sales head ✓ · Accounts ✓ · Production ✕ (neutral, not red) · Owner ✓ · a log line slides in "Accounts opened Quotation #2417 · 10:42" · a search bar types "quotation 2417" → "1 result · 0.4 s", the result card highlights in cyan |

**Rules:** scene kit (D105) throughout; transform, opacity, filter and stroke only; stop off screen and in a hidden tab; final frames ship in the HTML; illustrative figures only, never claims (principle 12).

### Decisions for section 3
- **D110:** problems and solutions only from the team's four videos; four pairs.
- **D111:** sticky split stage, problem first, then the solution, timed per pair, side by side.

## 4. How we work, short (D115, D116)

**One point (principle 45):** working with StraViTech starts with one free conversation, and a plan made for the business comes before anything is built.

### Content
| Element | Copy | Notes |
|---|---|---|
| **H2** | It starts with a free conversation. | D116. Heading chain: "Problems you may be facing, and how they get solved." → "It starts with a free conversation." "free" is the section's one highlight: Cyan 600 (principle 49) |
| **Lede** | Then a plan made for your business, and only then the build. | Supporting truth 1 (understand, plan, then build) |
| **Link** (after the path) | See how we work → `/how-we-work/` | Text link with arrow |

**The five stages** (names fixed everywhere, D36; never renamed):

| # | Stage | Tag | Line |
|---|---|---|---|
| 1 | **Understand the business** | Free | A first conversation about where the business is going and what is holding it back. |
| 2 | **Identify the gaps** | — | Time inside the business, seeing how work really happens, including the systems you already use. |
| 3 | **Build the growth plan** | — | A plan made for your business: what to fix first, and how progress will be measured. |
| 4 | **Put the plan into action** | — | We build the systems and ways of working, and train your team to use them. |
| 5 | **Measure and improve** | — | Progress tracked against the goals in the plan, with support after go-live. |

Stages are numbered 01–05 (they are steps, so numbers belong; D7 forbids numbers only for areas).

**Card labels** (screen readers, one sentence each, `role="img"`, inner parts `aria-hidden`, `data-nosnippet`):
1. A consultation card shows a free first conversation booked, with a time confirmed.
2. A map of how work flows through the business, with three gaps marked.
3. A growth plan document whose priorities sort into order, each with a measure.
4. Three systems switch to live and the team is marked as trained.
5. A progress line rises towards its goal, with a weekly review marked done.

### UI
```
DESKTOP (≥ 960 px), white section
        It starts with a free conversation.
   Then a plan made for your business, and only then the build.

        01 ●━━ Understand the business  [FREE]        ┌──────────────────────┐
           ┃   A first conversation about …            │ live card (stage 1)  │
           ┃                                           └──────────────────────┘
 ┌──────────────────────┐            ●━━ 02 Identify the gaps
 │ live card (stage 2)  │            ┃   Time inside the business …
 └──────────────────────┘            ┃
        03 ○   Build the growth plan …                 [card]
           ┆   (the line fills in cyan as you scroll; a dot lights when reached)
        …                                   See how we work →
PHONE (375 px): line on the left edge; each stage: number + name + tag + line, its card full width under it
```

| Item | Spec |
|---|---|
| **Surface** | White section (after §3 on Soft Tint) |
| **Header** | Centred. H2 Sora 600 Navy 800 display size, "free" in Cyan 600; lede 20 px Grey 600 |
| **Mechanism** | **Filling path** (D115). A vertical line runs down the centre of the section (desktop) through five stage dots. The line fills in Cyan 500 as you scroll (progress through the path: 0 when the first dot reaches 70% of the screen, 1 when the last dot does); each dot lights the moment the fill reaches it. Stages alternate: text on one side of the line, its live card on the other (1: text left, card right; 2: card left, text right; and so on). Scroll speed is never changed; nothing sticks |
| **Line** | 2 px, Line colour as the track; the fill Cyan 500 with a soft glow (`0 0 12px rgba(18,165,201,.35)`) |
| **Dots** | 40 px circles with the stage number (Inter 600, 14 px). Not reached: white with a 2 px Line ring, number Grey 600. Reached: Navy 800 fill, white number, a cyan ring pulse once (300 ms) |
| **Stage text** | Number + name in Sora 600 24 px Navy 800; the "Free" tag (stage 1 only) as a chip, Cyan 600 text on Cyan 500 at 12%, beside the name; the line in 17 px Ink, max 42 characters per line. Text fades from 40% to full strength as its dot lights |
| **Live cards** | Scene-kit mock cards (white, radius 14, layered shadow, glyph tile, chips; `docs/04-visual-motion/scene-kit.md` §3) on a soft Navy 950 **mini panel** (radius 20, padding 24, the panel light and grid from the scene kit), width about 5 columns. Cyan is the accent (this is the solution side of the story) |
| **Link** | Centred under the path: "See how we work →" |
| **Phones** | Line on the left edge (24 px in), dots on it; each stage's text beside the line and its card full width under the text; the fill works the same way |
| **No JS / reduced motion** | Line fully filled, all dots lit, all cards in their final frames |

### Motion
**Path:** the fill follows scroll (scrubbed both ways). A stage's card **plays once when its dot lights**, about 3–4 s, then holds; scrolling back above a dot unlights it, and the card replays when the dot lights again (D96 spirit).

| Stage | Card beats (≈ 3.5 s each, illustrative data only) |
|---|---|
| **01 Understand** | A "Free consultation" card (calendar glyph tile): the time row fills ("Thu · 11:00"), then a chip lands "Confirmed within 24 hours" with a cyan tick. *Matches the real promise (D15)* |
| **02 Identify the gaps** | A small flow map: five nodes (Enquiry → Quote → Approval → Delivery → Invoice) connected by lines drawing left to right; three links show a small "Gap" marker that pulses once, then turns into a cyan dot ("noted") |
| **03 Build the plan** | A "Growth plan" document card: four priority rows arrive out of order, then **re-sort** (FLIP) into 1–4; each gains a small measure chip ("Weekly", "Monthly") |
| **04 Put into action** | Three system rows (Approvals · Documents · Dashboard) flip from "In build" (grey chip) to "Live" (cyan chip) one after another; then a "Team trained" row gains a tick |
| **05 Measure and improve** | A small chart card: a dashed goal line, and a progress line drawing up towards it; a "Weekly review · done" chip lands with a tick. No numbers on the axis (no claims, principle 12) |

**Rules:** transform, opacity and stroke only; one shared progress value drives the line and dots; cards pause off screen; final frames ship in the HTML; reduced motion shows everything finished.

### Decisions for section 4
- **D115:** filling path with a live card per stage.
- **D116:** H2 "It starts with a free conversation." with the lede; stage lines as drafted.

## 5–9. Not started
Order: 5 case studies · 6 why StraViTech · 7 testimonials · 8 FAQ · 9 CTA band.

---
## Dark rebuild (2026-12-01): where the live copy is
The dark Home in `prototype-dark/index.html` is the current source for Home copy. Changes from the blocks above: no "What we do" statement (D121); client work = project + testimonial cards, quotes are UI placeholders (D122); **Why StraViTech** (D132): H2 "Why businesses trust StraViTech." · lede "A partner that understands the business, plans with you and stays accountable until the results show." · Business-first thinking · Strategy and execution together · Ownership and accountability · Measurable progress (body lines in the HTML); CTA band with the animated mark (D124).
