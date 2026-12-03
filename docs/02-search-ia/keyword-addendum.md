# Keyword Addendum: Global and Location-Neutral Pass (Topic 2.1)

**Status:** ☑ signed off ("agreed", 2026-11-27). Decisions: D46, D47.

## How this document is used (D46, D47)
- **Search priority is local first** (D46): tier 1 Pune and PCMC (incl. Bhosari), tier 2 India-wide, tier 3 global (welcome if it comes, not targeted now).
- **Primary keyword source:** the India SEO workbook, Stage 4 (`/mnt/c/Users/Admin/Downloads/StraViTech_SEO_Workbook_Stage4.xlsx`; summary in `research/source-inputs.md` §3). Its Shortlist v1 (62 phrases) is the starting list for the keyword-to-page map (2.2).
- **This document is secondary.** It supplies global and UK/US wording (bespoke, agency vs company, "standard operating procedures" spelled out, AI-search phrasing), question phrases for FAQs and guides, and the tier-3 picture for later.
- **Gaps** (§9c here, "Open Items" in the workbook) are carried as known limits. One is filled only when a specific decision depends on it, for example a Google Keyword Planner check on India volumes.
- **Geography of demand differs per service** (workbook): Pune for digital marketing, SEO, website, mobile apps and consulting; India-wide for custom software, CRM, ERP and automation. Applied in `local-intent.md` (2.3).

Everything below is the research as compiled; it informs decisions and is not itself a decision.

Compiled 26 Nov 2026. This complements the India-only SEO Workbook (Stage 4); it does not repeat it. Phrases already covered there (Pune/PCMC/India variants, the 62-phrase shortlist) are referenced only where the global picture differs.

---

## 0. Method, sources and how to read this

### 0.1 Sources used (free and public only)
| Code | Source | What it gives | Limits |
|---|---|---|---|
| **AC** | Google autocomplete (public suggest endpoint), queried with `gl=us`, `gl=gb`, `gl=ae` | What people start typing, per market | The request originates in India, so Indian suggestions leak into every market (e.g. "seo company pune" shows under `gl=us`). Indian-city suggestions were ignored. Suggestions carry no volume. A suffix that appears only under one `gl` value is treated as a market-specific signal |
| **SD** | seodata.dev keyword pages and free API (US by default; UK and UAE via the API) | Monthly average volume, CPC, competition, related phrases with overlapping results. States that data comes from the Google Ads API; page dates May–Nov 2026 | Google Ads buckets volumes (90, 110, 140, 170 …) and **groups close variants**, so related phrases often show identical numbers (e.g. "seo company" and "seo firm" both 33,100). Treat a number as the size of an intent cluster, not of one exact string. Third-party relay of Ads data; not verified against Keyword Planner. Many low-volume phrases returned "not found" (no cached page), which is **not** the same as zero |
| **WS** | Web search (US results) | Results-page composition: who ranks (SaaS, providers, directories, guides) | One market, one snapshot, no positions beyond the first page |
| **ET** | Exploding Topics public topic pages, vendor research (Rankability, Ahrefs blog, BrightLocal) | Trend direction | Vendor-published; growth rates depend on the window chosen |
| — | Google Trends | Not reachable (HTTP 429 on every request). No Trends comparisons in this document | — |

### 0.2 Evidence scale
- **Strong:** a measured volume (SD) and a consistent autocomplete or results-page signal agree.
- **Moderate:** one measured source, or two qualitative sources that agree.
- **Directional:** autocomplete or results-page pattern only, no volume.
- **Unverified:** inference, a vendor claim, or a source that conflicts with another.

