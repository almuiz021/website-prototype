# 2.4 Sitemap and URL Scheme

**Status:** ☑ signed off ("agreed", 2026-11-27). Decisions: D57, D49–D52 (location layer), D54 (conventional structure, no area pages), D55 ("Case studies").
**Search targets per page:** `keyword-page-map.md` (2.2). **Navigation and linking rules:** 2.5.

---

## 1. The map

```
stravitech.com
│
├── Home ............................................ /
│     └ sections: the four areas (short) · services · case studies · how we work (short) · CTA
│
├── How we work ..................................... /how-we-work/
│     ├ The four areas: Vision · Structure · Operations · Presence (labels + descriptors + area emblems)
│     │    each area lists its services → links to the service pages
│     └ The five stages: understand → identify gaps → growth plan → implement → measure and improve
│
├── Services ........................................ /services/
│   │   (index page, grouped by area; the same groups in the menu)
│   │
│   ├── VISION · where the business is going, and the targets that get it there
│   │     └── Growth strategy and planning consulting ... /services/growth-strategy-consulting/
│   │
│   ├── STRUCTURE · who owns what, who decides, how leadership reviews progress
│   │     ├── Organisational structure consulting ..... /services/organisational-structure-consulting/
│   │     └── Approval workflow system ................ /services/approval-workflow-system/
│   │
│   ├── OPERATIONS · how work, documents, approvals and money move
│   │     ├── Business process improvement ............ /services/business-process-improvement/
│   │     ├── Custom software development ............. /services/custom-software-development/
│   │     ├── Mobile app development .................. /services/mobile-app-development/
│   │     ├── Custom CRM development .................. /services/custom-crm-development/
│   │     ├── Custom ERP development .................. /services/custom-erp-development/
│   │     ├── Billing and invoicing software .......... /services/billing-invoicing-software/
│   │     ├── Financial system and dashboards ......... /services/financial-system/
│   │     ├── Operations management system ............ /services/operations-management-system/
│   │     └── Business process automation ............. /services/business-process-automation/
│   │
│   └── PRESENCE · how the market finds, judges and contacts the business
│         ├── Digital marketing ....................... /services/digital-marketing/
│         ├── Website design and development .......... /services/website-design-development/
│         ├── SEO and AI search ....................... /services/seo/
│         └── Google Business Profile management ...... /services/google-business-profile/
│
├── Case studies .................................... /case-studies/
│     ├── {problem story 1} ......................... /case-studies/{slug}/
│     ├── {problem story 2} ......................... /case-studies/{slug}/
│     └── … (one per real problem; S1–S6 candidates, facts [confirm])
│
├── About us ........................................ /about/
│     └ sections: who StraViTech is · the name · what we believe · link to How we work (no people, no client list, D65)
│
└── Contact ......................................... /contact/
      └── Thank you (noindex) ....................... /contact/thank-you/

── Footer only (not in the main menu) ──────────────────────────────────────
│
├── Locations ....................................... /locations/
│     ├── Pune (office, full page) .................. /locations/pune/
│     ├── Mumbai (light page) ....................... /locations/mumbai/
│     └── Bengaluru (light page) .................... /locations/bengaluru/
│
├── Insights (guides + observations; 3–4 at launch) /insights/
│     └── {guide or observation} .................... /insights/{slug}/
│
├── Privacy policy .................................. /privacy/
├── Terms ........................................... /terms/
└── 404 (real 404 status) ........................... (any unknown URL)
```

**Page count at launch:** 6 main pages + 16 service pages + case studies (as many as there are confirmed stories) + 4 location pages + legal and utility pages. Insights: 3–4 guides (D56).

## 2. URL rules

| Rule | Why |
|---|---|
| **Services sit flat under `/services/`, not under an area** (`/services/custom-crm-development/`, not `/services/operations/custom-crm-development/`) | The area grouping can change (approvals already moved once) without any URL changing (P14). Shorter URLs, clearer in search results |
| Slugs in buyer words, matching each page's search target | P6; D19 |
| British spelling (`organisational`) | D38 |
| Lowercase, hyphens, trailing slash, no dates, no file extensions | One consistent form; avoids duplicates |
| No place names in any main-site URL; places only under `/locations/` | D49 |
| Every page: self-referencing canonical; listed in the XML sitemap with `lastmod` (except noindex pages) | Principles 32, 37 |
| Thank-you page `noindex`; 404 returns a real 404 status | Principle 37 |
| 301 redirects from every stravitech.in URL to its closest stravitech.com page | Keeps whatever the old site earned (workbook audit). Map built in Phase 7 from the old URL list [founder: confirm the domain is live] |

## 3. Where the four areas live now (D54)

There are no area pages. The areas appear in four places, always as label + descriptor (D19):
1. **How we work**: the full explanation, with each area listing its services.
2. **Services menu and Services page**: the four groups.
3. **Home**: a short section introducing them.
4. **Each service page**: a small "part of {area}" line linking to that area's section on How we work (anchor link, e.g. `/how-we-work/#operations`).

## 4. Settled at sign-off
- Three consulting pages (D56). Insights launch with 3–4 guides (D56). Approvals in the Structure group (D56).
- Still to confirm: which case studies go live at launch (S1–S6 facts, Q6); the old stravitech.in URL list for redirects (Phase 7).
