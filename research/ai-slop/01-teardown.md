# StraViTech teardown: why the dark build reads as AI-generated

**What was audited:** the dark Home (`prototype-dark/index.html`) and How we work v2 (`prototype-dark/how-we-work/`), at 1440×900 and 375×812, on 2026-12-02. Screenshots are in `shots/` (`home-*`, `how-*`, `m-home-0`). CSS was measured directly.
**Method:** the tell catalogue and scorecard in `~/design-playbook/02-tell-catalogue.md` and `09-review-scorecard.md`, plus a comparison with 51 consultancy sites (`~/design-playbook/research-notes/08-consultancy-landscape.md`).
**Status:** research only. Nothing in the build or in `decisions.md` has changed. Recommendations are in `03-fix-plan.md`.

---

## 1. Verdict in one paragraph
The pages are well built, the copy is mostly plain and specific, and several assets are genuinely StraViTech's own. The AI look comes from the **visual system around them**: near-black with one cyan accent and glow; Inter and Sora; a tracked eyebrow above every section; an accent-coloured word in every heading; rounded glowing cards that hold more rounded cards; software mock-ups as the main imagery on a consultancy site; and a dense layer of library-style motion. Each choice is defensible on its own. Together they match, almost exactly, a cluster that Anthropic's own frontend skill now lists as a named AI default ("near-black background with one bright acid accent") plus the "SaaS card kit". **Slop score: about 43 (band "Generated" starts at 11, where a page reads as AI at first glance).** That score means the pages need an identity decision. Spot fixes will not get them out of the band.

## 2. Measured facts from the CSS (`prototype-dark/css/*.css`)
| Measure | Count | What the brand rules say |
|---|---|---|
| `gradient(` | 113 | brand-identity §2.6.3: "no gradients except inside the logo" |
| `--glow` uses | 72 | (glow is not in the brand palette) |
| `rgba(18,165,201,…)` (cyan with alpha) | 110 | §2: "Cyan… used sparingly everywhere else" |
| cyan references in total | 291 | |
| `box-shadow` | 122 | |
| `backdrop-filter` (glass) | 10 | |
| `border-radius` declarations | 242, base token `--r: 18px` | |
| uppercase + wide tracking rules | 40 / 44 | |
| eyebrow labels on Home | 12 | |
| Canvas | `--bg: #040506` (near-black) | brand-identity §2: "the canvas is white and spacious, navy is the anchor"; D71: light site, dark story panels only |

**The build has drifted from the signed brand rules.** The brand-identity document (D73–D76) and D71 describe a white canvas with Navy 950 panels and almost no gradients, which is much closer to what credible consultancies use. D117 moved the build to black with cyan, and the effects layer grew from there.

## 3. Element by element

Weights: ●●● strong tell · ●● medium · ● weak. "Keep" marks things that are already StraViTech's own and work against the AI look.

### 3.1 Canvas and colour
| Seen | Weight | Why it reads as AI | Where |
|---|---|---|---|
| Permanent near-black `#040506` + one cyan accent | ●●● | The named 2026 cluster "near-black + one acid accent" (Anthropic skill v3; 20.3% of Show HN pages). Of 19 consultancies screenshotted, none uses near-black with neon. The one that comes closest, Strategic Gears (dark + cyan), reads as the most generic of the set (`shots/ref-strategicgears.png`) | every section |
| Glow on buttons, panel edges, numbers, emblem | ●●● | "Everything glows" is a named slop combination | hero panel, CTAs, Why emblem, stage cards |
| Gradients: on numerals (01, 02), panel washes, card fills | ●●● | Top measured tell (28%) | How we work cards, Why "01", client cards |
| Cyan-tinted grid and dot backgrounds in panels | ●● | Library background pattern; decoration where content should be | hero panel, Why stage, area scenes |

