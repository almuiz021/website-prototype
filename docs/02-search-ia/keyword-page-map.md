# 2.2 Clustering and Keyword-to-Page Map

**Status:** ☑ signed off ("agreed", 2026-11-27). Decision: D56. Builds on D19 (buyer words in titles), D46 (local first), D49–D52 (no place names on the main site; location layer), D53 (Q4), D54 (no area pages; conventional structure). Page structure and URLs: `sitemap.md` (2.4).
**Sources:** India SEO workbook Stage 4, Shortlist v1 (primary, "IN" volumes); `keyword-addendum.md` (secondary, "US"/"UK" volumes). Volumes are monthly estimates; treat them as the size of an intent cluster, not of one exact phrase.
**What this decides:** which pages exist at launch, the one search intent each page owns, which services are sections instead of pages, and where place-named phrases go. URLs and navigation follow in 2.4 and 2.5.

---

## 1. Rules applied

1. **One intent per page.** No two pages target the same phrase cluster (principle 33).
2. **Main pages target place-free phrases.** "website development company" goes to the website page; "website development company **in pune**" goes to the Pune location page (D49). Google localises the place-free phrase for Indian searchers anyway.
3. **Build-intent wording** for system pages: "custom", "development", "company", "services". Generic product phrases ("approval workflow software", "billing software") return ready-made SaaS and are not targets (workbook: 12 of 12 product phrases checked).
4. **A page needs demand or proof or a core proposition.** A service with none of the three is a section inside a bigger page until it earns its own page.
5. **Informational phrases** (how to, what is, cost, vs) become FAQs on the right page, or guides (§6).

## 2. The launch page map

### 2.1 Home and the main pages (D54: no area pages)

| Page | Reader (D27) | Owns this intent | Supporting phrases | Evidence |
|---|---|---|---|---|
| **Home** | Founder/MD | Brand + the category: **business growth consultant / consulting firm** | business growth consulting services; growth consultancy | US 720–1,000 · UK 260–480 (strong). Matches D22 "a business growth firm" |
| **How we work** | Founder/MD | "how to systemise / scale a business" adjacent; mainly brand and method | the four areas; the five stages | Informational (workbook Content) |
| **Services** (index) | Both | Navigational: StraViTech services | — | — |

The search intents the area hubs would have held move to service pages (§2.2, rows C1–C3 and P0).

### 2.2 Service and system pages (16)

Grouped by area in the Services menu and on the Services page (D54).

| # | Page | Area | Owns this intent | Supporting / sections | Evidence | Proof (1.7) |
|---|---|---|---|---|---|---|
| C1 | **Growth strategy and planning consulting** | Vision | **growth strategy / strategic planning consulting** | business growth plan; OKR consulting; goals and scorecards (section) | US: OKR consultant 260; strategic planning consultant (directional). IN: small | O6 observation |
| C2 | **Organisational structure consulting** | Structure | **organisational structure / organisational design consulting** | org chart, role clarity, accountability | US 390 · UK 140 (strong, low volume). IN: no commercial phrase | O1 observation |
| C3 | **Business process improvement** | Operations | **business process improvement consulting** | standard operating procedures (spelled out); quality checklists; operations consulting | US 880 (strong) | O1, O5 observations |
| P0 | **Digital marketing** | Presence | **digital marketing agency / services** | B2B digital marketing; social media marketing (section) | US 60,500 head (very hard); B2B 1,000. IN "…in pune" 5,400 → Pune page | S3 [confirm] |
| 1 | **Custom software development** | Operations | **custom software development company / services** | web application development (section); bespoke software (body, UK) | IN 2,900 / 2,400 / 1,600 · US 3,600 · UK 720 (strong) | S6 Dalal platform |
| 2 | **Mobile app development** | Operations | **mobile app development company** | custom app development | IN "…pune" 720 → Pune page; US 5,400 (strong) | S1, S2, S6 apps |
| 3 | **Custom CRM development** | Operations | **custom CRM development (company)** | custom CRM system / software | IN 140–170 · US 480 (+ "custom crm system" 1,900) (strong) | — [confirm] |
| 4 | **Custom ERP development** | Operations | **custom ERP software development** | ERP development company | IN 140 · US 210–390 (strong) | — [confirm] |
| 5 | **Billing and invoicing software** | Operations | **custom billing and invoicing software** | invoice software development; ledger | IN "custom invoice software": mixed results (directional) | S4 Sara Optics, S5 Marriotz |
| 6 | **Financial system and dashboards** | Operations | **custom financial dashboard / financial management system development** | cash flow and receivables visibility; management reporting | Unmeasured HIRE; high-value adjacent (US "cash flow dashboard" $101 CPC) (directional). Own page by capability-model decision | O3 observation |
| 7 | **Operations management system** | Operations | **custom operations management software** | service request and ticketing; field team tracking; task management; document management (section); quality checklists | Generic phrases return SaaS (workbook); build intent unmeasured (directional) | S1, S2 Krisha |
| 8 | **Business process automation** | Operations | **business process automation services** | business automation services; workflow automation services; AI automation (wording, D53); WhatsApp automation and API integration (section) | IN 90 (KD 6) · US 390 ($51 CPC) (strong) | — [confirm] |
| 9 | **Approval workflow system** | Structure | **custom approval workflow system** | delegation and task assignment; leave management (sections) | Generic phrases return SaaS; build intent unmeasured (directional). Core proposition: owner trigger T2 | O4 observation |
| 10 | **Website design and development** | Presence | **website development company / web design company** | ecommerce website development (section); website cost (FAQ) | IN "…pune" 2,900 → Pune page; US 8,100 / 22,200 (strong) | S3 Krisha, S6 Dalal |
| 11 | **SEO and AI-search visibility** | Presence | **SEO services / SEO company** | AI SEO services; generative engine optimisation; "get recommended by ChatGPT" (plain wording first) | IN "…pune" 3,600 → Pune page; US 90,500 head (very hard), AI SEO services 590–720 (strong) | **None yet** (see §5) |
| 12 | **Google Business Profile management** | Presence | **Google My Business / Business Profile services** | GMB setup, optimisation | IN 1,000 · US 14,800 (strong) | StraViTech's own profile only [confirm client work] |

