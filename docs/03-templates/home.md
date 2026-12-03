# 3.1 Home Blueprint

**Status:** ☑ signed off ("agreed", 2026-11-27). Decisions: D59, D60, D61. Sections 2–10 are agreed at blueprint level; look and motion in Phase 4, content in Phase 5.
**Reader:** the founder or MD (D27). **Search target:** brand + "business growth consultant / consulting firm" (D56). No place names anywhere (D49).
**What this is:** the section order of the home page, the job of each section, where its content comes from, and how it behaves. **No copy.** All wording shown is a placeholder for meaning; copy is Phase 5. Visual style and motion are Phase 4 (each section names only its visual *job*).

---

## 1. The page in one view

```
┌──────────────────────────────────────────────────────────────┐
│ HEADER  Services ▾ · How we work · Case studies · About us · [Schedule a free call] │
├──────────────────────────────────────────────────────────────┤
│ 1  HERO            text centre → left · CTA + WhatsApp        │  Attention
│                    building grows through the 4 areas (D59)   │
├──────────────────────────────────────────────────────────────┤
│ 2  CLIENT NAMES    systems in use at: [names]                 │  Trust (early)
├──────────────────────────────────────────────────────────────┤
│ 3  PROBLEMS AND    4 pairs from the team's videos, problem    │  Recognition
│    SOLUTIONS       and solution side by side (D110, D111)     │  → Belief
├──────────────────────────────────────────────────────────────┤
│ 4  HOW WE WORK     5 stages, one line each; stage 1 is free   │  Safety
│                    → How we work                              │
├──────────────────────────────────────────────────────────────┤
│ 5  CASE STUDIES    2–3 problem stories (problem as title)     │  Trust
│                    → Case studies                             │
├──────────────────────────────────────────────────────────────┤
│ 6  WHY STRAVITECH  3 supporting truths                        │  Belief
├──────────────────────────────────────────────────────────────┤
│ 7  TESTIMONIALS    client quotes, swipeable row (D69)         │  Trust
├──────────────────────────────────────────────────────────────┤
│ 8  FAQ             6–8 home-only questions (schema)           │  Safety
├──────────────────────────────────────────────────────────────┤
│ 9  CTA BAND        hook heading · CTA · WhatsApp · microcopy  │  Action
│                    + "what happens next" (3 steps)            │
├──────────────────────────────────────────────────────────────┤
│ FOOTER  services · company · where we work · office · © Serving businesses worldwide │
└──────────────────────────────────────────────────────────────┘
```

The order follows the persuasion flow (principle 9): Attention → Trust → Recognition and belief (problem → solution) → Safety → Trust → Belief → Safety → Action. Client names come early because a new name needs credibility before the reader invests attention (Pronttera, EOS put proof right under the hero).

## 2. Sections

### 1. Hero (D59, D60)
| | |
|---|---|
| **Job** | Say, in one look, what the reader gets and what StraViTech does, and show the four areas making a business grow |
| **Text (left)** | Provisional founder wording (D60): "Growth does not happen by chance, it is by choice." / "It requires a structured system." / "We design and build it." (the third line in the accent style). Primary "Schedule a free call" + "Message us on WhatsApp" + microcopy (D43, D44). The first line is the page's only H1. The category ("business growth firm", D22) sits in the title tag and an eyebrow or the client-names label, not the H1 |
| **Opening motion** | The text is visible in the centre from the first frame, then slides left (≈1 s, transform only) as the animation fades in on the right. Reduced motion or no JS: the final layout straight away. Never fades in from invisible (protects LCP) |
| **Animation (right)** | Coded inline SVG in a flat illustration style. A silent story of up to 15 s (storyboard below). StraViTech's contribution is drawn in its cyan, so StraViTech is the catalyst without a logo. Captions "Vision · Direction", "Structure · Accountability", "Operations · Execution", "Presence · Visibility"; no numbers (areas are not steps, D7). The final frame shows all four captions together |
| **After the story** | **Plays once, then stays alive:** the finished building keeps gentle ambient motion (window lights, the lift, cars) with a small pause/replay control (WCAG 2.2.2) |
| **Mobile (375px)** | Text on top, animation below at full width, drawn simpler (fewer windows, bigger shapes), same captions. The text does not slide |
| **Rules** | No faces, no stress, no figures, no growth promise. `role="img"` with a full-sentence `aria-label`; inner parts `aria-hidden`; captions `data-nosnippet`. The finished frame ships in the HTML. No slider, no video |