### 0.3 Intent codes
- **HIRE:** the searcher wants a provider (agency, firm, consultant, developer). This is StraViTech's target intent.
- **SAAS:** the results page is ready-made software and "best X software" lists.
- **INFO:** definitions, templates, how-to guides. FAQ and guide material, not service-page targets.
- **JOB:** careers, salaries, certification. Noise for StraViTech.
- **NAV:** people looking for a specific product or login (e.g. Google's own pages).

### 0.4 Volume notation
US figures are monthly Google Ads averages from SD unless marked. "UK" and "UAE" are marked explicitly. "n/f" means the free source had no figure (not zero).

---

## 1. Consulting and business growth

### 1.1 Candidate phrases
| Phrase | Intent | Volume (US unless marked) | Evidence |
|---|---|---|---|
| business growth consultant / consultants | HIRE | 720 / 1,000 · UK 260 / 480 | Strong |
| business growth consulting (services / firm) | HIRE | 590 (services 1,000; firm 720) · UK 480 | Strong |
| growth consultant / growth consultancy | HIRE, mixed with JOB | 390 / 480 | Moderate |
| business strategy consultant | HIRE, heavy JOB | 1,000 (parent "strategy consultant" 5,400, mostly careers) | Moderate |
| management consulting firm | HIRE | 2,900 (cluster "consulting firm(s)" 14,800) | Strong, but enterprise firms dominate |
| business consultant | HIRE + INFO | 22,200 | Strong volume, unwinnable head term |
| business process improvement consultant | HIRE | 880 | Strong |
| operations consultant / operations consulting | HIRE, heavy JOB | 1,900 | Moderate (AC is dominated by job suffixes) |
| OKR consultant / OKR consulting | HIRE | 260 / 110 | Moderate |
| business operating system | INFO + SAAS | 390 | Moderate |
| fractional COO / fractional COO services | HIRE (adjacent model) | 1,300 / 210 | Strong; ET shows growth (+69% to +582%, window-dependent) |
| strategic planning consultant / facilitator | HIRE | n/f | Directional (AC: "for nonprofits", "hourly rate", "rfp", city names in AU/CA) |
| balanced scorecard consultant | HIRE | n/f | Directional |
| EOS implementer | HIRE (franchise) | SD returned 0 | Unverified (EOS is a trademarked system with its own implementer directory; the 0 is likely a data gap) |
| scaling up coach / consultant | HIRE (franchise) | n/f | Directional |

### 1.2 Intent and modifiers
- Generic phrases in this area do **not** return SaaS. The risk here is **job intent**: "strategy consultant", "operations consultant", "growth strategy consultant" and "business systems consultant" are dominated in autocomplete by *salary, jobs, Deloitte, Accenture*. (AC, strong)
- Modifiers that pull towards hiring: **"business growth"** before consultant, **"services"**, **"firm"**, **"consulting"** (rather than "consultant"), and the problem qualifier ("process improvement"). "Business growth consultant(s)" is the only phrase where the results page (WS) is mostly provider pages and directories (DesignRush, Clutch, Toptal) rather than careers.
- "Business consultant for …" completes globally with *small business, startups, new business, restaurant* (AC, US/UK). No completion reaches established or mid-sized companies; "management consultant for mid sized companies" returns nothing. Buyers at StraViTech's level do not describe themselves by size in search. (Directional)
- Framework names (OKR, EOS, Scaling Up, balanced scorecard) are a separate, branded demand pool. OKR is generic and usable; EOS, Accountability Chart and Scaling Up are trademarks owned by their franchises. (Moderate)

### 1.3 Demand signals
- The core global HIRE cluster ("business growth consult*") sits around **0.7–1k a month in the US and 0.3–0.5k in the UK**, with a relatively high CPC in the US ($18.80), which indicates paid competition for the same buyer. (Strong)
- "Fractional COO" (1,300) and "fractional CFO" (12,100, see §4) show that Western buyers increasingly search for **part-time senior operators**, not for consultants. StraViTech's model (plan, then implement) is close to this need but is not a fractional executive service. (Moderate)
- The India workbook found consulting phrases "small (<100)". Globally the location-neutral cluster is larger, but still small relative to the software and marketing areas. (Strong)

### 1.4 Question phrases (FAQ and guide material)
- what does a business growth consultant do / what is a growth consultant (AC)
- how much does a business consultant cost / charge per hour (AC); how much do management consultants charge per hour (AC)
- how to create a business growth plan (AC); growth plan for company (AC); business growth strategy examples / framework (AC)
- how to scale a business (AC; "with AI" and "quickly" are common completions)
- how to systemize your business (AC)
- how to cascade organizational goals (AC; most completions are Workday/SuccessFactors software help, so "cascade" is HR-software language)
- what is a fractional COO (SD 320)
- what is a business consultant (SD 2,400)

---

## 2. Organisational structure

### 2.1 Candidate phrases
| Phrase | Intent | Volume | Evidence |
|---|---|---|---|
| organizational design consultant | HIRE + JOB | 390 · UK ("organisational design consultant") 140 | Strong |
| organization design consulting firm / org design consultants | HIRE | 90 / 70 | Strong |
| organizational structure consultant / company structure consultant | HIRE | n/f | Directional (AC lists both, plus "corporate structure consultant") |
| org chart consultant / organizational chart consulting | HIRE | n/f | Directional (AC lists "org chart consulting firm") |
| RACI matrix / RACI chart | INFO | 27,100 / 22,200 (cluster "raci" 40,500) | Strong |
| delegation of authority matrix | INFO | 170 | Strong |
| decision rights matrix | INFO | 50 (parent "decision matrix" 8,100 is a different concept) | Strong |
| accountability chart | INFO (EOS-branded) | n/f | Moderate (WS: results page is entirely EOS and EOS-software vendors) |
| leadership team alignment / executive team alignment | INFO | n/f | Directional |
| meeting cadence / leadership meeting rhythm | INFO | n/f / nothing | Directional ("leadership meeting rhythm" returns no suggestions) |

### 2.2 Intent and modifiers
- Commercial demand is thin and mixed with jobs ("organizational design consultant salary / Deloitte / job description" fill the autocomplete). Hiring modifiers: **"firm", "consulting firm", "consultants"** (plural), "for growing companies" (WS shows boutique providers for this qualifier). (Moderate)
- The tools in StraViTech's scope (RACI, authority matrix, decision rights, accountability chart) are **pure INFO** globally: *template, example, Excel, meaning, vs*. They are guide and FAQ material and strong internal-link sources, not service targets. (Strong)
- "Leadership meeting rhythm" is company language; buyers type **"how to run a leadership (team) meeting"** and "meeting cadence". (AC, directional)

### 2.3 Demand signals
- Global HIRE demand for structure work is roughly **0.4k (US) and 0.14k (UK)** a month for the main phrase. Informational demand for the tools is far larger (RACI ~27k). The page strategy implied: one structure page targeting the consultant phrase, supported by guides on the tools. (Strong)
- The India workbook found no commercial phrases for structure. Globally there are some, but the area remains informational-led. (Strong)

### 2.4 Question phrases
- RACI: responsible vs accountable; RACI meaning / explained (AC)
- decision rights matrix vs RACI (AC)
- delegation of authority matrix example / for company (AC)
- accountability chart vs organizational chart (AC; WS)
- how to create an organizational structure for a small business (AC; note the size framing is the searcher's, not ours)
- how to run an effective leadership (team) meeting (AC)
- what is an organizational consultant / how much do organizational consultants make (AC; the second is job intent)
- what is leadership alignment (AC)

---

## 3. Operations systems (SOPs, operations software, approvals, documents)

### 3.1 Candidate phrases
| Phrase | Intent | Volume | Evidence |
|---|---|---|---|
| SOP writing services | **Collides** with "statement of purpose" (admissions) | 320 (related: "statement of purpose writer", "sop review service") | Strong |
| standard operating procedure consultant(s) | HIRE | n/f | Directional |
| SOPs and process documentation (services) | HIRE (freelance-heavy) | n/f | Moderate (WS: first page is almost entirely Fiverr listings) |
| business process documentation | INFO + HIRE | 390 (parent "process documentation" 2,900) | Strong |
| business process improvement consultant | HIRE | 880 | Strong (shared with §1) |
| approval workflow software | SAAS | 320 ($52.50 CPC) | Strong (WS: Kissflow, ClickUp, Zoho, Wrike lists) |
| custom approval workflow | INFO (platform help) | n/f | Moderate (WS: NetSuite, Zoho, SAP, Business Central documentation) |
| custom document management system / DMS development | HIRE | n/f | Directional (AC turns "document management system development" into CMS development and student-project titles) |
| operations management software | SAAS | n/f | Directional |
| operations consultant | HIRE + JOB | 1,900 | Moderate |

### 3.2 Intent and modifiers
- **The "SOP" abbreviation is unsafe globally.** In the US and India it is shared with *statement of purpose*. Spell out **"standard operating procedures"** in titles and H1s; use "SOP" only in body copy. (Strong)
- Generic system terms return SaaS (confirming principle #33 outside India). But **"custom" alone does not flip approval workflows**: "custom approval workflow" returns platform help pages (NetSuite, Zoho, SAP), because buyers of those platforms configure approvals inside them. The flip needs a provider noun: **"development", "company", "services", "built for"**. (Moderate)
- SOP and process-documentation services exist globally but the results page is freelance marketplaces. A page aimed at established firms should frame this as **operations systems / process design**, with SOPs as a deliverable. (Moderate)

### 3.3 Demand signals
- Measured HIRE demand for the operations-system build itself is low or not measurable with free tools. The larger, measurable pools are INFO ("process documentation" 2,900) and SAAS ("approval workflow software" 320 at high CPC). (Moderate)
- Treat this area as **sections and case studies** under a broader page rather than as head-term pages, unless the sitemap topic decides otherwise. (Directional)

### 3.4 Question phrases
- how to write SOPs for a business / an SOP for a company (AC)
- how to document business processes / best way to document business processes (AC)
- how to systemize your business (AC)
- what is an approval workflow (AC)
- how to automate approvals (AC; completions are Teams, SharePoint, Salesforce, Power Automate, i.e. tool-specific)
- document management vs document control (AC)
- how to create a document management system (AC)

---

## 4. Finance systems (cash visibility, receivables, forecasts, dashboards)

### 4.1 Candidate phrases
| Phrase | Intent | Volume | Evidence |
|---|---|---|---|
| financial dashboard / finance dashboard | INFO + SAAS | 1,600 | Strong |
| CFO dashboard | INFO (examples, templates) | 170 | Strong |
| cash flow dashboard | INFO + SAAS | 110 ($101.78 CPC) | Strong |
| custom financial dashboard / financial dashboard development | HIRE | n/f | Directional (no AC completions; WS shows Fiverr, Upwork and dashboard-development agencies) |
| custom dashboard development (company) | HIRE | n/f | Directional (AC adds "company") |
| Power BI consultant / Power BI consulting (services) | HIRE | 1,300 / 590 ($115 CPC) | Strong |
| accounts receivable automation | SAAS | 880 ($102 CPC); parent "accounts receivable software" 2,900 | Strong |
| cash flow forecasting software | SAAS | n/f | Moderate (AC: Float, Xero, "best … for small business") |
| fractional CFO / fractional CFO services | HIRE (adjacent model) | 12,100 / 2,400 | Strong; ET growth +867% (long window) |
| FP&A consultant / financial forecasting consultant | JOB-heavy | n/f | Directional |
| management reporting (system) | INFO | n/f | Directional |

### 4.2 Intent and modifiers
- Every generic finance phrase is SAAS or INFO (templates, Excel, Power BI examples). (Strong)
- The phrases that flip to a provider are **tool-named consulting** ("Power BI consultant/consulting services", 1,300) and **"development" + "company"** ("custom dashboard development company"). "Custom financial dashboard" on its own has no measurable demand. (Moderate)
- The best-funded global demand near this area is **"fractional CFO"** (12,100, high CPC). It is a different service (an outsourced finance executive), but it signals the buyer's underlying need: finance visibility and control without a full-time hire. (Strong for the demand; unverified as a fit)

### 4.3 Demand signals
- Very high CPCs ($100+) on "cash flow dashboard", "accounts receivable automation" and "Power BI consulting" show strong commercial value per click, mostly bid by SaaS vendors and BI consultancies. (Strong)
- One vendor (RaftLabs, via WS) prices a custom cash-visibility tool at $30k–70k over 14–18 weeks. Single vendor claim. (Unverified)

### 4.4 Question phrases
- how to forecast cash flow / how to project cash flow (AC)
- how to reduce accounts receivable / debtor days (AC; "debtor days" is UK and India usage)
- what should be on a CFO dashboard / CFO KPIs (SD related: "kpi for cfo" 90, "cfo kpi" 140)
- financial dashboard examples (SD 260)
- what is a fractional CFO / what does a fractional CFO do (SD 1,600 / 260)
- management reporting vs financial reporting (AC)
- build vs buy (see §5) applies here too

---

## 5. Custom software, apps, CRM, ERP, billing

### 5.1 Candidate phrases
| Phrase | Intent | Volume | Evidence |
|---|---|---|---|
| custom software development | HIRE + INFO | 3,600 · UK 720 | Strong |
| custom software development company | HIRE | 3,600 · UK 590 · UAE 0 | Strong (UAE 0 is unexpected; see §9(c)) |
| custom software development services | HIRE | 1,900 · UK 320 | Strong |
| software development services | HIRE | 2,900 | Strong |
| bespoke software development (company) | HIRE | US 260 · **UK 590** (company 390; developers 320; "…uk" 260) | Strong |
| custom web application development / web app development services | HIRE | 590 / 2,400 | Strong |
| mobile app development company / app development company | HIRE | 5,400 / 8,100 | Strong (AC: heavily city-suffixed in the US: New York, Houston, Austin, Dallas) |
| custom business software (development) | HIRE | 260 | Strong |
| custom CRM development | HIRE | 480 (related: "custom crm system" 1,900; "custom crm" 1,600; "custom crm software" 590) | Strong |
| custom CRM development services / company / agency | HIRE | in the same cluster | Strong (AC) |
| bespoke CRM (system / development) | HIRE | n/f | Directional (AC: "uk", "midlands", "system cost") |
| custom ERP / custom ERP development | HIRE | 390 / 210 | Strong |
| custom billing software / custom invoicing software | Mixed | n/f | Directional (AC: "customized billing software development", "custom billing system"; "custom invoicing" completes to "what is the best invoicing software") |
| internal tools development | JOB | n/f | Directional (AC: all job completions) |

### 5.2 Intent and modifiers
- Same rule as India, confirmed globally: **"custom" + "development" + "company/services"** returns providers; "CRM", "ERP", "billing software" on their own return SaaS. (Strong)
- **"Custom CRM system"** (1,900) is larger than "custom CRM development" (480). The buyer often names the *thing* rather than the *service*. Both sit in one intent cluster. (Moderate)
- **UK English uses "bespoke"** for the same intent. UK volume: "custom software development" 720 versus "bespoke software development" 590, so the two are comparable and both are worth carrying (custom in the H1, bespoke in body copy and metadata). In the US, "bespoke" is a minor variant (260). (Strong)
- "Billing software" in India means GST billing products; globally "billing software" leans to SaaS and medical billing. Use **"custom billing and invoicing system"** for the build intent. (Directional)
- "Off the shelf" is the global term for ready-made software; this is the vocabulary for the build-versus-buy content. (AC, strong)

### 5.3 Demand signals
- This is the largest location-neutral HIRE pool across StraViTech's scope after marketing: about **3.6k (US) and 0.7k (UK)** for the core phrase, CPC $48–67, which signals strong competition. (Strong)
- US autocomplete attaches city names to "mobile app development company", meaning US buyers search locally for app developers. A location-neutral page will compete mostly for the un-suffixed phrase. (Moderate)

### 5.4 Question phrases
- how much does custom software (development) cost (AC; completions include "in 2026", "in Australia")
- how much does it cost to build a custom CRM (AC)
- average ERP cost (AC)
- custom vs off the shelf software / bespoke vs off the shelf (AC; several phrasings)
- build vs buy software (pros and cons, decision matrix) (AC)
- custom CRM vs Salesforce / is CRM the same as Salesforce (AC)
- what is bespoke software / bespoke software examples (SD 110; AC)
- how long does it take to build custom software (AC returned nothing specific; directional)
- who owns the source code (AC returned no business-relevant completions; still a valid buyer FAQ, unverified as a search)

---

## 6. Business automation (workflow, WhatsApp, communication)

### 6.1 Candidate phrases
| Phrase | Intent | Volume | Evidence |
|---|---|---|---|
| business process automation | INFO + SAAS | 1,900 (cluster "automated business processes" 4,400) | Strong |
| business process automation services | HIRE | 390 ($50.94 CPC) | Strong |
| business automation consultant / consulting | HIRE | 210 / 210 | Strong |
| automation consultant / consulting | HIRE | 480 | Strong |
| workflow automation | SAAS + INFO | 4,400 | Strong |
| workflow automation services / solutions | HIRE | 170 / 260 | Strong |
| AI automation agency | HIRE | 1,900 (agencies 880) | Strong; AC also shows "how to start", "reddit", "course" (business-opportunity intent) |
| business automation agency | HIRE | 480 | Strong |
| automation agency | HIRE | 390 | Strong |
| n8n agency / Zapier consultant / Make expert | HIRE (tool-specific) | n/f | Directional |
| WhatsApp Business API | SAAS + NAV | US 14,800 · UAE 880 | Strong |
| WhatsApp API integration | HIRE + INFO | 110 | Strong |
| WhatsApp automation | SAAS (tools) | 260 | Strong |
| WhatsApp chatbot development (company) | HIRE | n/f | Directional (AC: "company dubai", "cost") |

### 6.2 Intent and modifiers
- Global buyers say **"automation agency"** and **"AI automation agency"** far more than "business automation services". "AI automation agency" (1,900) is the largest HIRE phrase in this area, but about half its autocomplete is people wanting to *start* such an agency. (Strong)
- Flip modifiers: **"services", "agency", "consultant/consulting", "integration", "development"**. "Workflow automation" alone is SaaS (Zapier, Power Automate); "workflow automation services" is providers. (Strong)
- WhatsApp: the API head term (14,800 US) is mostly developers and businesses looking for Meta's product and pricing. The HIRE phrases are small: **"WhatsApp API integration"**, **"WhatsApp chatbot development"**. Autocomplete ties WhatsApp provider intent to **Dubai/UAE** and India, not to the US or UK. (Moderate)

### 6.3 Demand signals
- "AI" is now the default qualifier in this area (AC: "ai workflow automation services", "claude workflow automation", "n8n workflow automation services"). Automation pages that never mention AI will miss most current phrasing. (Moderate)
- WhatsApp as a channel matters for UAE, India and other WhatsApp-first markets; it is a minor term in US/UK B2B search. Keep it as a section or system page, not a headline proposition, which also matches the audience guidance in CLAUDE.md. (Moderate)

### 6.4 Question phrases
- how to automate business processes (with AI) (AC)
- what business processes can be automated (no AC completions; still a classic guide question; directional)
- how much does the WhatsApp Business API cost / cost per message (AC; US and UK)
- WhatsApp Business API pricing / charges (AC; UAE and India)
- is Zapier a CRM / Zapier examples (AC; shows tool confusion worth addressing)
- what is a WhatsApp chatbot (AC)

---

## 7. Digital marketing (website, SEO, AI search, Google Business Profile, social)

### 7.1 Candidate phrases
| Phrase | Intent | Volume | Evidence |
|---|---|---|---|
| web design company | HIRE | 22,200 | Strong |
| web design agency | HIRE | 12,100 · UK 4,400 | Strong |
| website development company / web development company | HIRE | 8,100 | Strong |
| web development agency | HIRE | 2,900 | Strong |
| SEO services | HIRE + INFO | 90,500 | Strong |
| SEO agency | HIRE | 40,500 · UK 8,100 | Strong |
| SEO company | HIRE | 33,100 · UAE 590 (UAE "dubai seo company" 8,100) | Strong |
| digital marketing agency | HIRE | 60,500 · UAE 2,400 ("…dubai" 5,400) | Strong |
| digital marketing company | HIRE | 12,100 | Strong |
| B2B digital marketing agency / B2B marketing agency | HIRE | 1,000 / 2,900 | Strong |
| social media management agency / social media marketing agency | HIRE | 1,600 / 18,100 | Strong |
| generative engine optimization (GEO) | INFO, emerging HIRE | 2,400 | Strong for volume; ET/Rankability report the GEO/AEO terms plateaued at small volumes in early 2026 |
| answer engine optimization (AEO) | INFO | 880 | Strong |
| AI SEO (cluster) | INFO + SAAS (tools) | 8,100 | Strong |
| AI SEO agency / services / companies | HIRE | 480 / 590–720 / 320 | Strong |
| AI search optimization | INFO + HIRE | 390 | Strong |
| LLM SEO (agency / company) | HIRE | n/f | Directional |
| Google Business Profile management | HIRE + SAAS (tools) | 14,800 | Strong |
| Google Business Profile optimization (service) | HIRE + INFO | 4,400 | Strong |
| Google My Business management (services) | HIRE | 5,400 | Strong |

### 7.2 Intent and modifiers
- Generic marketing phrases are already provider intent; the risk is not SaaS but **local packs and directories** (Clutch, DesignRush, UpCity lists) and city suffixes. US autocomplete attaches cities to "seo agency", "web design agency" and "digital marketing agency". (Strong)
- **"Agency" versus "company"** depends on the service in global English: SEO agency (40,500) > SEO company (33,100); digital marketing agency (60,500) >> company (12,100); but web design **company** (22,200) > agency (12,100). (Strong)
- AI search terminology is unsettled: GEO, AEO, AI SEO, LLM SEO, AI search optimization. Buyers' own question phrasing is plainer: **"how to get my business on ChatGPT"**, "how to rank in AI Overviews". A page should carry the plain phrasing in the title and the acronyms in the body. (Moderate)
- GBP "management" phrases mix providers and management software (e.g. tools listed in AC). Flip with **"services", "agency"**. (Moderate)

### 7.3 Demand signals
- By far the largest HIRE volumes across StraViTech's scope are here (tens of thousands a month in the US), with the hardest competition. Location-neutral ranking for these heads is not realistic early; long-tail and B2B qualifiers are. (Strong)
- AI-search demand is real and growing in general (Rankability: general AI search demand roughly ×3.6 since 2022), but the GEO/AEO labels themselves are small and plateauing. (Moderate; vendor sources)

### 7.4 Question phrases
- how much does a website cost for a business / a company / per month (AC)
- how much does SEO cost (per month; UK) (AC)
- how to get your business on / recommended by / found on ChatGPT (AC; many phrasings)
- how to rank in Google AI Overviews (AC)
- AEO vs SEO / AEO vs GEO (AC)
- how to optimize Google Business Profile (for local SEO) (AC; SD 260)
- what is a Google Business Profile / is Google My Business the same as Google Business Profile (AC)

---

## 8. Cross-cutting: modifiers that flip results to providers

| Modifier | Effect (global) | Evidence |
|---|---|---|
| **development** (+ company / services) | Flips software terms (CRM, ERP, dashboard, app) from SaaS to builders | Strong |
| **custom** | Necessary but not sufficient: "custom approval workflow" still returns platform help pages | Moderate |
| **bespoke** | UK equivalent of custom; comparable UK volume | Strong |
| **services** | Flips automation, consulting and GBP terms to providers | Strong |
| **agency** | Strongest HIRE noun for marketing and automation in US/UK | Strong |
| **company / firm** | HIRE for software and web design; "firm" for consulting | Strong |
| **consultant(s) / consulting** | HIRE, but attracts job intent; "consulting" and plural "consultants" are cleaner | Moderate |
| **integration** | Turns WhatsApp/API terms into implementation intent | Moderate |
| **cost / price** | Present in every area, globally; FAQ material | Strong |
| Noise modifiers to avoid in targets | *software, tool, app, free, template, example, Excel, salary, jobs, course, certification, meaning* | Strong |

---

## 9. Findings requested

### (a) Strongest location-neutral targets per area
| Area | Primary target (HIRE) | Supporting phrases | Evidence |
|---|---|---|---|
| 1. Consulting / growth | **business growth consultant(s) / consulting (services)** | business process improvement consultant; OKR consulting | Strong |
| 2. Organisational structure | **organisational (organizational) design consultant / consulting firm** | guides: RACI, delegation of authority matrix, accountability chart vs org chart | Strong (low volume) |
| 3. Operations systems | No strong standalone HIRE head. Best: **business process improvement / operations consulting**, with "standard operating procedures" spelled out | business process documentation | Moderate |
| 4. Finance systems | No strong standalone HIRE head. Best: **custom financial dashboard development** (unmeasured) beside **Power BI consulting** (measured, if the stack fits) | cash flow dashboard; CFO dashboard (guides) | Moderate |
| 5. Custom software | **custom software development company / services** | custom CRM development (and "custom CRM system"); custom ERP development; custom web application development; bespoke software development (UK) | Strong |
| 6. Automation | **business process automation services** and **(AI) automation agency** | workflow automation services; WhatsApp API integration | Strong |
| 7. Digital marketing | Long tail over heads: **B2B digital marketing agency**, **Google Business Profile management services**, **AI SEO services / generative engine optimization** | web design company; SEO agency (heads, very competitive) | Strong |

### (b) Where global and India phrasing differ
| Topic | India (workbook) | Global (this pass) | Evidence |
|---|---|---|---|
| Google's local listing | "Google My Business" beats "Google Business Profile" (Trends 88 vs 67) | **Same pattern globally**: US 246k vs 201k; UK 60.5k vs 40.5k; UAE 14.8k vs 6.6k. Not an India-specific difference. For services, US "Google Business Profile management" (14,800) outranks "Google My Business management" (5,400) | Strong (close-variant grouping in Ads data, so the head-term gap may be overstated) |
| Website service noun | "website development company" | US prefers **"web design company"** (22,200) over "website development company" (8,100) | Strong |
| Marketing provider noun | "… company in Pune" | **"agency"** for SEO and digital marketing; "company" only for web design | Strong |
| Software | "custom software development company" | Same in the US; UK adds **"bespoke"** at comparable volume | Strong |
| SOP | "SOP" | Spell out "standard operating procedures"; "SOP" collides with statement of purpose | Strong |
| Spelling | — | "organisational" (UK) and "organizational" (US) are treated as close variants; UK search uses both | Moderate |
| Receivables | "outstanding payments", "debtors" | US "accounts receivable" (AR automation 880); UK and India "debtor days" | Moderate |
| Billing | "billing software" (GST billing products) | "invoicing" and "billing system"; "billing software" leans to SaaS and medical billing | Directional |
| WhatsApp | Major channel | Provider intent concentrated in UAE and India; minor in US/UK B2B search | Moderate |
| Part-time leadership | Not present | **"fractional COO / CFO"** is a large, growing Western category adjacent to StraViTech's offer | Strong |
| Frameworks | Not present | OKR, EOS, Scaling Up and "accountability chart" are recognised Western terms; EOS terms are trademarked | Moderate |
| Size qualifier | "for small business", "for MSME/SME" | "for small business / startups"; no searches qualify by mid-size | Directional |
| Delivery challan, GST | Present | No global equivalent; exclude | Strong |

### (c) Gaps not resolved with free tools
1. **Google Trends** was unreachable (HTTP 429), so there are no first-hand trend lines or regional comparisons in this pass.
2. **Exact-phrase volumes** are not available: Ads data groups close variants, and many long-tail build-intent phrases (custom financial dashboard, custom DMS, custom approval workflow, custom billing system, WhatsApp chatbot development) had no cached figure. Their demand is unknown, not zero.
3. **UAE coverage is thin and partly contradictory**: "custom software development company" returned 0 for the UAE while autocomplete suggests "… in Dubai" exists. UAE demand appears to be Dubai-suffixed; location-neutral UAE volume is unresolved.
4. **Global English beyond US/UK/UAE** (Australia, Canada, Singapore, South Africa) was not measured; the free API allowance (about 20 lookups a day) was used on the US, UK and UAE.
5. **Keyword difficulty** (KD) and backlink profiles of the global results pages were not measured; only CPC and results-page composition are available as competition proxies.
6. **People Also Ask** boxes were not visible through the tools available; question phrases come from autocomplete and related-search data instead.
7. **Autocomplete contamination**: suggestions were requested from an Indian IP, so market-specific suggestions under `gl=us/gb/ae` are partly Indian. Market-only suffixes are reliable; shared suffixes are not proof of non-Indian demand.
8. **EOS implementer = 0** is almost certainly a data gap; framework-branded demand (EOS, Scaling Up) is unmeasured.

---

## 10. Notes for the sitemap topic (not decisions)
- Software (§5) and marketing (§7) carry most of the measurable global HIRE demand; structure (§2), operations (§3) and finance (§4) are informational-led and suit guides that link into service pages.
- Several areas have no measurable standalone build-intent head term (§3, §4). The sitemap discussion should decide whether those become their own pages (for proposition and conversion reasons) or sections under broader pages (for search reasons).
- "Fractional COO/CFO" demand is a positioning question, not only a keyword one, and needs a founder view before any targeting.
