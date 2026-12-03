# Status: StraViTech Website Prototype

**Read this first in every new session**, then `CLAUDE.md`, then the files listed under "Load for the current phase". **Two-session mode (D102):** the planner session follows `roles/planner.md`, the implementer `roles/implementer.md`; hand-over in `ops/build-queue.md`.

---

## Where we are
| | |
|---|---|
| **Current phase** | Dark rebuild, whole pages at a time (D117), one session doing plan + build with the founder reviewing the live page (D102 two-session loop on hold). Phases 1–4 complete (4.4 motion library still a paused draft) |
| **Current topic** | **How we work: two built versions awaiting the founder's choice (D140).** `/how-we-work2/` = first build (D137, D138) with only §2 swapped for the ring story; `/how-we-work/` = full v2 (D139: ring story, one living morph form across the areas, line-drawn stages, six filterable projects, night-building CTA). Both share §2. Dark Home complete for now (D119–D136) |
| **Next action** | Founder compares `/how-we-work/` and `/how-we-work2/` (desktop and phone) and says which version, or which sections of each, to keep; merge into one `/how-we-work/`, delete the other build, update `content/how-we-work.md` to match. Then the next page in sitemap order (one service page → Case studies / case study → About → Contact → the rest). Before each page: kick-off brief per CLAUDE.md, template in `docs/03-templates/`; change only what the founder asks for (whole-page rebuilds only when asked) |
| **Build status** | Approved (D88). Serve: `cd prototype-dark && python3 -m http.server 8766 --bind 0.0.0.0`; pages `/`, `/how-we-work/`, `/how-we-work2/` (see `prototype-dark/README.md`). How we work pages are generated: edit `tools/hww-template.html` + `tools/build_how.py` (v2) or `tools/hww2-template.html` + `tools/build_how2.py` (work2), then run the script. v1 light Home stays in `prototype/` (port 8765) |
| **Open on Home** | Client quotes are placeholders (D122, need client-approved wording); Why StraViTech reason 3 says "accountable for the results we commit to" (founder may soften); support duration after go-live unconfirmed; mobile and reduced-motion re-check of the dark Home after the D125–D136 changes |
| **Open on How we work** | Owner time per stage labels, single-system clients through all five stages, stage 1 output, areas touched per client project (all [confirm] in `content/how-we-work.md`); mock projects 4–6 to replace before launch |
| **Sign-off words** | "agreed" signs off a topic document · "approved" starts the build (D14) |
| **Last checkpoint** | 2026-12-02: How we work kickoff locked (D137), built (D138), rebuilt as v2 after founder review (D139), and the first build kept as `/how-we-work2/` with only §2 swapped (D140) |

**Load for the current phase:** `about-stravitech.md`, `decisions.md`, `research/reasoning-parameters.md`, `docs/01-foundation/voice-guide.md`, `positioning.md`, `reader-profile.md`, `pain-outcome-map.md`, `engagement-process.md`, `proof-inventory.md`, `cta-system.md`, `docs/02-search-ia/keyword-page-map.md`, `ia-spec.md`, the template for the page in progress in `docs/03-templates/` (Home: `home.md`) plus `faq-policy.md` and `seo-spec.md`, all of `docs/04-visual-motion/` (`scene-kit.md`, `brand-identity.md`, `visual-direction.md`, `shape-mark.md`, `animation-inventory.md`, `components.md`, `motion-library.md` paused draft), `research/ref-pattern-library.md`, `research/reading-behaviour.md`, `research/ref-motion-study.md`, `research/ref-oviron-peakime.md`, `research/team-animations/README.md`, `content/home.md`, `content/how-we-work.md` (describes v2; work2 differs in §3–12, see its header), `prototype-dark/README.md` (layout rules, review hooks), `decisions.md` D117–D139. Output: `content/<page>.md`, one block per section (Content · UI · Motion), built into `prototype/`.


---

## Roadmap
Status key: ☐ not started · ◐ in progress · ⏸ paused · ☑ signed off. Each topic's output goes to the path shown.

