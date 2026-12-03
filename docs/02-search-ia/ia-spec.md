# 2.5 Navigation, Footer and Internal-Linking Rules

**Status:** ☑ signed off ("agreed", 2026-11-27). Decision: D58. Builds on D43–D44 (CTA system), D49–D52 (location layer), D54–D57 (structure, sitemap).
**Scope:** the header menu (desktop and mobile), the Services menu, the footer, breadcrumbs, and the rules for how pages link to each other.

All labels are working wording; final microcopy in Phase 5.

---

## 1. Header (desktop)

```
┌────────────────────────────────────────────────────────────────────────────────┐
│ [StraViTech logo]   Services ▾   How we work   Case studies   About us   [Schedule a free call] │
└────────────────────────────────────────────────────────────────────────────────┘
```

- **Order (D58): Services · How we work · Case studies · About us**, then the primary button. Services comes first because it is what most visitors arrive to check; How we work next because it explains the method behind the services; proof (Case studies) before About.
- **Contact** is reached through the **"Schedule a free call"** button (D43), which opens the contact page. A separate "Contact" text link next to a button going to the same page would duplicate it. Contact also sits in the footer.
- The logo links to Home. No "Home" text link (convention).
- WhatsApp is not in the desktop header; it stays secondary (principle 43): footer, contact page, mobile sticky bar.
- No place names in the header (D49).

## 2. Services menu (opens from "Services")

```
┌───────────────────────────────────────────────────────────────────────────────────────────┐
│ VISION                  STRUCTURE                OPERATIONS                    PRESENCE    │
│ Where the business is   Who owns what, who       How work, documents,          How the     │
│ going, and the targets  decides, how leadership  approvals and money move      market finds│
│ that get it there       reviews progress                                       you         │
│                                                                                           │
│ Growth strategy         Organisational           Business process improvement  Digital     │
│ consulting              structure consulting     Custom software development   marketing   │
│                         Approval workflow        Mobile app development        Website     │
│                         system                   Custom CRM development        design and  │
│                                                  Custom ERP development        development │
│                                                  Billing and invoicing         SEO and AI  │
│                                                  Financial system and          search      │
│                                                  dashboards                    Google      │
│                                                  Operations management system  Business    │
│                                                  Business process automation   Profile     │
│                                                                                           │
│ All services →                                         How the four areas work together → │
└───────────────────────────────────────────────────────────────────────────────────────────┘
```

- Four columns, one per area: label + descriptor (D19), then its services.
- Two links at the bottom: **All services** (`/services/`) and **How the four areas work together** (`/how-we-work/`).
- Works without JavaScript: "Services" is itself a link to `/services/`; the panel opens on hover/focus/click as an enhancement. Keyboard and screen-reader accessible (button with `aria-expanded`, Esc closes).

## 3. Mobile (375px)

```
┌───────────────────────────┐        ┌───────────────────────────┐
│ [logo]              [☰]  │        │ [logo]              [✕]  │
│                           │        │ Services              ▾  │
│        page content       │  ☰ →  │   VISION  ▸               │
│                           │        │   STRUCTURE  ▸            │
│                           │        │   OPERATIONS  ▸           │
├─────────────┬─────────────┤        │   PRESENCE  ▸             │
│  WhatsApp   │  Book a call │        │ How we work              │
└─────────────┴─────────────┘        │ Case studies             │
  sticky bar (D44)                    │ About us                 │
                                      │ [Schedule a free call]   │
                                      └───────────────────────────┘
```

- Menu button opens a full-height panel; Services expands into the four areas, each expanding into its services (accordion).
- Sticky bottom bar: WhatsApp + contact (D44). Labels per `cta-system.md`.

## 4. Footer (every page)

```
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│  [Final CTA band: page-specific heading · Schedule a free call · WhatsApp]   (D44)        │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ StraViTech                 SERVICES                                      COMPANY          │
│ Scaling businesses         Vision      Structure    Operations  Presence How we work      │
│ through strategy,          Growth      Org.         Process     Digital  Case studies     │
│ vision and technology.     strategy    structure    improvement marketing About us        │
│                            consulting  consulting   Custom      Website  Insights         │
│ [Schedule a free call]                 Approval     software    SEO and  Contact          │
│ WhatsApp · phone · email               workflow     Mobile apps AI search                 │
│                                        system       CRM · ERP   Google                    │
│                                                     Billing     Business                  │
│                                                     Financial   Profile                   │
│                                                     system                                │
│                                                     Operations                            │
│                                                     system                                │
│                                                     Automation                            │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ WHERE WE WORK                                                                            │
│ Businesses we work with across these locations, and well beyond them.                    │
│ ( Pune )  ( Mumbai )  ( Bengaluru )  ( Browse all locations )                            │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ Office: S.no.125, Nashik–Pune Hwy, Sadgurunagar, Bhosari, Pimpri-Chinchwad,               │
│ Maharashtra 411039 · +91 96653 38508 · contact@stravitech.com · 9 am–5 pm IST            │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ © StraViTech · Serving businesses worldwide           LinkedIn · [others]   Privacy · Terms │
└──────────────────────────────────────────────────────────────────────────────────────────┘
```

