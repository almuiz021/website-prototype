# 3.6 SEO Spec per Template

**Status:** ☑ signed off ("agreed", 2026-11-27). Decisions: D69, D70.
**What this is:** the search and technical rules for every page type: title tags, meta descriptions, headings, URLs, canonical and robots, social tags, structured data, internal links, images and performance. It turns principles 32–39 and the Phase 2 decisions into one checklist the build follows. Titles shown are **patterns with working examples**; final strings are written in Phase 5.

---

## 1. Site-wide rules

| Item | Rule | Source |
|---|---|---|
| **Domain and URLs** | `https://stravitech.com/…`, lowercase, hyphens, trailing slash, British spelling, buyer-word slugs | D57 |
| **Language** | `<html lang="en-GB">`; one language, so no hreflang | D38 |
| **Canonical** | Absolute, self-referencing on every indexable page | Principle 32 |
| **HTML first** | All content, menus, FAQs and the finished frame of every animation in the HTML; JS only enhances | Principles 28, 32 |
| **One H1 per page** carrying that page's intent; logical H2/H3 outline, no skipped levels | Principle 32 |
| **Title tag** | ≤ ~60 characters; page intent first, then " \| StraViTech"; unique per page; buyer words; **no place names outside `/locations/`** | D19, D49 |
| **Meta description** | ≤ ~155 characters; unique; the outcome + what is offered + a soft invitation; no place names outside `/locations/`; no prices, no urgency | D10, D49 |
| **Robots meta** | Indexable pages: `index, follow, max-snippet:-1, max-image-preview:large`. Thank you: `noindex, follow` | Principle 36 |
| **robots.txt** | Allow all, including GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended; point to the sitemap and `llms.txt` | Principle 36 |
| **XML sitemap** | Every indexable page with `lastmod`; excludes Thank you and 404 | Principle 37 |
| **llms.txt** | Curated index: main pages, 16 services, case studies, locations, guides, each with a one-line description | Principle 36; `ia-spec.md` §8 |
| **Redirects** | 301 from every stravitech.in URL to its closest stravitech.com page (map built in Phase 7) | D57 |
| **404** | Real 404 status; never a soft 404 | Principle 37 |
| **Open Graph / Twitter** | `og:title`, `og:description`, `og:url`, `og:image` (one image per page, 1200×630), `og:type` (`website`, or `article` on case studies and guides), `twitter:card=summary_large_image`. No internal names in `og:title` | Principle 37 |
| **Favicon and manifest** | Logo mark as favicon (SVG + PNG fallbacks) | — |

## 2. Structured data (one `@graph` per page)

| Entity | Where | Key properties |
|---|---|---|
| **Organization** (`@id: https://stravitech.com/#org`) | Every page | name, url, logo, slogan (tagline, D11), description (positioning, D22), address, telephone, email, `areaServed` (India, worldwide), `sameAs` (social profiles [confirm]). **No `founder`/Person** (D65) |
| **WebSite** (`#website`) | Every page | name, url, publisher → `#org` |
| **ProfessionalService** (LocalBusiness subtype) | Home, Contact, Pune location page | name, address, geo, telephone, openingHours [confirm days], url, `parentOrganization`/same `@id` linkage. Only where the office is relevant (`local-intent.md` §5) |
| **Service** | Each of the 16 service pages; Mumbai and Bengaluru pages | name, description, serviceType, `provider` → `#org`, `areaServed` |
| **ItemList** | Services page | the 16 Service URLs |
| **BreadcrumbList** | Every page below top level | matches the visible breadcrumb (`ia-spec.md` §5) |
| **FAQPage** | Every page with an FAQ | mirrors the visible questions and answers exactly (`faq-policy.md`) |
| **No Review / AggregateRating** | Anywhere on the site | Testimonials are plain HTML: Google treats reviews a business publishes about itself as self-serving (D69) |
| **Article** | Case studies, guides, observations | headline, datePublished, dateModified, image, `author` and `publisher` → `#org` (D65), `about` → related Service |
| **AboutPage / ContactPage** | About, Contact | — |

No markup for things not visible on the page. Validated with Google's Rich Results Test and the Schema.org validator before launch.

## 3. Per template

### Home (`/`)
| Item | Spec |
|---|---|
| Title pattern | StraViTech \| {category in buyer words: business growth consulting, software and digital marketing} |
| Meta | The outcome + the four areas in plain words + invitation |
| H1 | Hero line (D60) |
| Main H2s | Signs · the four areas · the outcome · how we work · case studies · why StraViTech · testimonials · FAQ · CTA |
| Schema | Organization, WebSite, ProfessionalService, FAQPage |
| Search target | brand + "business growth consultant / consulting firm" (D56) |