### Phase 1: Foundation → `docs/01-foundation/`
| # | Topic | Output file | Status |
|---|---|---|---|
| 1.1 | Capability model: the areas, their names, the shape visual | `capability-model.md` | ☑ |
| 1.2 | Positioning statement (word by word) + supporting truths | `positioning.md` | ☑ |
| 1.3 | Reader profile (internal) | `reader-profile.md` | ☑ |
| 1.4 | Pain → area → outcome map, "strong vs weak" per area | `pain-outcome-map.md` | ☑ |
| 1.5 | Engagement process (5 stages, fixed fields) | `engagement-process.md` | ☑ |
| 1.6 | Voice and tone guide | `voice-guide.md` | ☑ |
| 1.7 | Proof inventory + client questionnaire | `proof-inventory.md` | ☑ |
| 1.8 | CTA system (wording, WhatsApp, microcopy, form) | `cta-system.md` | ☑ |

### Phase 2: Search and information architecture → `docs/02-search-ia/`
| # | Topic | Output file | Status |
|---|---|---|---|
| 2.1 | Keyword evidence base (India workbook primary, global pass secondary) | `keyword-addendum.md` | ☑ |
| 2.2 | Clustering + keyword-to-page map | `keyword-page-map.md` | ☑ |
| 2.3 | Local intent without local positioning (moved before 2.2) | `local-intent.md` | ☑ |
| 2.4 | Full sitemap + URL scheme | `sitemap.md` | ☑ |
| 2.5 | Navigation, footer, internal-linking rules | `ia-spec.md` | ☑ |

### Phase 3: Page templates → `docs/03-templates/`
| # | Topic | Output file | Status |
|---|---|---|---|
| 3.1 | Home blueprint | `home.md` | ☑ |
| 3.2 | ~~Area hub template~~ → How we work page + Services index (D54) | `how-we-work.md` | ☑ |
| 3.3 | Service/system template | `service.md` | ☑ |
| 3.4 | Case study, Case studies index, About, Contact, location pages (full + light), Insights, thank-you, 404 | `other-pages.md` | ☑ |
| 3.5 | FAQ policy | `faq-policy.md` | ☑ |
| 3.6 | SEO spec per template | `seo-spec.md` | ☑ |

### Phase 4: Visual and motion system → `docs/04-visual-motion/`
| # | Topic | Output file | Status |
|---|---|---|---|
| 4.1 | Visual direction + design tokens | `brand-identity.md` + `visual-direction.md` | ☑ |
| 4.2 | The building and the four area emblems | `shape-mark.md` | ☑ |
| 4.3 | Animation inventory (what animates where) | `animation-inventory.md` | ☑ |
| 4.4 | Motion library (about 10 components, built from the inventory) | `motion-library.md` | ⏸ paused: draft kept, finalised during Phase 5 |
| 4.5 | Component inventory | `components.md` | ☑ |

### Phase 5 + 6: Section loop (D86) → `content/<page>.md` + `prototype/`
Foundation once → per section: content → UI → build → page review at the end of each page.

### Phase 5: Content, section by section → `content/<page>.md`
Home → How we work → one service page → Case studies/case study → About → Contact → remaining pages. Every section goes through the same three steps, and is signed off before the next:
1. **Content:** what the section says (copy, in the voice guide).
2. **UI:** how it is shown: layout pattern, which components (cards, carousel, tabs, diagram, plain text…), heading size, spacing, surface (white, tint or dark), mobile behaviour. Chosen from the Phase 4 system (`visual-direction.md`, `components.md`).
3. **Motion:** whether it moves at all; if it does, which motion piece (`motion-library.md`), and for stories a beat-by-beat storyboard (what appears, second by second, with captions).

### Phase 6: Prototype build (after a written "approved") → `prototype/`
6.1 architecture · 6.2 Home + How we work + one service page · 6.3 review (mobile 375px, reduced motion, no-JS, LCP, schema) · 6.4 remaining pages.

### Phase 7: Handoff to the final stack → `handoff/`
Copy per page, tokens, motion specs, SEO spec, schema templates, redirect map, launch checklist.

---

