# 2.3 Local Intent Without Local Positioning

**Status:** ☑ signed off ("agreed", 2026-11-27). Decisions: D46 (local-first priority), D49 (no place names on the main site; a location layer reached from the footer), D50 (locations: Pune, Mumbai, Bengaluru), D51 (Mumbai and Bengaluru as light pages, no office claimed), D52 (serving line, page scope, sign-off). D48 is superseded by D49 for title tags, on-page local sections and the home page.
**Scope:** how StraViTech wins Pune and PCMC searches first, India-wide searches second, and stays ready for global search, while the main site never names a place. Covers the location layer (footer block, index, location pages), what makes a location page acceptable to Google, schema, name/address/phone consistency, and the off-site work the site depends on.
**References:** `research/ref-localplus.md` (Location targeting section, live research 2026-11-27); Google's spam policies (doorway abuse), Business Profile local-ranking help, LocalBusiness structured-data guide and Business Profile guidelines (read 2026-11-27).

All titles and headings below are **working wording**. Final wording comes in 3.6 (SEO spec) and Phase 5 (copy).

---

## 1. The model (D49)

**Two layers.** The main site speaks to any established business, anywhere. A separate location layer, reached from the footer, catches searches that name a place.

| Layer | Pages | Place names? |
|---|---|---|
| **Main site** | Home, About, Work, Contact, the four area hubs, every service/system page, everything in the header navigation | **None.** Not in URLs, title tags, meta descriptions, H1s or copy |
| **Location layer** | A location index and one page per location | **Yes.** This is where the place is the subject |
| **Footer** (every page) | An areas block linking to the location layer; a "serving" line; the office address | Yes, as facts and links |

Why: the founder's point that a city name on the main site creates a "they only work there" mindset (D49). It is also how Local Plus works: its home and service pages carry no place, the header has no location links, and every city sits behind the footer (`ref-localplus.md`).

**What we take from Local Plus, and what we do not:**

| Take | Do not take |
|---|---|
| Place-free home, services and navigation | City pages that are one template with the name swapped (New York and Los Angeles share structure, CTAs, pricing sentence and mock-ups; only neighbourhoods and a census figure change) |
| A footer areas block on every page with "Browse all" | 15 cities with no office, no clients and no local substance |
| An index page and sibling-location links (a browseable hierarchy) | A thin index (a card grid and one paragraph) |
| Location pages listed in `llms.txt` | Industry chips beside the areas (D29: the site never names an industry) |

The reason for the right-hand column is Google's doorway policy, which names "multiple domain names or pages targeted at specific regions or cities that funnel users to one page" and "substantially similar pages" as spam. Local Plus has the links to absorb that risk. StraViTech starts with a domain strength (DR) of 0 and one review, and should not copy the weak execution.

## 2. The footer

- **Areas block.** A short heading and line, written as a positive invitation (no "Don't see yours?"). Working: "Where we work." with "Businesses we work with across these locations, and well beyond them." Then the location chips (Pune, Mumbai, Bengaluru) and **"Browse all locations"** (to the index). Links lead to the location pages; the CTA in the block is the primary "Schedule a free call" (D43), not an audit.
- **Serving line.** Local Plus: "© Localplus, Serving US & UK". StraViTech: **"© StraViTech · Serving businesses worldwide"** (D52). Global by default; the city links above it carry the local side.
- **Office address** with phone and email, in the exact form in §6.

## 3. Which locations (D50)

**At launch: Pune, Mumbai, Bengaluru.** The StraViTech team is in all three, so each page has real substance (team presence, meetings in person).

| City | What exists there | Page type | Business Profile / LocalBusiness markup |
|---|---|---|---|
| Pune | The office (Bhosari, Pimpri-Chinchwad) | Full location page with the office block (address, map, hours) | Yes |
| Mumbai | Founder-level team members working remotely; no office | **Light page** (D51): Local Plus-style, shorter, honest | No (Google requires a staffed location able to receive customers) |
| Bengaluru | Same as Mumbai | **Light page** (D51) | No |

**Light page rules (D51):** it says the team works in the city and meets clients in person there; it never says or implies an office (no address, no map pin, no "our Mumbai office"). Contact points to the main phone, WhatsApp and form. About 400–600 words written for that city, with its own FAQ. Upgrade to a full page if an office opens.

- **Pune** holds the office (Bhosari, Pimpri-Chinchwad) and covers PCMC searches too; there is no separate Pimpri-Chinchwad page.
- **No Dubai page** for now, despite Dalal. New location pages are added **as clients come**, each passing the same test: the office, client work there, or a genuine way of working with businesses there.
- Search signal: Pune is strong (workbook: "digital marketing agency in pune" 5,400; "seo company in pune" 3,600; "website development company in pune" 2,900). Mumbai and Bengaluru are not yet measured; a Keyword Planner check before their copy is written.

