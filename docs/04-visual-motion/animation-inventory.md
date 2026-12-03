# 4.3 Animation Inventory

**Status:** ☑ signed off ("agreed", 2026-11-27). Decisions: D81, D82.
**What this is:** every element that moves on the site: where it is, what it explains, what starts it, how long it runs, and what shows when motion is off. The reusable motion pieces these need are defined next, in `motion-library.md` (4.4). Visual style: `visual-direction.md`, `shape-mark.md`.

---

## 1. Rules for everything that moves

1. **Motion explains or guides; it never decorates** (principle 24). If an animation doesn't help the reader understand or find something, it is cut.
2. **The finished frame is in the HTML.** With JavaScript off, every story shows its final, complete frame (principle 28).
3. **One in-view switch** starts and pauses all motion: it runs only while the element is on screen, the tab is visible, the reader allows motion, and the page isn't printing (principle 26).
4. **Reduced motion** (the reader's system setting): stories show their final frame with all captions; a **Play** button lets the reader watch on request. Reveals and slides become instant.
5. **Anything that moves for longer than 5 seconds has pause and replay** (WCAG 2.2.2). Nothing auto-rotates or scrolls on its own (principle 23).
6. **Transform and opacity only,** so motion never slows the page or shifts layout (principle 39). The page's main text (LCP) is visible from the first frame.
7. **Silent.** No sound anywhere on the site.

## 2. Site-wide (every page)

| # | Element | What moves | Trigger | Duration | Reduced motion |
|---|---|---|---|---|---|
| G1 | Section content | Headings, cards and blocks fade in and rise slightly (12 px), once | Enters view | 400 ms, cards staggered 60 ms | Shown at once |
| G2 | Header | Gains a hairline border and a faint shadow after the page scrolls. Its height never changes (a changing sticky header makes the page jump) | Scroll past 8 px | 200 ms | Instant |
| G3 | Services menu (desktop) | Opens with a short fade and 4 px drop | Hover with intent delay, click, or keyboard | 180 ms | Instant |
| G4 | Mobile menu | Slides in; area groups open as an accordion | Tap | 220 ms | Instant |
| G5 | Mobile sticky bar | Slides up once the hero has scrolled away; hides over the CTA band and footer | Scroll | 200 ms | Instant |
| G6 | Buttons and links | Colour change; arrow on text links nudges 2 px | Hover, focus | 150 ms | Colour only |
| G7 | FAQ answers | Chevron turns; answer fades in | Open/close | 200 ms | Instant |
| G8 | CTA band | Static, on the blueprint grid (D77) | — | — | — |

G1 never applies to the hero text (it must show from the first frame) or to content above the fold on load.

## 3. Home

| # | Element | What moves | Trigger | Duration | Loop | Reduced motion / no JS |
|---|---|---|---|---|---|---|
| H1 | Hero text | Appears centred, then slides left to make room for the story (D59) | Page load | ≈ 1 s | Once | Starts in its final place on the left |
| H2 | **Hero building story** (D59) | Established building → Vision: cyan blueprint of the bigger building ("Vision · Direction") → Structure: frame rises ("Structure · Accountability") → Operations: floors fill, lights on, work flows ("Operations · Execution") → Presence: sign lights, people arrive ("Presence · Visibility") → all four captions together | Page load (in view) | ≤ 15 s | **Once**, then gentle ambient motion: a few windows change light, a person or two walks by, at a slow pace | Final frame: the finished building with all four captions; Play button |
| H2m | Hero story on phones | Same beats, fewer details, placed below the text | As H2 | ≤ 12 s | As H2 | As H2 |
| H3 | Client names (D98) | Endless logo loop, eases to a stop and back; pauses on hover, focus, off screen and with its button; drag and swipe with momentum | In view | 36 px/s | Endless (pausable) | Still, wrapping row |
| H4 | Signs | G1 reveal | In view | — | — | — |
| H5 | Four areas | Each block's large emblem: its cyan element draws in, staggered across the four | In view | 600 ms each, 120 ms apart | Once | Drawn |
| H6 | The outcome | The finished building, small and still, beside the line | — | — | — | — |
| H7 | Testimonials (D69) | Swipeable row of quote cards; buttons and dots move one card; never moves by itself | Swipe, button, dot, keyboard | 300 ms | — | Instant jump |
| H8 | Case study cards | Border darkens; arrow nudges | Hover, focus | 150 ms | — | Colour only |

**Hero story beat timing (working):** established building 0–2 s · Vision 2–5 s · Structure 5–8 s · Operations 8–11 s · Presence 11–13.5 s · all four 13.5–15 s. Captions use the label style "Label · outcome word", no numbers.

## 4. How we work and Services

| # | Element | What moves | Trigger | Duration | Reduced motion |
|---|---|---|---|---|---|
| W1 | Hero: the finished building with its four parts labelled (D64) | Labels fade in one by one | Page load | 4 × 200 ms | Shown at once |
| W2 | Sticky area tabs | Active underline slides to the current area; the tab's small emblem shows its cyan element | Scroll position, tap | 200 ms | Instant |
| W3 | Area block stills (blueprint, frame, floors, sign) | Cyan element draws in, once | In view | 600 ms | Drawn |
| W4 | Five stages | A navy line draws along the stages as they come into view; each stage card reveals (G1). Stage 1 "free" tag is static | In view | 800 ms line | Line drawn |
| W5 | Your time | One bar per stage grows to its relative length (no numbers, D31) | In view | 600 ms, staggered | Bars at full length |
| W6 | Services page group headings | Large emblems: cyan element draws in | In view | 600 ms | Drawn |

## 5. Service pages (16, one template, D62–D63)

| # | Element | What moves | Trigger | Duration | Loop | Reduced motion / no JS |
|---|---|---|---|---|---|---|
| S1 | **Problem → solution story** in the hero | 3–4 beats: the situation in story greys (calm) → StraViTech's change arrives in cyan → the system or way of working in action → the result | Page load (in view) | 10–12 s | **Once**, then rests on the result | Final frame (the result); Play button |
| S1-sys | System pages (9) | The system is a **live HTML mock** on a light card: records line up, an approval routes, a figure updates | — | — | — | — |
| S1-con | Consulting pages (3) | A flat-elevation illustration of the way of working (for example, a target cascading into quarters, roles snapping into a frame) | — | — | — | — |
| S1-pre | Presence pages (digital marketing, website, SEO, Google Business Profile) | A business going from unseen to seen: a listing appears, a search result rises, people arrive | — | — | — | — |
| S2 | "Part of {area}" | Large emblem: cyan element draws in | In view | 600 ms | Once | Drawn |
| S3 | Other sections | G1 reveals only | — | — | — | — |

The 16 stories are built from **shared parts** (the same mock card, figures, building pieces and cyan "change" effects), so each story is a new arrangement, not a new animation from scratch. Each story is storyboarded with its page in Phase 5, before it is built.

## 6. Other pages

| Page | Motion |
|---|---|
| Case studies (index and articles) | G1 only; area emblem tags are static |
| About us | G1 only |
| Contact | Form states: field focus, inline validation messages, a short loading state on send, then the success state (restating the 24-hour reply, D15) |
| Thank you, locations, Insights, legal, 404 | G1 only |

## 7. Video

**No video on the website** (D81). The site's story is told by the coded animations above. StraViTech's 43-second brand film is used on social channels (LinkedIn, Instagram, YouTube, WhatsApp) and in presentations, not on the site.