### 2.3 Sections, not pages, at launch

| Service | Lives inside | Why not a page yet |
|---|---|---|
| Goal and scorecard system | Growth strategy consulting | No build-intent search; SaaS results |
| Web application development | Custom software | Same buyer, same intent cluster |
| Document management system | Operations management system | Head term SaaS-dominated and hard (workbook); no proof yet |
| WhatsApp automation / API | Business process automation | Results are SaaS (AiSensy, Wati); kept off the headline (CLAUDE.md audience level) |
| Task delegation, leave management | Approval workflow system | SaaS results (workbook) |
| Social media marketing | Digital marketing | India volume unmeasured; no proof yet |
| Ecommerce websites | Website page | Small (IN 90) |

**Candidates for their own page later** (when proof or Search Console data appears): document management system, WhatsApp automation, social media marketing, web application development.

### 2.4 Location layer (D49–D52)

| Page | Owns | Supporting | Evidence |
|---|---|---|---|
| **Locations index** | StraViTech locations (navigational) | — | — |
| **Pune** (office) | **software development company in pune** (IN 720, Ahrefs KD 0, map results present) | website development / digital marketing / SEO / mobile app / business consultant **in pune**, as sections; PCMC and Bhosari variants | Strong (workbook) |
| **Mumbai** (light) | software development company in mumbai | website, digital marketing in mumbai | Not measured; Keyword Planner check before copy |
| **Bengaluru** (light) | software development company in bangalore / bengaluru | as Mumbai | Not measured |

Why "software development company in pune" leads the Pune page: it is the broadest phrase that fits StraViTech as a whole, has local map results, and is the most winnable (KD 0). The larger Pune phrases ("digital marketing agency in pune" 5,400; "seo company in pune" 3,600; "website development company in pune" 2,900) sit in sections now and are first in line for their own Pune pages if Search Console shows demand (D52).

### 2.5 Other pages (no search target beyond brand)
About · Work (index of problem stories) · each problem story · Contact · thank-you · 404 · privacy · terms. Problem stories can carry a long-tail phrase where a real one exists (workbook "Case study" rows: "field service management software" → Krisha; "optical billing software" → Sara Optics; "property listing website development" → Dalal).

## 3. Area assignment and the approvals question

Approvals sit under **Structure** (D56). Approvals enforce who decides (Structure's discipline), they answer owner trigger T2 ("everything goes through the owner"), and without them Structure would have only one service. With D54 this decides only the Services menu group, not a URL. Search does not depend on the choice; the URL and navigation do (2.4).

## 4. Cannibalisation checks

| Pair | How they stay apart |
|---|---|
| Home vs Growth strategy consulting | Home: the firm and category ("business growth consultant/firm"). C1: strategy and planning work |
| Custom software vs CRM / ERP / billing | Software page owns the general phrase; each system page owns its named system. Software page links down, never targets "CRM" |
| Billing vs Financial system | Billing: invoices and billing. Financial system: dashboards, cash, receivables, spend, ledger reporting. Cross-linked |
| Digital marketing vs SEO vs Website | Digital marketing: "digital marketing agency". SEO: "SEO services". Website: "website development / web design company" |
| Process improvement vs Automation vs Operations system | C3: the way work is done (process, SOPs). Automation: "automation services". Operations system: the custom software that runs delivery |
| Main pages vs Pune page | Main pages: place-free phrases. Pune page: "… in pune" phrases only |

## 5. Flags

- **SEO page without SEO proof.** The workbook records no delivered client SEO yet. The page can exist (the service is sold), but it may claim only the method and what is included, never results, until real results exist (P11, voice guide). StraViTech's own rankings, once earned, become the first proof.
- **CRM, ERP, automation and Business Profile pages** have no client story yet [confirm with the founder: any CRM/ERP/automation/GBP work done?].
- **Mumbai and Bengaluru volumes** are unmeasured.

## 6. Guides (informational demand)

The largest search pools in Structure, Operations and finance are how-to questions, not hiring searches. A small guides section catches them, earns links a new domain needs, and links readers into the service pages. Candidates, with evidence:

| Guide candidate | Links into | Evidence |
|---|---|---|
| How to systemise a business | How we work, Process improvement | Workbook (Content); US autocomplete |
| Custom software development cost | Custom software | Workbook (Content); US/UK autocomplete |
| Custom vs off-the-shelf software | Custom software, CRM, ERP | US/UK autocomplete (several phrasings) |
| RACI and delegation-of-authority matrix | Structure consulting, Approvals | US "RACI" 27,100; "delegation of authority matrix" 170 |
| How much does a business website cost | Website | Workbook (Content); US autocomplete |
| How to get your business recommended by AI assistants | SEO and AI search | US autocomplete (many phrasings) |
| How to write standard operating procedures | Process improvement | US autocomplete |
| What should be on a management dashboard | Financial system | US "CFO dashboard" 170, related KPI phrases |

**3–4 guides launch with the site** (D56); the first picks are chosen in Phase 5.

## 7. Still to confirm
- **Proof facts [confirm]:** any delivered CRM, ERP, automation, SEO or Google Business Profile work for clients (feeds Q6).