- Every service page is linked from the footer (every page links to every service: strong crawl paths, principle 38).
- **Where we work** block exactly as 2.3 (D49–D52).
- Address and phone in the exact canonical form (`local-intent.md` §6). The address is a fact here, which D5 allows.
- Social links: which profiles exist [confirm: LinkedIn, Instagram, others].
- On mobile the service columns collapse into four expandable groups.

## 5. Breadcrumbs

Shown on every page below the top level, with BreadcrumbList schema (principle 35):

| Page type | Breadcrumb |
|---|---|
| Service | Home › Services › {Service} |
| Case study | Home › Case studies › {Story} |
| Location | Home › Locations › {City} |
| Insight | Home › Insights › {Title} |
| Top-level pages (How we work, About, Contact, Services index) | None (one level only) |

## 6. Internal-linking rules

**General**
1. Every page is linked from **at least two other pages** besides the header and footer (principle 38).
2. Anchor text describes the destination in buyer words ("custom CRM development", not "click here" or "learn more").
3. Each page type has a fixed **Related** block near the end (principle 38), filled per page.
4. Links between main pages and locations are **one-way**: location pages link into the main pages; main pages link to locations only through the footer (D49).

**By page type**

| From | Must link to |
|---|---|
| **Home** | How we work (and each area's anchor `#vision` etc.); 4–6 key services; 2–3 case studies; About; contact |
| **How we work** | Every service, from its area section; case studies as examples of each stage; contact |
| **Services index** | Every service, grouped by area; How we work |
| **Service page** | Its area on How we work ("Part of Operations" → `/how-we-work/#operations`); 2–4 related services (§7); 1–2 case studies that used it; 1 guide where one exists; contact |
| **Case study** | Every service it used; its area(s) on How we work; 1–2 other case studies; contact |
| **Insight (guide)** | 1–3 services it relates to; related case study where one exists |
| **Location page** | The main services relevant to that city; case studies there where they exist; sibling locations; contact |
| **About** | How we work; Case studies; contact |

## 7. Service cross-links (the "Related services" block)

| Service | Related services |
|---|---|
| Growth strategy consulting | Organisational structure consulting · Business process improvement · Financial system and dashboards |
| Organisational structure consulting | Approval workflow system · Growth strategy consulting · Business process improvement |
| Approval workflow system | Organisational structure consulting · Business process automation · Operations management system |
| Business process improvement | Operations management system · Business process automation · Organisational structure consulting |
| Custom software development | Custom CRM · Custom ERP · Mobile app development · Operations management system |
| Mobile app development | Custom software development · Operations management system · Website design and development |
| Custom CRM development | Custom software development · Business process automation · Custom ERP |
| Custom ERP development | Custom software development · Financial system · Billing and invoicing |
| Billing and invoicing software | Financial system and dashboards · Custom ERP · Business process automation |
| Financial system and dashboards | Billing and invoicing · Custom ERP · Growth strategy consulting |
| Operations management system | Business process improvement · Business process automation · Mobile app development |
| Business process automation | Approval workflow system · Operations management system · Custom CRM |
| Digital marketing | SEO and AI search · Website design and development · Google Business Profile |
| Website design and development | SEO and AI search · Digital marketing · Custom software development |
| SEO and AI search | Website design and development · Google Business Profile · Digital marketing |
| Google Business Profile | SEO and AI search · Digital marketing · Website design and development |

Every service appears in at least two other services' Related blocks (checked), and every area connects to another (the Vision–Structure–Operations links and the website ↔ custom software link stop the areas becoming silos, which matches the "every area pairs with the others" story).

## 8. Machine-readable navigation
- XML sitemap with `lastmod`, all indexable pages (D57).
- `llms.txt`: the main pages, all 16 services, case studies, the locations index and the three cities, the guides (Local Plus lists its locations here too).
- HTML-first navigation: every menu and footer link is a real `<a href>` in the HTML (principle 32).

## 9. Settled at sign-off (D58)
- Header order: Services · How we work · Case studies · About us, then the primary button.
- Contact reached through the "Schedule a free call" button; a Contact link sits in the footer.
- Still to confirm: social profiles for the footer.
