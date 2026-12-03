# 3.4 Other Page Templates

**Status:** ☑ signed off ("agreed", 2026-11-27). Decisions: D65, D66.
**Covers:** Case study · Case studies index · About us · Contact · Thank you · Locations (index, full page, light page) · Insights (index, guide, observation) · Privacy and Terms · 404.
**What this is:** section order, job, content source and rules per page type. **No copy** (Phase 5); look and motion in Phase 4. Every page ends with the footer (`ia-spec.md` §4); every page except Contact, Thank you and 404 ends with the CTA band (cta-system §2.4).

---

## 1. Case study (`/case-studies/{slug}/`)

**Reader:** the founder (and the evaluator it gets forwarded to). **Format:** problem story (D41), written **like a blog article, not a fixed template** (D65): each story takes the shape its content needs. **Search:** a long-tail phrase where a real one exists (`keyword-page-map.md` §2.5).

**Reference structure (a checklist, not a layout)**
```
 Home › Case studies › {Problem}
 · H1: the problem, in the reader's terms · client named
 · the situation before (tools, process, what it cost in time or errors)
 · what was done: the way of working + the system
 · real screens with captions (sensitive data hidden, client permission)
 · what changed: real results only, attributed; qualitative where no figure exists
 · client quote, if approved
 · areas touched · the services used (links) · other case studies
 · CTA band (meaning: "building something like this?")
```

**Fixed rules (these do not flex):** problem as the title and client named (D9, D41) · no targets shown as results; every number attributed (principle 12) · sector named only as fact (D29); location only where it adds proof, never as positioning · links to the services used and the CTA band at the end · BreadcrumbList and Article schema, `about` → the Service pages used.

## 2. Case studies index (`/case-studies/`)

```
 1  HERO          H1 (meaning: problems solved for real businesses) · one line
 2  GRID          one card per story: problem as title · client · area tags · link
 3  CTA BAND
```

**Rules:** label "Case studies" (D55). Cards tagged by area, never by industry (D29). **No filters while there are fewer than ~9 stories**; add area filter chips when the list grows. Observations never appear here (D55); they live in Insights (§7).

## 3. About us (`/about/`)

**Reader:** the founder or MD checking who StraViTech is. **No people and no client list on this page** (D65): clients appear on Home and Case studies; the method has its own page.

```
 1  HERO          H1 about what StraViTech exists to do for businesses (not "About us" alone)
 2  WHO WE ARE    the positioning in plain words: a business growth firm; design + build (D22, D23)
 3  THE NAME      Strategy + Vision + Technology, and the tagline (D11)
 4  WHAT WE       the beliefs behind the work (growth is engineered; a plan before any build;
    BELIEVE       every rule backed by a system). 3 short points, no filler triads
 5  HOW WE WORK   one short line + a clear link to How we work (no repeat of the method)
 6  CTA BAND
```

**Rules:** no founders, team or individual names (D65). No city names (D49). No team-structure message (D8). "Growth partner" never used (D31). No generic agency claims (voice guide §3.4). Schema: AboutPage, Organization (no Person). No video on the page (D81).

## 4. Contact (`/contact/`)

Reached from the header button "Schedule a free call" (D58). **No CTA band** (the page is the CTA).

```
 1  HERO          H1 (meaning: schedule your free call) · microcopy: we confirm within 24 hours
 2  FORM  │  WHAT HAPPENS NEXT     form fields per cta-system §3 (name + phone required;
          │  1 we confirm your time    email, company, preferred time, topic optional;
          │  2 a free conversation     "I prefer WhatsApp") · privacy line · "Schedule my call"
          │  3 the next step, if any
 3  OTHER WAYS    WhatsApp (pre-filled) · phone · email · hours
 4  OFFICE        address (exact form, local-intent §6) · link to Google Maps (static image,
                  no embedded map, protects speed and privacy)
```

