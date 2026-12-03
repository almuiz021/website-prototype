# 3.3 Service Page Template

**Status:** ☑ signed off ("agreed", 2026-11-27). Decisions: D62, D63.
**Used by:** all 16 service pages (`sitemap.md` §1). **One template, filled per page** (principle 19), so the pages read as one method.
**Reader:** the evaluator on system pages (often a functional head), always linked back to the owner's outcome so the page can be forwarded upwards (D27). The three consulting pages lean to the founder or MD (§4).
**What this is:** the section order, the job of each section, its content source and its rules. **No copy**: all wording is placeholder for meaning (Phase 5). Look and motion: Phase 4.

---

## 1. The page in one view

```
┌──────────────────────────────────────────────────────────────────┐
│ HEADER                                                           │
│ Home › Services › Custom CRM development           (breadcrumb)  │
├──────────────────────────────────────────────────────────────────┤
│ 1  HERO          eyebrow: area label (Operations)                │  Attention
│                  H1: the outcome, in buyer words, with the page's │
│                      search phrase                                │
│                  subline: what is built or delivered              │
│                  [Schedule a free call]  WhatsApp  · microcopy    │
│                  visual: problem → solution animation (D62)       │
├──────────────────────────────────────────────────────────────────┤
│ 2  SIGNS         "Is this you?" 3–4 calm signs for this service   │  Recognition
├──────────────────────────────────────────────────────────────────┤
│ 3  WHAT CHANGES  3–4 strong-state statements (the result)         │  Belief
├──────────────────────────────────────────────────────────────────┤
│ 4  WHAT'S        H2 with the search phrase                        │  Belief
│    INCLUDED      6 deliverable tiles (named modules / documents)  │
│                  → topic text link: "Talk to us about your CRM →" │
├──────────────────────────────────────────────────────────────────┤
│ 5  HOW IT'S      the 5 stages applied to this service:            │  Safety
│    DELIVERED     what you do · what you receive (per stage)       │
├──────────────────────────────────────────────────────────────────┤
│ 6  PART OF       the area: way of working + this system           │  Reframe
│    {AREA}        → How we work #area · the paired consulting page │
├──────────────────────────────────────────────────────────────────┤
│ 7  CLIENT WORK   1–2 case studies that used this service          │  Trust
├──────────────────────────────────────────────────────────────────┤
│ 8  FAQ           4–7 questions only this page answers (schema)    │  Safety
├──────────────────────────────────────────────────────────────────┤
│ 9  RELATED       2–4 related services · 1 guide                   │  (links)
├──────────────────────────────────────────────────────────────────┤
│ 10 CTA BAND      page-specific hook · CTA · WhatsApp (topic       │  Action
│                  pre-filled) · what happens next                  │
├──────────────────────────────────────────────────────────────────┤
│ FOOTER                                                           │
└──────────────────────────────────────────────────────────────────┘
```

Order follows the persuasion flow (principle 9). Section 6 "Practical details" was removed by the founder (D62). It merges the strongest parts of the references: Local Plus (live mock hero, "What you'll get from our [keyword]", page-unique FAQ, related resources), Pronttera (outcome H1 with the system in the subhead, deliverables, case cards, ownership FAQs) and EOS (fixed fields per stage).

## 2. Sections

### 1. Hero
| | |
|---|---|
| **Job** | Tell the reader in one look what result this service creates and what gets built |
| **Content** | Breadcrumb. Eyebrow: the area label, linking to `/how-we-work/#{area}`. **H1:** the result for the buyer, in buyer words, containing the page's search phrase (`keyword-page-map.md` §2.2), ≤ ~12 words, never starting with "We" (D39). **Subline:** names the system or deliverable (principle 7: business state first, system second). Primary + WhatsApp + microcopy (D43, D44) |
| **Visual (D62)** | A **problem → solution animation**: a short silent story (≈10–12 s, 3–4 beats) showing the situation calmly, then StraViTech's change arriving in its cyan, then the way of working or system in action (an illustrative mock where a system exists, e.g. a CRM pipeline; a visual of the way of working where none does, e.g. a target cascading from year to week on the growth strategy page), ending on the result. Plays once, then rests on the result frame with gentle motion and a pause/replay control (same behaviour as the Home hero, D59). Mobile: simplified, same beats |
| **Visual rules** | The problem beat is shown as a calm sign, never chaos, alarm or a stressed person (D33, voice guide §3.5). Colour language is decided in Phase 4 (principle 31): StraViTech's cyan marks the change, as on the Home hero. Finished frame (the result) ships in the HTML; `role="img"` with a full-sentence `aria-label` describing before and after; mock text `data-nosnippet`. Built in HTML/CSS/SVG from the shared motion library (principle 30), not video |
| **Rules** | No place names (D49). No figures or guarantees. Finished frame in the HTML |

### 2. Signs
| | |
|---|---|
| **Job** | The evaluator recognises the situation that led them to search |
| **Content** | 3–4 calm, observable signs specific to this service, drawn from the area's signs (`pain-outcome-map.md` §2) and the evaluator triggers (E1–E5, `reader-profile.md` §2) |
| **Rules** | Signs, not pain (D33): observable, no fear, no blame, no numbers. Company level (D4) |

