# 4.5 Component Inventory

**Status:** ☑ signed off ("agreed", 2026-11-27). Decision: D83.
**What this is:** the set of building blocks every page is made from. Phase 5 picks from this list for each section (content → UI → motion); nothing is invented page by page (principle 19). Each component is built on the tokens in `visual-direction.md` and `brand-identity.md`, moves only as `animation-inventory.md` and `motion-library.md` allow, and draws mock and diagram ideas from `research/ref-pattern-library.md`.

**Rules for every component**
1. **Complete HTML first:** each works without JavaScript; script only enhances (principle 32).
2. **Accessible:** real buttons and links, visible focus (Teal 700 ring), keyboard use, WCAG AA contrast, touch targets ≥ 44 px.
3. **Mobile-first:** designed at 375 px, then widened.
4. **One job each.** If two components do the same job, one is removed.

---

## 1. Page frame (on every page)

| # | Component | What it is | Key rules |
|---|---|---|---|
| C1 | **Header** | Logo lockup (mark + name, D76) · Services ▾ · How we work · Case studies · About us · primary button | Sticky; compacts with a hairline on scroll (M11). No WhatsApp, no place names (`ia-spec.md` §1) |
| C2 | **Services menu** | Four columns by area: emblem (small) + label + descriptor, then its services; "All services" and "How the four areas work together" at the foot | "Services" is a real link to `/services/`; the panel opens on hover, focus or click; Esc closes (`ia-spec.md` §2) |
| C3 | **Mobile menu** | Full-height panel; Services expands to the four areas, each to its services; primary button at the end | Accordion (M8); focus kept inside while open |
| C4 | **Mobile sticky bar** | Two halves: WhatsApp · Schedule a call | Appears after the hero, hides over the CTA band and footer (M11); phones only |
| C5 | **Footer** | Name (white, cyan "Vi") + tagline + primary button · all services in four groups · company links · Where we work chips · office details · © and serving line · social · Privacy, Terms | Navy 950; mobile: service groups collapse (`ia-spec.md` §4) |
| C6 | **Breadcrumbs** | Home › Section › Page | Below top level only; BreadcrumbList schema (`ia-spec.md` §5) |
| C7 | **Skip link** | "Skip to content", first focusable element | Visible on focus |
| C8 | **Consent notice** | A small bar for analytics consent, if the chosen analytics needs it | Plain choices (accept / decline), no dark patterns; decided with the analytics plan in Phase 6 |

## 2. Actions

| # | Component | What it is | Key rules |
|---|---|---|---|
| C9 | **Buttons** | **Primary** (Navy 800, white text): "Schedule a free call" · **Secondary** (navy outline): "Message us on WhatsApp", single-colour WhatsApp glyph · **Text link** with arrow, named by topic | One primary per view; radius 10 px; WhatsApp always secondary (`cta-system.md` §2) |
| C10 | **CTA band** | Hook heading (positive, per page) · primary + secondary · microcopy ("Pick a time that suits you. We confirm within 24 hours.") | End of every page; Navy 950 with the blueprint grid (D77); may carry a small self-playing element beside the buttons (pattern library §2) |
| C11 | **Contact form** | Name and phone/WhatsApp (required) · email, company, preferred time, topic, "I prefer WhatsApp" (optional) · privacy line · "Schedule my call" · "What happens next" beside it | Inline text errors (never colour alone), Error colour for messages; success state restates the 24-hour reply (`cta-system.md` §3) |

## 3. Section frame and layouts

| # | Component | What it is | Key rules |
|---|---|---|---|
| C12 | **Section header** | Optional eyebrow · H2 · optional lede | Eyebrow only when it carries information (`visual-direction.md` §2 rule 4) |
| L1 | **Split** | Text (5 columns) + visual (7), or reversed | Phones: text first, visual below |
| L2 | **Card grid** | 3 / 2 / 1 across | A row is always full; choose the count to fit the items |
| L3 | **Text column** | 760 px reading column | Case studies, Insights, legal |
| L4 | **Band** | Full-width surface (Soft Tint or Navy 950), content on the container | Never two tint or two dark bands next to each other |

## 4. Content blocks (the menu Phase 5 chooses from)