### 3.2 Typography
| Seen | Weight | Why | Where |
|---|---|---|---|
| Sora for headings | ●● | A "second-wave" AI font: one of the escapes from Inter that templates and models now default to | every heading |
| Inter for everything else | ●● | Default UI face (softened because it is body only) | body, nav, labels |
| Accent-coloured word(s) in nearly every headline ("Growth… choice", "conversation", "trust", "grow", "weekly", "payment") | ●● | The "highlight word" reflex. Anthropic's v3 skill bans "accenting a single word in a headline" | Home and How we work headings |
| Tracked all-caps eyebrow with a cyan dot above every section | ●●● | Vercel's design.md bans it as a "generated-design reflex"; Anthropic v3 lists it under "template chrome" | 12 on Home ("PROBLEMS AND SOLUTIONS", "HOW WE WORK", "WHY STRAVITECH", "THE IDEA"…) |
| Small caps labels everywhere inside cards ("TODAY", "WITH THE SYSTEM", "WHAT YOU MAY NOTICE", "STAGE", "YOUR TIME") | ●● | Mono/caps labels as costume | problem cards, stage cards |
| Giant numerals 01 / 04 with gradient fill in "Why" | ●● | Numbered markers where the content is not a sequence (reasons are not steps) | Why StraViTech |
| Outlined giant word ("Direction", "Execution") behind the scene | ● | Decorative type texture | How we work area scenes |

### 3.3 Layout and cards
| Seen | Weight | Why | Where |
|---|---|---|---|
| Same section skeleton: eyebrow → big two-line H2 → grey lede at the right → rounded panel(s) | ●●● | Every section has the same weight, so the page goes flat | all Home sections |
| One radius (18px) and a soft shadow on every box | ●● | The SaaS card kit | everywhere |
| Cards inside cards inside panels (panel → widget card → chip) | ●● | Containers standing in for hierarchy | Problems and solutions, client work |
| Bento cards on phones for Why | ●● | Bento without size encoding priority | Why (mobile) |
| Stacking client cards with a right-edge dot rail | ● | Library-style scroll effect | Client work |

### 3.4 Imagery and proof
| Seen | Weight | Why | Where |
|---|---|---|---|
| **Mock software screens are the main imagery** (approval routes, ledgers, invoices, listings, calendar, search) | ●●● | Baymard: abstract UI representations underperform. Hallmark and Impeccable gate "styled-div dashboards" and "hand-drawn browser chrome". For a consultancy it also signals a SaaS product, which StraViTech does not sell. No consultancy in the 51-site survey uses simulated software as the main visual for its advice | Problems and solutions, How we work cards, client work, stage cards |
| Fake browser chrome (three dots + `ledger.saraoptics.app`) | ●● | Gated as a tell by two tools | client cards |
| Status pills and a pulsing "Live" dot ("Pending · day 6", "Reminder sent automatically", "Live") | ●●● | "Decoration cosplaying as information" | problem cards |
| No photograph of a person, room, workshop or deliverable anywhere | ●●● | No evidence the firm exists; NN/g: real people get attention, decoration is ignored | whole site |
| Placeholder testimonials with initials avatars ("ME", "Director, Marriotz Electromech") | ●●● | Already flagged in D122 as placeholders; invented quotes are also a legal risk (FTC rule; ASCI in India) | client cards |
| "Trusted by" logo marquee | ●● | Says who, never why (softened: the clients are real) | Trusted by |
| **Keep:** real client names and logos | — | Real, specific proof. Make it richer, not removed | Trusted by, client work |
| **Keep:** mock data in the domain's own words ("Quotation #2417 · v4", "Busbar, copper × 8", "₹4,86,300", "Approved · Tue 11:05") | — | This is the craft principle P2 done right: data written by someone who knows the work | scenes |

### 3.5 Icons and emblems
| Seen | Weight | Why | Where |
|---|---|---|---|
| **Four-point sparkle star** as the Vision symbol | ●●● | The universal "AI / magic" glyph (✦) | How we work, Vision scene |
| Icon tiles in rounded squares next to every label | ●● | Icon chip reflex | area tags, stage widgets |
| **Keep:** the building and its four area emblems (D79) | — | An owned visual for the method, like the EOS wheel. It is the strongest anti-AI asset the site has | hero, How we work |
| **Keep:** the logo mark redrawn for animation (D124) | — | Motion from the brand's own geometry | CTA |