## 4. What a location page is for, and its template

**Scope (D52):** **one page per location covering StraViTech as a whole**, with service-specific location pages only later, only for Pune, and only where a page can carry unique content and proof (decided with Search Console data).

**Template (draft; finalised in 3.4).** It borrows Local Plus's skeleton and adds the substance it lacks:
1. **Hero:** H1 naming the place and the offer (working: "Software, websites and growth systems for businesses in Pune.").
2. **How we work with businesses in {place}:** the office or how visits work, the first call, meeting in person. Specific to the place.
3. **The four areas:** one line each, linking to the hubs and the main service pages (the main pages stay place-free; the location page links into them).
4. **Work in or near {place}:** real problem stories only; omitted where there are none.
5. **Areas covered within {place}:** districts named in a sentence, never as a keyword block (Google lists "blocks of text that list cities and regions" as keyword stuffing).
6. **Page-unique FAQ:** questions specific to the place (meeting in person, areas covered, how the first call works), answer first, mirrored in FAQPage JSON-LD.
7. **CTA** (D43) and a **sibling-locations strip**.

**Substance rules:**
- At least ~60% of each location page is written for that page; shared parts are the CTA band, footer and area summaries only.
- No swapped-name paragraphs. If two location pages would read the same with the names changed, one of them should not exist.
- Facts about a place carry a source (Local Plus links census figures to census.gov). Sector-neutral (D29).
- Breadcrumb: Locations / {Place}.

**Index page** (`/locations/` candidate, URL fixed in 2.4): a short intro, the location cards, the office block (address, map, hours) and the CTA. Richer than Local Plus's card grid.

## 5. Schema

Google's LocalBusiness guide defines markup per "local business location" with a required physical `address`. So:
- **Every page:** the global Organization `@id` (principle 35), with the office address and `areaServed` including India. Not visible copy, so D49 is not affected.
- **Home, Contact and the Pune page (which holds the office):** ProfessionalService (LocalBusiness subtype) with full address, geo, hours.
- **Other location pages:** Service with `areaServed` set to that place and `provider` → Organization `@id`. **No LocalBusiness and no address** there, because there is no office.
- **Location pages:** BreadcrumbList.

## 6. Name, address and phone consistency

Local ranking compares the business's details across the site, the Google Business Profile and directories. They must match character for character.

| Field | Canonical form (confirm against the Google Business Profile) |
|---|---|
| Name | StraViTech |
| Address | S.no.125, Nashik–Pune Hwy, Sadgurunagar, Bhosari, Pimpri-Chinchwad, Maharashtra 411039 |
| Phone / WhatsApp | +91 96653 38508 |
| Email | contact@stravitech.com |
| Hours | [confirm days], 9 am–5 pm IST |

Shown in: footer (every page), Contact, the Pune page, schema.

## 7. Google Business Profile landing page

The profile links to one page. Recommended: **the home page.** It holds the most authority, and a visitor arriving from Maps sees StraViTech at its full level, which is the mindset D49 protects. Local relevance comes from the profile itself (categories, services, reviews), not from the page title (Google: local results are "mainly based on relevance, distance, and popularity"). Easy to switch to the Pune page later if Search Console shows map visitors bouncing.

Google's rules that apply: one profile for the one office; no profiles for cities without a staffed office.

## 8. Off-site work the site depends on (listed so it is not lost)

The workbook found StraViTech outside the map results for its own area (1 review vs 37–270 for map leaders). Google names reviews and links as part of "prominence". The website alone cannot close this.

| Work | What | Owner |
|---|---|---|
| Google Business Profile | Categories aligned with services (workbook: primary "Software company" plus secondaries); every service listed; description in the voice guide; office and team photos; regular posts | StraViTech team |
| Reviews | Ask every past and current client (the eight named clients first); reply to every review; no incentives (against Google policy) | Founders |
| Directories | Justdial, Sulekha, IndiaMART, Clutch, GoodFirms, DesignRush, with the exact details in §6 | StraViTech team |
| Local links | Business associations, chambers, event and partner pages | Founders |

Timing belongs to the launch plan (Phase 7; workbook Stage 8).

## 9. Measurement (P15)

- Search Console: impressions and clicks per location page, and queries containing each place name.
- Business Profile insights: calls, direction requests, website clicks.
- Enquiries by landing page (location pages vs main site).
- Review count and map position for the workbook's local phrases, monthly.
- Going global later: add location pages for new markets; the main site does not change.

## 10. Open points
1. **Which clients are in Pune, Mumbai or Bengaluru**, for local proof [confirm].
2. **Opening days** for the hours line [confirm].
3. Location URL pattern → 2.4 (candidate `/locations/{place}/`).