**Storyboard (≤15 s)**
```
 ① 0–2s         ② 2–5s          ③ 5–8s           ④ 8–11s          ⑤ 11–13.5s       ⑥ 13.5–15s
 The business   Vision          Structure        Operations       Presence         All four
                · Direction     · Accountability · Execution      · Visibility     together
 a solid        cyan blueprint  steel frame      floors fill,     sign lights,     caption row of all
 4-floor        of the bigger   rises inside     lights on, lift  glass shines,    four; then ambient
 office         building draws  the blueprint    runs, work flows people arrive    motion continues
```
Visual design and exact motion: Phase 4 (4.3, 4.4).

### 2. Client names
| | |
|---|---|
| **Job** | Early proof that real businesses run on StraViTech's systems (truth 3) |
| **Content** | One short label (meaning: "systems in use at") + client names or logos: Krisha Mechatronics, Sara Optics, Marriotz, Dalal, and the others once their work is confirmed (D9) |
| **Rules** | Static row, not a marquee that cannot pause (principle 23). No industry labels (D29). Names link to their case study where one exists |

### 3. Problems and solutions (D110, D111)
| | |
|---|---|
| **Job** | The reader recognises a problem, then sees it solved |
| **Content** | Four problem → solution pairs taken only from the team's four videos (approvals, approval record, versions, access), shown side by side. Detail: `content/home.md` §3 |
| **Rules** | Calm, company-level wording (D33, D4); problems shown as situations, never staged as drama; illustrative figures only |

### 4. How we work (short)
| | |
|---|---|
| **Job** | Show the first step is small and safe; show a plan comes before any build |
| **Content** | The five stages, one line each (D36). Stage 1 marked as the free first conversation. Link to How we work |
| **Rules** | Same five stages, same names, everywhere (engagement-process rule 1) |

### 5. Case studies
| | |
|---|---|
| **Job** | Proof in depth: real problems solved |
| **Content** | 2–3 problem story cards (D41): problem as the title, client named inside, the area(s) touched, link to the story. Candidates S1, S4, S6 once facts are confirmed |
| **Rules** | No results claimed unless real and attributed (principle 12). Observations are never shown as case studies (D55) |

### 6. Why StraViTech
| | |
|---|---|
| **Job** | Belief: the reasons to choose StraViTech, each provable |
| **Content** | The supporting truths (D24): understand, plan, then build · a way of working plus a system in every area · systems in use at real clients |
| **Rules** | No "custom everything", no "no templates" (D25). No team-structure message (D8). No contrast with other vendors (D6) |

### 7. Testimonials (D69)
| | |
|---|---|
| **Job** | Clients confirm, in their own words, what "Why StraViTech" just claimed |
| **Content** | 3–6 approved client quotes, each short and specific about what changed; attribution: role and company (person's name only if the client agrees; no photos, in the spirit of D65); a link to the case study where one exists |
| **Format** | A row of quote cards: three visible on desktop, swipeable on mobile with the next card's edge showing; previous/next buttons and dots. **Never auto-rotates** (principle 23). CSS scroll-snap, works without JS |
| **Rules** | Real, client-approved quotes only, meaning never edited; no star ratings or Review schema (Google treats reviews a business publishes about itself as self-serving). Section hidden until at least 3 quotes are approved |

### 8. FAQ
| | |
|---|---|
| **Job** | Answer the owner's hesitations before they contact |
| **Content** | 6–8 questions unique to Home, answering the top hesitations: H1 no time, H2 will they understand my business, H3 a plan that goes nowhere (D30), plus what kind of businesses StraViTech works with and what the free call covers. Final list in 3.5 |
| **Rules** | Native `<details>`, answer in the first sentence, mirrored in FAQPage JSON-LD (principle 34). No question repeated on another page |

### 9. CTA band
| | |
|---|---|
| **Job** | Action, with safety beside it |
| **Content** | Positive hook heading (cta-system §2.2), primary + WhatsApp + microcopy, and the three "what happens next" steps (cta-system §3) |
| **Rules** | Upside only, never the reader's problem (founder rule). No urgency |

## 3. Page-wide rules
- **Length:** eleven sections (testimonials added, D69); each short. The page is a map of the site, not the whole story: depth lives on How we work, the service pages and the case studies.
- **Links out:** How we work (and its four anchors), all services via section 4, Case studies, About (from section 8 or the footer), contact (principle 38; `ia-spec.md` §6).
- **Mid-page CTAs:** one or two topic text links (e.g. after section 4), never full bands (cta-system §2.4).
- **Schema:** Organization `@id` (global), WebSite, ProfessionalService with the office address (`local-intent.md` §5), FAQPage.
- **Mobile (375px):** sections stack; section 4 becomes four stacked blocks (or a swipeable row with visible next-card edge, decided in 4.5); the sticky WhatsApp/call bar appears after the hero.
- **No JS needed** to read the page; motion only enhances (principles 26–28).

## 4. Open questions
None. The hero visual (Q1) is settled by D59; the hero text is provisional (D60) and is revisited in Phase 5.