## Open questions
| # | Question | Resolve in |
|---|---|---|
| Q1 | ~~Capability model~~ closed (1.1 signed off; visual: D79) | — |
| Q2 | ~~Primary CTA wording~~ closed by D43 ("Schedule a free call") | — |
| Q3 | ~~Visual direction~~ closed by D71 (canvas) and D72 (story colours). Palette values and type: 4.1 in progress | 4.1 |
| Q4 | ~~Fractional COO/CFO, AI automation agency~~ closed by D53 | — |
| Q5 | Macro/micro view: placed as an outcome in 1.4 (D34); visual idea (company → one order) still to assess | 4.3 |
| Q7 | ~~Logo lockup~~ closed by D76 | — |
| Q8 | ~~Illustration style~~ closed by D77 | — |
| Q9 | ~~Visual for the method~~ closed by D79 (the building and four area emblems) | — |
| Q10 | ~~Brand film~~ closed by D81 (not on the website) | — |
| Q12 | Home §3 scene captions (written during the build, not yet reviewed) | §3 review |
| Q11 | Home hero: opening story card "Your business today" wording; "free" in short CTA labels; a larger Bulbule Enterprise logo; work done for Reform, U in sUccess, Bulbule Enterprise and Offertag | Home §3 onwards |
| Q6 | Founder facts needed during Phase 5 copy (asked page by page, before the section that uses them): stage 2 cost and durations, owner time per stage, growth-plan format, stage 5 tracking (`engagement-process.md` §4); support duration; who makes first contact; story before/after for S1–S10 and advisory work (`proof-inventory.md` §5); who confirms call times (`cta-system.md` §9); client work in CRM, ERP, automation, SEO or Google Business Profile (`keyword-page-map.md` §7); clients in Pune, Mumbai or Bengaluru and office opening days (`local-intent.md` §10); social profiles (`ia-spec.md` §9); the stravitech.in URL list for redirects (`sitemap.md` §4) | Before Phase 5 (URL list: Phase 7) |
| Q13 | AI-slop fix: canvas, display type, visuals, motion budget (4 decisions with recommendations) | `research/ai-slop/03-fix-plan.md` |