### 3.6 Motion
| Seen | Weight | Why | Where |
|---|---|---|---|
| Canvas dot terrain behind the hero | ●●● | Particle/terrain canvas is a named template effect | hero |
| SplitText reveals on headings, word-lighting, scramble-type effects available | ●● | Text animation on most headings | Home |
| Infinite logo marquee | ●● | Seen constantly, says little | Trusted by |
| Lenis smooth scroll + pinned stages + horizontal journey + stacking cards + step-locked "Why" (scroll is captured) | ●● + ●● | Smooth scroll and scroll-jacking; Thoughtworks Radar flags Lenis for accessibility. "On its way out… It's slow" | Home |
| Many autoplay loops at once (problem stories, card widgets, emblem, CTA gear) | ●● | Twelve small motion moments instead of one signature moment | Home |
| **Keep:** the building story in the hero, and motion that shows a real process changing (problem → solution) | — | Motion that explains something true about the business. This is the right idea; it is diluted by the rest | hero, Problems and solutions |

### 3.7 Copy
| Seen | Weight | Why | Where |
|---|---|---|---|
| H1 "Growth does not happen by chance, it is by choice." | ●●● | A negative-parallelism construction ("not X, it is Y"), among the most recognised AI-writing signs. It also conflicts with CLAUDE.md "never position by negation". It is the founder's own wording (D60, D84), so it is flagged here, not rewritten | hero |
| "It requires a structured system. We design and build it." | ● | Fine; plain | hero |
| Generic section heads ("Questions, answered.", "Why businesses trust StraViTech.") | ● | Could belong to any firm | FAQ, Why |
| **Keep:** FAQ answers, stage fields ("What it is / What you do / What you receive / What happens next"), "Pick a time that suits you. We confirm within 24 hours." | — | Specific, plain, checkable | FAQ, How we work |

### 3.8 Header and chrome
| Seen | Weight | Why |
|---|---|---|
| Logo left, four links, glowing cyan pill CTA right | ●● | The template header |
| Pause buttons on loops | — | Good accessibility; keep |

## 4. The score
| Group | Points |
|---|---|
| Colour and effects (near-black + cyan, glow, gradients, grid backgrounds, glass) | 8 |
| Typography (Sora, Inter, accent words, eyebrows, caps labels, gradient numerals) | 7 |
| Layout and cards (uniform skeleton, radius/shadow kit, nested cards, bento) | 4.5 |
| Imagery and proof (mock UI as imagery, browser chrome, status pills, no photos, placeholder quotes, marquee) | 11 |
| Icons (sparkle star, icon tiles) | 3 |
| Motion (terrain canvas, text reveals, marquee, smooth scroll and scroll lock, loop count) | 7 |
| Copy (negation H1, generic heads) | 2.5 |
| **Total** (some tells overlap, so read it as an order of magnitude) | **≈ 43** (ship bar: ≤ 2) |

**Authorship tests:**
1. Logo swap: **fails.** With the logo covered, the Home page could be an approvals SaaS, a fintech or a dev-tools launch page.
2. Founder test: passes for most body copy. The H1 is the founder's.
3. Similar prompt ("dark modern homepage for a business consulting firm"): **fails.** A fresh model produces near-black, cyan, glow, Sora/Inter, eyebrows and dashboard cards.
4. Evidence (something only StraViTech has): **partial.** Real client names and logos, and the building emblem, yes. No people, places or real work artefacts.
5. Signature (one memorable element): **unclear.** The building, the problem stories, the logo gear and the morphing emblem all compete.
6. Removal (would anyone miss each surface, glow, label, pill?): **fails** for most glows, eyebrows, chips and grid backgrounds.

## 5. What StraViTech already owns (build on these)
1. **The building and the four area emblems** (D79). An ownable method visual is exactly what crafted firms have (EOS wheel, OC&C's bracket frame). It should become *the* signature, with everything else quiet around it.
2. **Real clients** (Krisha, Marriotz Electromech, Sara Optics, Offertag, Reform, Dalal). Real names are the proof AI cannot fake. They need real quotes, real outcomes and, ideally, real photographs.
3. **Domain-true mock data**, where software is genuinely the deliverable (Operations systems StraViTech builds).
4. **A real method with fixed fields** (five stages: what it is, what you do, what you receive, what happens next). That is an artefact. It can be shown as a document, not as an app.
5. **Plain, specific copy** in most of the body and FAQ, written to the voice guide.
6. **Signed brand rules that already point the right way** (D71 light canvas with navy panels; "no gradients except inside the logo"; "cyan sparingly").