**Rules:** the address is shown as a fact (D5 allows it where an address belongs); no city positioning in the headings. Form works without JavaScript; errors announced in text. Topic pre-filled when arriving from an in-page link (cta-system §2.1). Schema: ContactPage + ProfessionalService with full address (local-intent §5).

## 5. Thank you (`/contact/thank-you/`, noindex)

```
 1  CONFIRMATION  "Thank you. We'll confirm your call within 24 hours." (cta-system §3)
 2  SOONER?       Message us on WhatsApp
 3  WHILE YOU     2–3 links: How we work · a case study · the services list
    WAIT
```

**Rules:** `noindex`; excluded from the XML sitemap. Fires the conversion event for measurement (cta-system §8).

## 6. Locations

Specified in `local-intent.md` §3–§5 (D49–D52). Summary of the three templates:

| Page | Sections |
|---|---|
| **Locations index** (`/locations/`) | Hero (meaning: where StraViTech works) · location cards (Pune, Mumbai, Bengaluru) · the office block (address, map link, hours) · CTA band |
| **Pune, full page** (`/locations/pune/`) | Hero (H1 names the place and the offer) · how we work with businesses in Pune (office, meetings in person) · the four areas with links to services · work in or near Pune (real stories only) · a testimonial from a Pune client where one is approved (D69) · areas covered (a sentence, never a keyword block) · page-unique FAQ · CTA band · sibling locations |
| **Mumbai, Bengaluru, light pages** | Hero · our team works here and meets clients in person (never an office, D51) · the four areas with links · page-unique FAQ · CTA band · sibling locations. ~400–600 words, written for the city |

**Rules:** place names appear only in this layer (D49). LocalBusiness markup only on the Pune page (office); Service with `areaServed` on the light pages (D51). Breadcrumb: Home › Locations › {City}. At least ~60% of each page written for that city; no swapped-name paragraphs (local-intent §4).

## 7. Insights (`/insights/`)

D56: 3–4 guides at launch; observations (D41) also live here.

**Index**
```
 1  HERO          H1 (meaning: guides on growing a business through systems) · one line
 2  LIST          cards: title · type label (Guide / Observation) · area tag · reading time
 3  CTA BAND
```

**Guide** (`/insights/{slug}/`)
```
 Home › Insights › {Title}
 1  HERO          H1: the question or topic in the searcher's words · author · date updated
 2  SHORT ANSWER  the answer in 2–3 sentences first (for readers and AI answers)
 3  BODY          H2 sections; tables or simple diagrams where they help; no padding
 4  HOW THIS      one short block linking to the related service page(s)
    APPLIES
 5  FAQ           2–4 follow-up questions (optional; unique to this page)
 6  RELATED       1–3 services · a case study if one fits
 7  CTA BAND
```

**Observation** (`/insights/{slug}/`): fields from `proof-inventory.md` §2: the pattern · where it shows · why it happens · what strong looks like · the area · a clear "no results claimed" framing, then related services and the CTA band. Labelled "Observation", never "case study" (D55).

**Rules:** authored by StraViTech as an organisation (Article `author` → Organization `@id`); no individual bylines (D65). Article schema with `datePublished`/`dateModified`; `og:type=article` (principle 37). Guides are informational: no sales copy in the body beyond the "how this applies" block. One search intent per guide.

## 8. Privacy policy and Terms (`/privacy/`, `/terms/`)

Plain, readable legal pages: H1, last-updated date, short sections. Privacy covers what the contact form and WhatsApp collect, why, retention, rights, contact (India's DPDP Act; GDPR where relevant). Drafted for legal review [confirm reviewer]. No CTA band. Indexable but low priority in the sitemap.

## 9. 404

```
 1  MESSAGE       short, plain: this page doesn't exist
 2  ROUTES        Home · Services · How we work · Case studies · Contact
```

**Rules:** returns a real 404 status (principle 37); not in the sitemap; no CTA band, but the header button remains.

---

## Open questions
None. Founders are not shown anywhere (D65).