| # | Component | What it shows | Typical place | Key rules |
|---|---|---|---|---|
| C13 | **Card** (one anatomy, four uses) | Service card (name · one line · link) · case study card (problem title · client · area emblem tags · optional result figure · link) · insight card · location card | Services page, Home, service pages, indexes | Hairline border or tint fill, radius 16 px, no shadow; whole card clickable with one link; hover: border darkens, arrow nudges (M10) |
| C14 | **Area block** | Large emblem · label + descriptor · way of working + system (one line each) · its services as links · link to How we work | Home §4, How we work §3–6 | Fixed order Vision · Structure · Operations · Presence; never numbered (D7, D79) |
| C15 | **Signs list** | 3–4 calm signs, short and observable | Home §3, service §2, area blocks | Neutral markers (no red, no warning icons); never framed as a problem StraViTech rescues (D33) |
| C16 | **Signs → strong state pair** | Two columns: the signs today, the strong state after | Service §3 "What changes", area blocks | Strong-state column carries the cyan marker; same number of lines both sides |
| C17 | **Deliverable tiles** | What's included: tiles of the way of working and the system's parts, each a short title + one line + small icon or mock fragment | Service §4 | 3 or 6 tiles (full rows); icons from the one set; no stock imagery |
| C18 | **Stage timeline** | The five stages with fixed fields (what it is · what you do · what you receive · what happens next); "free" tag on stage 1 | How we work §8; short one-line version on service pages | Same stage names everywhere (D36); line draws once (M2) |
| C19 | **Area tabs** | Sticky tab bar (small emblems + labels) jumping to the four area blocks | How we work | Tabs are anchor links; all content stays in the page, never hidden behind tabs (M11) |
| C20 | **Time bars** | One bar per stage showing where the owner's time goes, no numbers | How we work §9 | Relative lengths only (D31); bars grow once (M3) |
| C21 | **Statement band** | One line, one idea (the outcome) with the finished building, small | Home §5, service §5, How we work §7 | Sora H2 size; no buttons inside |
| C22 | **Client names strip** | "Systems in use at" + client names or logos | Home §2 | Static row; logos one colour (Grey 600), uniform height (`visual-direction.md` §7.4) |
| C23 | **Testimonial card + row** | Quote · role and company (name with consent) · link to the case study | Home §9; single card in service "Client work" | 3 visible desktop, swipe on phones; buttons and dots; never auto-rotates; no photos (D69, M9) |
| C24 | **Result figure** | One real, attributed result, large, with its context line | Case study cards and articles | Only real, client-confirmed results (D41); never a counter animation |
| C25 | **FAQ** | Native expand/collapse questions, answer first | Every page with an FAQ | FAQPage schema mirrors it (D67, M8) |
| C26 | **Related links** | 3–5 typed links ("Service: …", "Case study: …", "Guide: …") | End of service, case study, insight pages | Descriptive anchors in buyer words (`ia-spec.md` §6) |
| C27 | **Callout** | A short highlighted note on Soft Tint | Case studies, Insights, How we work | Used rarely; never for warnings |
| C28 | **Article body** | Prose styles: headings, lists, pull quote, figure with caption, table | Case studies, Insights, legal | Text column (L3); 60–70 characters per line |
| C29 | **Tags and chips** | Area tag (small emblem + label) · location chip · "free" tag | Case study cards, footer, stage 1 | Radius 6 px; tags are labels, chips that link look like links |

## 5. Story and mock kit (for the hero stories and system visuals)

| # | Component | What it is | Key rules |
|---|---|---|---|
| C30 | **Story panel** | Navy 950 panel (radius 16 px, blueprint grid) hosting a story, with the Pause / Replay / Play button and captions | Runs the story timeline (M5); final frame in HTML; `role="img"` with a full-sentence label |
| C31 | **Building parts** | The flat-elevation building pieces (ground, base building, blueprint lines, frame, floors, windows, sign, figures) | Home hero, How we work stills, emblems: one master drawing (`shape-mark.md`) |
| C32 | **Mock kit** | HTML parts for illustrative system screens, assembled per page: mock card frame · record row · status chip · approval step chain (request → reviewers → decision) · org chart node with roles · responsibility grid (tasks × roles) · calendar block · chat thread and message bubble · notification toast · business profile card · AI answer with source chips · progress bar ("3 done, 1 running") · figure tile | Light cards on the story panel; Inter and the palette; StraViTech's change in cyan; plain neutral data (no currency, no place names); `data-nosnippet`; labelled "illustrative example" for screen readers |
| C33 | **Diagram kit** | Flat diagrams for consulting pages: target cascade (long-term goal → years → quarters → weeks) · hub and spokes (one business linked to many channels) · route choice (three routes, one drawn solid) | Same drawing rules as the building; captions in the label style |

## 6. Not part of the system
These are left out on purpose and are not added in Phase 5:
- Pop-ups, exit-intent overlays and newsletter modals.
- A floating chat bubble on desktop.
- Marquees, auto-rotating sliders and self-advancing tabs (principle 23).
- Animated counters ("0+") and progress rings.
- Stock photos, stock icon grids and video.
- Pricing tables (D10).

## 7. Where the components appear

| Page | Main components |
|---|---|
| Home | C1–C7 · L1 hero + C30/C31 · C22 · C15 · C14 ×4 · C21 · C13 case studies · C23 · C25 · C10 |
| How we work | C30 (still) · C12 · C19 · C14 ×4 with C16 · C21 · C18 · C20 · C13 · C25 · C10 |
| Services page | C12 · C14-style groups of C13 service cards · C27 "Not sure where to start?" · C13 · C10 |
| Service page (×16) | C6 · L1 hero + C30 with C32 or C33 · C15 · C16 · C17 · C18 (short) · area link with C29 · C13 + C23 (single) · C25 · C26 · C10 |
| Case study | C6 · L3 · C28 · C24 · C29 area tags · C23 quote · C26 · C10 |
| About, Contact, Locations, Insights, Thank you, 404 | Frame + C12, C28, C13, C11 (Contact), C25 (locations) and C10 as each template specifies (`other-pages.md`) |
