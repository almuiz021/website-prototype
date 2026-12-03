# Extracted Principles: What We Will Hold Ourselves To

Synthesised from the Local Plus, EOS and Pronttera teardowns, the competitive research, the persuasion logic doc, the SEO workbook and the CTA research. These are **principles, not designs to copy**. Each one is tagged with where it came from. Items marked ⚖ need a founder decision.

---

## A. Positioning and story
1. **Lead with the outcome the buyer wants**, in one short line. The company name and "we" never headline. (EOS, Pronttera, Persuasion)
2. **State it directly.** No "not X" positioning. Contrast pairs ("revenue, not clicks") are a separate device; use them rarely, if at all. ⚖ (Founder rule; Pronttera)
3. **Reframe many symptoms into a few root causes.** "The issues you see are symptoms of a few areas" is the bridge from recognition to belief. (EOS, Persuasion stage 4)
4. **A layered model:** outcome (growth) → capability areas → named deliverables and systems → engagement process. Per D54 the areas are not pages: they are shown on How we work and as the Services groups. (EOS, adapted)
5. **An ownable visual for the method.** The building and its four area emblems (D79, `docs/04-visual-motion/shape-mark.md`) play the role of the EOS wheel and recur across the site. (EOS, founder idea)
6. **Pains are framed at the level of the reader's company**: leadership alignment, strategy reaching execution, decision bottlenecks, cash visibility, systems that don't scale. Never small-shop chaos. (Founder correction)
7. **Headline the business state a system creates** ("one figure everyone trusts"), name the system in the subhead, and keep tech further down. (Pronttera)
8. **"What strong looks like / what weak looks like" per area.** A self-diagnosis without fear or negativity. (EOS)

## B. Persuasion flow (every page is the journey in miniature)
9. Attention → Recognition → (calm) Cost → Reframe → Belief → Trust → Safety → Action. Each section answers one silent question. (Persuasion logic)
10. **Working memory is about 4 items.** The method has 4–6 parts and stays identical on every page. (Persuasion, EOS)
11. **Named deliverables beat promises**: concrete handover lists. (Pronttera "Deliverables, not decks", Persuasion stage 5)
12. **Depth of proof over volume:** a few detailed client stories with a spec sheet, numbered approach, real screens and measured results. Every number attributed; no targets shown as results. (Pronttera, EOS mistakes, Persuasion stage 6)
13. **Safety next to action:** what happens after contact, in 3 steps; no obligation; a reply time we can keep. (EOS risk reversal, CTA research)

## C. Language and tone
14. Short declaratives (heroes ≤ ~12 words, body sentences ≤ ~20). Rhythmic fragments allowed. Second person. Headings may end with a full stop. (EOS, Pronttera, Local Plus)
15. Executive plain English: precise nouns, no jargon in headlines, terms defined where used. No AI-slop vocabulary. (All)
16. Aspiration in present-tense, concrete statements ("Every decision has an owner."). (EOS)
17. Implicitly global: no city, country or currency anchoring in copy; the location appears only in address contexts. (Founder)
18. Honest hedging where outcomes depend on others ("Google makes the final decision"). Never "No.1", never unsourced statistics. (Local Plus, Persuasion)

## D. Page patterns and uniformity
19. **One strict template per page type** (service/system, area hub, case study), built from shared components, so pages read as a method. (Local Plus, Pronttera, EOS)
20. **Service/system page skeleton (candidate):** hero with an outcome H1 and a live visual → who it's for / signs → what changes (strong vs weak, or problem → solution animation) → what's included (deliverable tiles) → how it's delivered (fixed fields per stage) → where it sits in the model (link to the area) → client work → page-specific FAQ → contextual CTA → related links. To be finalised in discussion.
21. **Delivery stages use fixed fields:** what it is / what you do / what you receive / what happens next. (EOS process page)
22. **Keep shared boilerplate small** (doorway and duplicate risk). Page-specific copy must dominate each page. (Local Plus mistake)
23. **No auto-rotating hero sliders, no marquees that can't pause, no unfinished visuals.** (Pronttera mistake, accessibility)