### How we work (`/how-we-work/`)
| Item | Spec |
|---|---|
| Title pattern | How We Grow Businesses: Four Areas, Five Stages \| StraViTech *(working)* |
| H1 | The reader's outcome (D64) |
| H2s | The idea · Vision · Structure · Operations · Presence (each with an `id` anchor) · Together · The five stages · Your time · Client work · FAQ |
| Schema | Organization, WebSite, WebPage, BreadcrumbList not needed, FAQPage |

### Services (`/services/`)
| Item | Spec |
|---|---|
| Title pattern | Consulting, Custom Software and Digital Marketing Services \| StraViTech |
| H1 | Buyer words covering the range |
| H2s | One per area group |
| Schema | Organization, WebSite, ItemList |

### Service page (`/services/{slug}/`, 16 pages)
| Item | Spec |
|---|---|
| Title pattern | {Search phrase in buyer words} \| StraViTech, e.g. "Custom CRM Development Company \| StraViTech", "Organisational Structure Consulting \| StraViTech" |
| Meta | The result + what is built + invitation, containing the search phrase |
| H1 | The outcome in buyer words, containing the search phrase (`service.md` §1) |
| H2s | Signs · what changes · "What you get from our {search phrase}" · how it's delivered · part of {area} · client work · FAQ · related |
| Schema | Organization, WebSite, Service, BreadcrumbList, FAQPage |
| Targets | One cluster per page (`keyword-page-map.md` §2.2), no overlap (§4 there) |

### Case study (`/case-studies/{slug}/`)
| Item | Spec |
|---|---|
| Title pattern | {Problem, short} for {Client} \| StraViTech Case Study |
| H1 | The problem (D65 reference checklist) |
| Schema | Article, BreadcrumbList |
| Notes | `og:type=article`; real screens with descriptive alt text; a long-tail phrase where a real one exists |

### Case studies index (`/case-studies/`)
Title: "Case Studies: Systems Built for Real Businesses \| StraViTech" *(working)*. Schema: CollectionPage, BreadcrumbList not needed.

### About (`/about/`)
Title: "About StraViTech: A Business Growth Firm" *(working)*. Schema: AboutPage, Organization. No Person (D65).

### Contact (`/contact/`)
Title: "Schedule a Free Call \| StraViTech". Schema: ContactPage, ProfessionalService. The address appears as a fact (D5).

### Thank you (`/contact/thank-you/`)
`noindex, follow`; not in the sitemap; fires the conversion event.

### Locations (`/locations/`, `/locations/{city}/`)
| Item | Spec |
|---|---|
| Title pattern (city) | {Search phrase} in {City} \| StraViTech, e.g. "Software Development Company in Pune \| StraViTech" (`keyword-page-map.md` §2.4) |
| H1 | Names the place and the offer |
| Schema | Pune: ProfessionalService + BreadcrumbList + FAQPage. Mumbai, Bengaluru: Service (`areaServed` = city) + BreadcrumbList + FAQPage. Index: CollectionPage |
| Notes | The only pages with place names in title, meta, H1 and copy (D49). Never imply an office in Mumbai or Bengaluru (D51) |

### Insights (`/insights/`, `/insights/{slug}/`)
| Item | Spec |
|---|---|
| Title pattern (guide) | {The question or topic in searcher words} \| StraViTech |
| H1 | The question or topic |
| Structure | Short answer first (2–3 sentences), then H2 sections |
| Schema | Article (`author` → `#org`), BreadcrumbList, FAQPage if follow-up questions exist |
| Notes | `og:type=article`; visible "updated" date matches `dateModified`; one intent per guide |

### Legal and 404
Privacy, Terms: indexable, low priority, plain titles ("Privacy Policy \| StraViTech"). 404: real status, `noindex`.

## 4. Internal links (summary)
As `ia-spec.md` §6–7: every page linked from at least two others besides the header and footer; descriptive anchors in buyer words; Related block on every service page; main pages never link to location pages except through the footer (D49); breadcrumbs everywhere below top level.

## 5. Images and media
- Formats: AVIF/WebP with fallback; `width` and `height` on every image; lazy-load below the fold; never lazy-load the LCP element.
- Alt text: descriptive and specific for real screens and photos; empty `alt=""` for decorative images. Animations use `role="img"` with a full-sentence `aria-label` and `data-nosnippet` on illustrative text (principle 29).
- File names: descriptive, hyphenated (`custom-crm-pipeline-screen.webp`).
- No video on the website (D59, D62, D81).

## 6. Performance budget (mobile, 375px, 4G)
| Metric | Target |
|---|---|
| LCP | ≤ 2.5 s (the hero text is the LCP element: visible from the first frame, D59) |
| CLS | ≤ 0.1 |
| INP | ≤ 200 ms |
| Fonts | Self-hosted WOFF2, subset, `font-display: swap`, metric-matched fallbacks; at most two families |
| CSS | One shared stylesheet, critical CSS inlined |
| JS | The in-view primitive and small components only; no render-blocking scripts; total JS kept small (target < 50 KB compressed) |
| Animations | Inline SVG + CSS, transform and opacity only; paused off-screen; reduced-motion respected (principles 26–29, 39) |
| Third parties | None that block rendering; no embedded maps (links instead, `other-pages.md` §4) |

