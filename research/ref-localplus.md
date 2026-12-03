# Reference Teardown: Local Plus (localplus.co)

Reference only: we take principles from it, never copy it. Researched 2026-11-26 from the raw HTML and CSS of seven pages (home, 3 services, an industry page, a city page, a blog post).

## Positioning in one line
An AI-SEO agency for local businesses. The outcome comes first ("Be the #1 Business AI Recommends."), and every page demonstrates the promise with a live UI mock instead of describing it.

## Stack
- Astro 6 static output. Per-component scoped CSS (BEM-style, no Tailwind) and tiny per-component JS modules. No React, no animation library.
- Fonts are self-hosted: Inter (UI), **Instrument Serif Italic** for accent words only, Geist (wordmark). Metric-matched fallback faces prevent layout shift.
- Tokens: deep green `#1F4D3A`, terracotta accent `#D4683A`, warm cream background `#F7F2EA`, card `#FFFDF7`, radius 20px, 1200px container, fluid type steps (h1 32/40/56, h2 28/32/40, section padding 48/64/96).

## Page templates
**Service page** (identical structure across all three):
1. Hero: pill label, two-line H1 with a serif-italic accent, one-sentence subline, primary and ghost CTA, avatar proof row, page-specific animated visual.
2. "What you'll get from our [exact keyword]." Six H3 deliverable tiles, each with a mini animation.
3. Three alternating "deep dives": a question H2, a paragraph, then ✓ bullets or 4 steps, with an animated media panel. Layouts alternate left and right.
4. "Related Resources" aside: about 7 typed links ("Guide: …", "Article: …", case study).
5. Booking (shared component, page-specific H2).
6. Pricing (identical on every page).
7. Testimonials (identical).
8. FAQ (shared heading "Questions Owners Actually Ask.", page-specific questions).
9. Final CTA (identical).

**Industry page:** breadcrumb → hero → audience grid → definition ("What is X for Y?") → journey → 4 question sections → case study → process → booking → FAQ → strip of other industries → CTA.

**City page:** thin. Breadcrumb → hero → 3 rows → booking → FAQ (city name in every question) → strip of other cities → CTA.

About 50% of each page is shared shell.