## E. Animation system
24. **Animations explain one idea each**, usually as a 3–4 beat story. They are never decoration. (Founder, Local Plus)
25. **Built as semantic HTML/CSS + inline SVG**, not video, so they are sharp, light and restylable with tokens. (Local Plus)
26. **One tiny in-view primitive** toggles `data-live` (visible + tab visible + motion allowed + not printing). CSS owns all motion and mocks pause off-screen. (Local Plus)
27. **One loop length per mock**, choreographed with keyframe percentages; calc-based stagger for grids; a small `data-step` state machine for multi-scene stories. (Local Plus)
28. **Ship the finished frame in HTML.** If JS fails, the static frame shows. (Local Plus)
29. **Accessible by default:** root `role="img"` with a full-sentence `aria-label`, inner parts `aria-hidden`, a pause control on long loops, global reduced-motion support, forced-colors support. `data-nosnippet` on illustrative mock text. (Local Plus)
30. **A small reusable motion library** (about 10 components), not hundreds of one-off keyframes. (Local Plus mistake)
31. ✔ **Visual language of the stories (D72):** situation in muted greys → StraViTech's change in cyan → result in full colour, on dark navy story panels inside a light site (D71). Palette: `docs/04-visual-motion/brand-identity.md`.

## F. SEO and technical
32. **Complete HTML before JS** (server-rendered or static); a self-referencing canonical; one H1 per page carrying that page's intent; unique title and meta. (SEO workbook audit, all refs)
33. **One search intent per page; no cannibalisation.** Build-intent modifiers ("custom", "development", "services", "company") for system pages, because generic product terms return SaaS. Buyer words in titles and H1s; framework words in the story. (SEO workbook)
34. **Page-unique FAQs** in native `<details>`, answer in the first sentence, mirrored in FAQPage JSON-LD (useful for AI answers even where rich results no longer show). Questions answer cost, timeline, differences, ownership, risk and adoption. (Local Plus, Pronttera, EOS)
35. **Global JSON-LD `@graph`:** Organization `@id` on every page; per-page Service referencing it; BreadcrumbList on nested pages; Article on posts (author → Organization; no Person, D65); ProfessionalService/LocalBusiness with consistent name, address and phone on Home and Contact. (Local Plus, EOS)
36. **AI-crawler access:** robots.txt allows GPTBot, ClaudeBot, PerplexityBot and others; a curated `/llms.txt`; `max-snippet:-1`, `max-image-preview:large`. (Local Plus)
37. **Hygiene the references got wrong:** an OG image per page, `og:type=article` on posts, `lastmod` in the sitemap, real 404s, no "0+" counters in raw HTML, no internal names in og:title. (EOS, Pronttera, Local Plus mistakes)
38. **Internal linking:** each page linked from at least 2 others; descriptive typed anchors; a contextual "Related" block; area ↔ system cross-links. (All)
39. **Performance:** mobile LCP ≤ 2.5 s; self-hosted fonts with metric fallbacks; transform/opacity-only animation; lazy media; inline SVG icons. (SEO audit, Local Plus)
40. ✔ Resolved in Phase 2 (D46–D52): local first, then India, then global; location layer behind the footer. *Original note:* **Keyword research is India-only.** Run a global or national-neutral pass before the sitemap is final; decide how local intent (Pune/PCMC) is captured without local positioning (Google Business Profile, footer, possibly one location page).

## G. Conversion
41. **Only two actions:** contact form and WhatsApp. One primary wording site-wide; contextual text links mid-page; a full CTA band at the end of every page. (Founder, CTA research)
42. **Tone:** calm, peer-to-peer, direct. No urgency. ("No free in buttons" superseded by D43: the primary button is "Schedule a free consultation", D95.) Reassurance microcopy under the button. (CTA research)
43. **WhatsApp stays secondary in the visual hierarchy;** on mobile, a sticky bar split into WhatsApp and Contact; a neutral pre-filled message. (CTA research)
44. **Short form** (name, work email, company, what you'd like to discuss), with "what happens next" beside it and a success state that restates the reply time. (CTA research, Persuasion stage 7)

## H. Attention and emphasis (D97, from `research/reading-behaviour.md`)
People glance, then scan headings and first words; few read word by word (about 20% of words read; stay-or-leave decided in about 10 s; 57% of viewing time on the first screen).
45. **One point per section.** Before writing a section, state its one point in a sentence. Anything that does not serve it is cut or moved to a deeper page.
46. **The heading carries the point.** A reader who sees only the heading gets it; the body supports it and is never needed to understand it.
47. **The heading chain tells the story.** Read top to bottom, a page's H2s alone give the whole argument.
48. **Front-load.** The first two words of every heading, card title and link carry the meaning.
49. **Emphasis budget.** At most one highlighted element per section; at most two cyan words in a heading; bold almost never in body text. If everything is special, nothing is.

## I. The site is the proof (D100)
50. **The website is StraViTech's proof that it builds the best websites.** No plain static card grids or lists: every section is motion-led (scroll stories, sticky stages, live coded scenes that show the situation rather than describe it), built from studied references (`research/ref-motion-study.md`) and within the guardrails: page scrolls normally (no scroll-jacking), finished frame without JS or with reduced motion, pause for anything longer than 5 s, transform and opacity only, LCP unaffected.