### 3. What changes
| | |
|---|---|
| **Job** | Show the result the system or service creates, in the owner's terms |
| **Content** | 3–4 present-tense strong-state statements specific to this service, from the area's strong state (`pain-outcome-map.md` §2) |
| **Rules** | Deliverable states only (P12); hedge where others decide (rankings, principle 18). This is where the owner's outcome is stated for a forwarded page |

### 4. What's included
| | |
|---|---|
| **Job** | Make the offer concrete: named things the client receives (principle 11) |
| **Content** | H2 carrying the search phrase (Local Plus pattern: "What you get from our {service}"). **6 tiles**, each a named module or deliverable with one line (e.g. CRM: lead pipeline, customer records, follow-up reminders, quotes, reports, role-based access). Sections that are not pages yet (`keyword-page-map.md` §2.3) appear here as tiles on their host page (e.g. WhatsApp on the automation page) |
| **Rules** | Never "everything custom-built" (D25); describe what each part does. One topic text link after the tiles (cta-system §2.4) |

### 5. How it's delivered
| | |
|---|---|
| **Job** | Show a plan comes before the build, and what the client does and receives at each step |
| **Content** | The same five stages (D36), compact, each with **what you do** and **what you receive** for this service (the full four fields live on How we work). Stage 1 marked free. Indicative timeline only once confirmed, footnoted "indicative, scoped per engagement" (Pronttera pattern) [confirm durations, Q6] |
| **Rules** | Same stage names everywhere (engagement-process rule 1). Owner involvement never promised as minimal (D31) |

### 6. Part of {area}
| | |
|---|---|
| **Job** | Show the pattern (D23): a way of working plus a system. Place this service in the model |
| **Content** | The area label + descriptor (D19), one line on the way of working, one on the system, and links: How we work `#{area}` and the paired page (system page ↔ its consulting page, e.g. Approval workflow ↔ Organisational structure consulting; Operations management system ↔ Business process improvement) |
| **Rules** | Areas are domains, not steps (D7). Small block, not a sales pitch |

### 7. Client work
| | |
|---|---|
| **Job** | Proof that StraViTech has built this, for real businesses |
| **Content** | 1–2 problem story cards (D41): problem as title, client named, link. **Plus one client testimonial about this service** where an approved one exists (D69), shown as a single quote card. Where no story exists yet, an observation (D41) linked to the area, never labelled a case study (D55) |
| **Rules** | No results unless real and attributed (principle 12). The SEO page shows method only until real results exist (`keyword-page-map.md` §5) |

### 8. FAQ
| | |
|---|---|
| **Job** | Answer search questions and hesitations specific to this service |
| **Content** | 4–7 page-unique questions: cost drivers (no prices, D10), timeline, custom vs ready-made, ownership, fit with existing software, adoption/training, plus the search questions mapped in 2.1 and the workbook. Final assignment in 3.5 |
| **Rules** | Native `<details>`, answer first, FAQPage JSON-LD; no question repeated on any other page (principle 34) |

### 9. Related
| | |
|---|---|
| **Job** | Keep the reader moving; build internal links (principle 38) |
| **Content** | 2–4 related services from `ia-spec.md` §7, one guide where one exists, typed and descriptive anchors |
| **Rules** | No links to location pages (D49) |

### 10. CTA band
| | |
|---|---|
| **Job** | Action, with safety beside it |
| **Content** | Page-specific positive hook heading from this service's strong state (cta-system §2.2), primary + WhatsApp with a topic pre-filled message (cta-system §4), "what happens next" (3 steps) |
| **Rules** | Upside only; no urgency |

## 3. Page-wide rules
- **Unique content dominates** (principle 22): sections 1–4, 7 and 8 and each hero animation are made for each page; only the CTA band frame and the stage names repeat.
- **No ownership or support claims on service pages** (D62): "you own the code and data" and similar lines are not shown. Fit with existing systems, ownership and support may appear only as FAQ answers if 3.5 assigns them.
- **Length:** ~1,000–1,500 words of page copy, enough to own the search intent without padding.
- **Schema:** Organization `@id` (global), Service (name, description, `provider` → Organization, `areaServed` India + worldwide per D52), BreadcrumbList, FAQPage.
- **Mobile (375px):** tiles stack two-up then one-up; stages become a vertical list; the sticky WhatsApp/call bar appears after the hero.
- **No JS needed** to read anything; motion enhances only.

## 4. Variants inside the one template

| Variant | Pages | Differences |
|---|---|---|
| **System pages** | Custom software, mobile apps, CRM, ERP, billing, financial system, operations management system, automation, approval workflow | As above. The hero's solution beat shows an illustrative mock of the system |
| **Consulting pages** | Growth strategy, organisational structure, business process improvement | Reader leans to the founder/MD. Section 4 tiles are documents and working sessions (e.g. org chart, authority matrix, meeting rhythm). The hero's solution beat shows the way of working (e.g. a target cascading, decision lines connecting roles). Section 6 links to the paired system page |
| **Presence pages** | Digital marketing, website, SEO, Google Business Profile | The hero's solution beat shows the business becoming visible (e.g. appearing in search and AI answers, enquiries arriving). Results claims hedged (platforms decide rankings, principle 18) |

## 5. Open questions
None. Hero visual settled by D62.