## SEO mechanics
- Self-referencing absolute canonical; `max-snippet:-1`; full OG and Twitter tags (but one generic OG image site-wide).
- A global JSON-LD `@graph`: Organization (`@id`, legalName, areaServed, ContactPoint, founder Person with LinkedIn) plus WebSite on every page. Each page adds a minimal **Service** block referencing the Organization `@id`. Industry pages add `audience`; city pages add `areaServed: City`; industry and city pages add BreadcrumbList; posts use Article with author and dates.
- **FAQ:** native `<details>/<summary>` (no JS, all answers in the HTML, first item open). Mirrored exactly in FAQPage JSON-LD. 4–7 questions per page (12 on home). No question repeats across pages. Questions are keyword- and objection-led (what it is, what's included, how long, how it differs, cost, synonym variants), with the direct answer in sentence one.
- AI-crawler friendly: robots.txt explicitly allows GPTBot, ClaudeBot, PerplexityBot, Google-Extended and others, and points to a curated **/llms.txt** index.
- Sitemap of 66 URLs (16 city, 12 industry, 11 blog, 10 case studies, 6 services).
- Internal linking: a mega-menu of about 49 links, a footer of about 46, plus page-specific "Related Resources", breadcrumbs and sibling strips. Anchors are descriptive and typed.

## Animation mechanics (the key finding)
- All mocks are **server-rendered HTML/CSS with inline SVG**. No video, canvas, Lottie or GSAP. 317 `@keyframes`, with only transform, opacity, translate and scale animated.
- **One 1 KB "live" primitive:** an IntersectionObserver sets `data-live` on a mock only while it is ≥35–60% visible, the tab is visible, the user allows motion and the page is not printing. It is removed otherwise, so mocks pause off-screen. CSS does the rest (`.x[data-live] .part{animation:…}`).
- **"One timeline, many tracks":** every part of a mock shares one loop length (usually 12s), and the choreography lives in keyframe percentages, so the parts stay in sync without JS. Tile grids get a staggered spotlight via `--tile-i × --tile-slot` calc delays.
- **Multi-scene mocks:** a small setTimeout state machine writes `data-step` onto the root, and CSS reacts. Extra variants sit in `<template>` until needed. Off-screen, mocks finish their animations and snap to a clean frame.
- The hero is a scroll-pinned section with an rAF loop writing a `--hx-p` progress variable, plus `@property`-registered sub-progress values. It starts after first paint + 1.2 s, has a visible pause button, and falls back to a static frame if JS doesn't report ready within 4 s.
- **Accessibility and SEO of mocks:** the root is `role="img"` with a full-sentence `aria-label` ("Illustrative example, not client results"); inner parts are `aria-hidden`; `data-nosnippet` keeps fake mock text out of Google snippets; the HTML ships the finished state; reduced motion is handled globally, per component and in JS; forced-colors is supported; `@container` queries make mocks adapt to their panel.

## Copy patterns
- Short, outcome-led H1 with the punchline in serif italic. H2s end with a full stop and are often search-shaped questions. H3 tiles are 3–5 word concrete deliverables.
- Claims are hedged honestly ("Google makes the final decision").
- Primary CTA repeated about 4 times per page; the secondary CTA jumps to an in-page booking section with a page-specific heading.

## Principles worth adopting
1. Mocks as semantic HTML/CSS + SVG, driven by one tiny in-view primitive; CSS owns motion.
2. Shared loop length per mock; percentages for choreography; calc-based stagger.
3. Ship the finished frame in HTML; never a blank state.
4. Mocks are accessible (role="img", aria-label, pause, reduced motion) and kept out of snippets.
5. One strict service template; industry and location templates are variations of it.
6. Page-unique FAQs in `<details>`, mirrored in JSON-LD, answer first.
7. A global Organization `@id` graph plus per-page Service and Breadcrumb.
8. AI-crawler access (robots.txt allowances, llms.txt).
9. A token-based design system; serif italic reserved for accent words; self-hosted fonts with metric fallbacks.
10. A contextual "Related" block per page linking guides and case studies.

## Avoid
- Too much identical boilerplate per page, and thin location pages (doorway risk).
- Hundreds of one-off keyframes; build a small library of reusable motion components instead.
- One generic OG image; missing `lastmod`.
- An expensive scroll-pinned rAF hero unless it truly earns its cost.

---

## Location targeting (researched 2026-11-27, live site via WebFetch)
Meta descriptions, canonicals and JSON-LD on these pages could not be verified (markdown fetch only).

- **No place names on main pages.** Home title "AI SEO Agency for Local Businesses | Localplus"; service page title "Local SEO Services, Built for the AI Era | Localplus". No city, state or country in any home or service title, H1 or body. The header navigation has no location links.
- **Footer only.** Every page carries a footer block "Need Help With a Specific Area or Industry?" with six city chips (New York, NY … Philadelphia, PA) and "Browse all areas", plus "© Localplus, Serving US & UK". The Resources column also links "Service areas".
- **Index page** `/ai-seo` ("AI SEO for Local Businesses, City by City."): a flat card grid of 15 US cities with a one-paragraph intro and a booking block. Thin.
- **City pages** `/ai-seo/{city}` (15, all US; no UK city despite "Serving US & UK"). Title "AI SEO Agency in New York for Small Local Businesses"; H1 "Own the Answer New York Gets From AI."; H2s: agency-in-city, map pack across the city's districts, reviews, booking, FAQ, "AI SEO, City by City" strip. About 600–700 words of city copy: neighbourhood names, a census figure with source link, the city name in headings and FAQ questions. **No office in any of these cities** (the team is Copenhagen-based, per llms.txt). Breadcrumb "Service areas / {City}".
- **Templated:** New York and Los Angeles share section order, CTA blocks, pricing sentence and mock-ups with only place names swapped. Inbound links come from the footer, the index and sibling-city strips only.
- **llms.txt** lists the index and 6 of the 15 cities.
- **Lesson:** the structure (neutral main site, location layer reached from the footer, browseable index, sibling links) is sound. The execution (swapped-name templates, no local substance) is what Google's doorway policy describes ("substantially similar pages", "pages targeted at specific regions or cities that funnel users to one page"). A domain with Local Plus's links can carry that risk; a new domain with DR 0 should not copy it.