## Session log (one line per session)
- 2026-11-26 · S1: read all inputs; corrected the business understanding; researched Local Plus, EOS, Pronttera and CTA tone; wrote principles + roadmap; set the operating model and reasoning parameters (P1–P15); decided D1–D17.
- 2026-11-26/27 · S2: Phase 1 Foundation completed (1.1–1.8 signed off, D18–D45); global keyword pass drafted (2.1); founder feedback saved (no anchoring on passing ideas; positive invitations).
- 2026-11-27 · S3: Phase 2 completed (2.1–2.5 signed off, D46–D58): local-first search with a footer location layer (Pune, Mumbai, Bengaluru), no place names on the main site, conventional structure with no area pages, 16 service pages, sitemap, navigation and linking rules.
- 2026-11-27 · S4: Phase 3 completed (3.1–3.6 signed off, D59–D70): Home with the building-growth hero and testimonials, service template with problem → solution heroes, How we work + Services, other pages (blog-style case studies, About without people), FAQ pattern (search + StraViTech questions), SEO spec with brand search presence plan.
- 2026-11-27 · S5: Phase 4 complete (D71–D83): light site with dark story panels, grey → cyan → full colour stories, logo exports, palette, Sora + Inter, the name with cyan "Vi", flat front-elevation illustration with blueprint grid, the building and four area emblems (radar replaced), no video on the site, animation inventory, component inventory; 4.4 paused; pattern library saved from the team's reference deck.
- 2026-11-27/28 · S6: Phase 5 started; hero text kept in founder wording (D84) with category eyebrow (D85); process changed to the section loop (D86); §1 agreed and build approved (D87, D88); foundation and Home hero built and checked (desktop, 375 px, reduced motion, no JS).
- 2026-11-28 · S6 (cont.): hero opening reworked on the Local Plus mechanism (D89): centred large headline, 1.5 s hold, FLIP into a 6/6 split, buttons centred below.
- 2026-11-28 · S6 (cont.): hero buttons moved to the left column (D90); hero story made step by step with step cards, 27.5 s (D91).
- 2026-11-28 · S6 (cont.): hero sequence (D93): subline slides in, story, then buttons pop; "Growth" and "choice" in Cyan 600 (D94).
- 2026-11-28 · S6 (cont.): CTA renamed "Schedule a free consultation", subline 70% size + cyan, header jitter fixed, story replays on return (D95, D96).
- 2026-11-28 · S6 (cont.): attention principles 45–49 (D97); §2 "Trusted by" logo loop with eight clients (D98).
- 2026-11-28/30 · S7: motion research (Netguru, Pronttera, Local Plus, Ramp, Cal.com…) → `research/ref-motion-study.md`; team animation drafts studied (`research/team-animations/`); "site is the proof" (D100); §3 Signs agreed as a sticky stage with coded scenes (D101).
- 2026-11-30 · S7 (cont.): §3 built (sticky stage, four coded scenes, `css/signs.css`, `js/signs.js`); principle 50 added; two-session mode (planner / implementer, `roles/`, `ops/build-queue.md`, D102).
- 2026-11-30 · S8 (planner): §4 decided (own fix per area, Demand fix to §5, stacked card deck, D103–D104); scene kit visual standard after the founder found §3 raw (D105); §4 copy handed over (D106); tickets T3, T4.
- 2026-11-30 · S8 (cont.): T3 checked (T3.1 fixes queued); §5 decided: scroll-driven before → after of the Demand board, headline "Say yes to more of the demand you already have." (D107–D108); ticket T5.
- 2026-11-30 · S8 (cont.): T4 built and checked; Oviron and Peakime studied from code and scroll captures → `research/ref-oviron-peakime.md` (R1–R10 recommendations, awaiting the founder).
- 2026-11-30 · S8 (cont.): T5 built, then superseded: §3 rebuilt as Problems and solutions from the team's four videos, side by side (D110–D111); §4 heading (D112); outcome section removed (D113); ticket T6.
- 2026-11-30 · S8 (cont.): T6.1 checked; four-areas section removed from Home (D114, T7); §4 How we work (short) kickoff.
- 2026-11-30 · S8 (cont.): T7 built (four areas removed); §4 How we work (short) decided: filling path with live cards, H2 "It starts with a free conversation." (D115–D116); ticket T8.
- 2026-12-01 · S8 (cont.): founder put the planner/implementer loop on hold (D117); planning a whole dark Home rebuild.
- 2026-12-01 · S8 (cont.): dark Home built whole in `prototype-dark/` (GSAP + Lenis; hero terrain, pinned problem→solution stage, horizontal journey, stacking client cards, FAQ, CTA burst); checked at 1440 and 375.
- 2026-12-01 · S9: dark Home revised from founder review (D119–D124): v1 hero ported, autoplay problems/solutions, "What we do" removed, colour logos, looping how-we-work cards, project + testimonial cards (placeholder quotes), new Why StraViTech, animated logo mark in the CTA.
- 2026-12-01 · S9 (cont.): layout system for all screens (D125), Why StraViTech as expanding panels (D126), client project rail, bigger stage numbers, CTA mark reacts to the button and the scroll, CTA background (D127).
- 2026-12-01 · S9 (cont.): Why StraViTech settled on standard business reasons in a step-scroll stage with a morphing emblem (D132–D135); CTA mark pace raised (D136); checkpoint, next: remaining pages.
- 2026-12-01 · S10: How we work kickoff locked on the recommendations and built whole in `prototype-dark/how-we-work/` (blueprint hero with exploded view, pairing machine, area bar, sign flips, four live scenes, stage panel); checked at 1440 and 375 (D137, D138).
- 2026-12-01 · S10 (cont.): How we work v2 after founder review (D139): nothing reused from Home; ring story, one living morph form across the areas, single-line stage drawings, six filterable projects (three mock), night-building CTA with an opening door.
- 2026-12-01 · S10 (cont.): `/how-we-work2/` created: the first build with only §2 swapped for the ring story; `/how-we-work/` (v2) kept unchanged for comparison (D140).
- 2026-12-02 · S11: AI-slop research (8 parallel research passes, ≈450 sources): generic playbook in `~/design-playbook/` + skill `~/.claude/skills/ui-without-slop/`; StraViTech teardown, root causes and fix plan (4 founder decisions: canvas, display type, visuals, motion budget) in `research/ai-slop/`. No build or decision changes.