## 7. Measurement (P15)
- Google Search Console (stravitech.com property, sitemap submitted) and Bing Webmaster Tools.
- Analytics with consent handled under the DPDP Act (and GDPR where relevant) [tool chosen in Phase 6/7].
- Events: primary button clicks, WhatsApp clicks, form start and submit, thank-you view, FAQ opens, by page (cta-system §8).
- Monthly check: rankings for each page's target cluster, location queries, AI-assistant mentions (manual prompts), Business Profile insights.

## 8. Launch checklist (handed to Phase 6.3 and Phase 7)
Unique titles and metas · one H1 · canonical · robots and sitemap · llms.txt · schema validates · FAQ schema matches visible text · breadcrumbs · OG image per page · 301 map from stravitech.in · real 404 · LCP/CLS/INP within budget at 375px · no-JS read-through · reduced motion · no place names on main pages (D49).

## 9. Brand search presence (what people see when they search "StraViTech")

**Goal (founder):** a search for the name should show a full, professional picture: the site with sitelinks (About, Services, How we work, Case studies, Contact, key services), a Google knowledge panel with photos, reviews, address and hours, and the company's profiles below. A firm that sells visibility must be visibly present itself.

**Where it stands (checked 2026-11-27, US web search):** a search for "StraViTech" returns nothing about StraViTech. Results are similarly named firms ("Stravis Tech", "StraTech", "StrideTech"). The site still sits on stravitech.in with an empty JS shell (workbook audit) and the Business Profile has one review. Brand presence is built from close to zero.

**How each part of the brand result is earned**

| Part of the result | What Google uses | What we do | Owner |
|---|---|---|---|
| **Sitelinks** (the links under the main result) | Generated automatically; Google's documentation: clear, concise titles and headings, logical navigation, important pages linked from related pages, short relevant anchors, no repeated content. Cannot be requested | Already built into the IA: a clear menu and footer, one page per purpose, distinct titles ("About StraViTech: A Business Growth Firm", "How We Grow Businesses…", "Case Studies…", "Schedule a Free Call…"). Candidates: About, Services, How we work, Case studies, Contact, Insights, top services. They appear once Google has indexed the site and people search the name | Site (built in) |
| **Site name and favicon** in the result | WebSite schema `name`, `og:site_name`, favicon (multiple of 48 px) | `name: "StraViTech"`, `alternateName: ["Stravitech"]` (no place in the site name, D49); favicon from the logo mark | Site |
| **Knowledge panel** (right side) | The Google Business Profile: category, photos, reviews, address, phone, hours, website | Complete the profile: category, every service, description, office photos inside and outside, work photos, hours, regular posts; link to the home page (`local-intent.md` §7) | StraViTech team |
| **Star rating and review count** | Google reviews on the profile | Ask every past and current client for a review, the eight named clients first; reply to every review; no incentives (Google policy) | Founders |
| **"Reviews from the web"** | Third-party review sites Google trusts (Clutch, GoodFirms, employer sites, etc.) | Profiles on Clutch, GoodFirms, DesignRush (service reviews) and AmbitionBox/Glassdoor (employer), with client reviews collected there too | StraViTech team |
| **Profile results** under the site (LinkedIn, YouTube, Instagram…) | Active, complete profiles under the exact name | LinkedIn company page (most important for B2B), YouTube (the brand film gives a video result), Instagram, Facebook; one handle everywhere (e.g. @stravitech) [confirm]; all listed in Organization `sameAs` | StraViTech team |
| **Directory results** | Consistent listings | Justdial, Sulekha, IndiaMART, Crunchbase, with name, address and phone exactly as `local-intent.md` §6 | StraViTech team |
| **Entity understanding** (Google and AI assistants knowing who StraViTech is) | Consistent name, description, logo and links across the web | One brand description (≤ 155 characters, from the positioning) used on the site, every profile and every directory; the spelling "StraViTech" everywhere; Organization schema with logo and `sameAs` | Site + team |
| **Keeping what the old site earned** | 301 redirects + Search Console change of address | stravitech.in → stravitech.com, page by page (Phase 7) | Site |

**Realistic timing:** the site part (titles, structure, schema) is ready at launch. Sitelinks and the knowledge panel depend on Google indexing the site and on people searching the name, which usually takes weeks to a few months; reviews and profiles build alongside. Checked monthly (§7).

**Pages:** no Careers page and no separate reviews page (D69). Client testimonials appear as sections (Home, service pages, case studies, Pune page). Social profiles are created and run by the StraViTech team (D69); their URLs go into Organization `sameAs` once known.

## 10. Open questions
None (settled by D69).
