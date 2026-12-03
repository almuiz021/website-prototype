# 3.2 How We Work Page and Services Page

**Status:** ☑ signed off ("agreed", 2026-11-27). Decision: D64.
**Why these two pages:** with no area pages (D54), the four areas live on **How we work** (the method) and on the **Services** page (the groups). Together they replace the area hub template.
**What this is:** section order, job, content source and rules. **No copy** (Phase 5); look and motion in Phase 4.

---

# Part A: How we work (`/how-we-work/`)

**Reader:** the founder or MD (D27). **Search:** brand and method; supports informational phrases such as "how to systemise a business" (`keyword-page-map.md` §2.1). No place names (D49).
**Job of the page:** explain how StraViTech makes a business grow: **four areas** (what StraViTech works on) and **five stages** (how an engagement runs). Every service page and the Home page link here (`ia-spec.md` §6).

## A1. The page in one view

```
┌──────────────────────────────────────────────────────────────────┐
│ HEADER                                                           │
├──────────────────────────────────────────────────────────────────┤
│ 1  HERO          H1: about the reader's outcome                  │  Attention
│                  subline: four areas, a plan first, then the build│
│                  [Schedule a free call]  WhatsApp                 │
│                  visual: the Home building, still, parts labelled │
├──────────────────────────────────────────────────────────────────┤
│ 2  THE IDEA      many signs come from four areas · in each area,  │  Reframe
│                  a way of working + a system that holds it        │
│                  "a business may need one, several or all four"   │
├──────────────────────────────────────────────────────────────────┤
│    [ Vision · Structure · Operations · Presence ]  sticky tabs    │
├──────────────────────────────────────────────────────────────────┤
│ 3  VISION        #vision      label + descriptor                 │  Recognition
│ 4  STRUCTURE     #structure   signs → strong state               │  → Belief
│ 5  OPERATIONS    #operations  what we design · what we build      │
│ 6  PRESENCE      #presence    its services → links               │
├──────────────────────────────────────────────────────────────────┤
│ 7  TOGETHER      the overall outcome: say yes to more demand,     │  Belief
│                  without the owner stretching further             │
├──────────────────────────────────────────────────────────────────┤
│ 8  FIVE STAGES   understand → identify gaps → growth plan →       │  Safety
│                  implement → measure and improve                  │
│                  each: what it is · what you do · what you        │
│                  receive · what happens next · stage 1 is free    │
├──────────────────────────────────────────────────────────────────┤
│ 9  YOUR TIME     where the owner's time goes, stage by stage      │  Safety
├──────────────────────────────────────────────────────────────────┤
│ 10 CLIENT WORK   2–3 case studies, each tagged with its areas     │  Trust
├──────────────────────────────────────────────────────────────────┤
│ 11 FAQ           5–7 questions only this page answers (schema)    │  Safety
├──────────────────────────────────────────────────────────────────┤
│ 12 CTA BAND      positive hook · CTA · WhatsApp · what happens    │  Action
│                  next                                             │
└──────────────────────────────────────────────────────────────────┘
```

## A2. Sections

### 1. Hero
| | |
|---|---|
| **Job** | Say what this page explains, in terms of the reader's result |
| **Content** | H1 about the reader's outcome (D39: never "We…"), ≤ ~12 words. Subline: four areas, a plan made for the business, then the build (positioning §4). Primary + WhatsApp + microcopy |
| **Visual (D64)** | The finished building from the Home hero (D59), still, with its four parts labelled: blueprint = Vision, frame = Structure, floors = Operations, sign = Presence. Reuses the Home artwork |

### 2. The idea
| | |
|---|---|
| **Job** | The reframe: the signs a business shows come down to four areas; in each, StraViTech pairs a way of working with a system that holds it (D23) |
| **Content** | A short bridge (principle 3) and the pattern in one line, with a single example (Structure: who approves what + the approval system). States that a business may need one, several or all four (capability model §1) |
| **Rules** | Areas are domains, not steps: never numbered (D7) |

### 3–6. The four areas (one block each, identical structure)
| Field | Content source |
|---|---|
| **Anchor** | `#vision`, `#structure`, `#operations`, `#presence` (linked from every service page and the Services menu, `ia-spec.md` §6) |
| **Label + descriptor** | D19; capability model §1 |
| **Outcome word** | Direction · Accountability · Execution · Visibility, as on the Home hero captions (D59) |
| **Signs** | 3–4 calm signs (`pain-outcome-map.md` §2, D33) |
| **Strong state** | 3–4 present-tense statements (same source) |
| **What StraViTech designs** | The way of working (capability model §1) |
| **What StraViTech builds** | The systems (capability model §1) |
| **Services** | Links to that area's service pages, in the same order as the Services menu (D58) |
| **Visual** | A small still of that area's moment from the Home hero building (blueprint, frame, floors, sign), for continuity [Phase 4] |

- A **sticky tab bar** (Vision · Structure · Operations · Presence) appears once the reader reaches section 3, so they can jump between areas and see where they are. All four blocks are in the HTML (visible to search and without JS); the tabs only scroll to anchors.

### 7. Together
| | |
|---|---|
| **Job** | What all four add up to |
| **Content** | The overall outcome (D34), shown with the finished building: all four parts together (D79) |

### 8. The five stages
| | |
|---|---|
| **Job** | Show exactly how an engagement runs and that the first step is small and safe |
| **Content** | All five stages (D36) with the four fixed fields: what it is · what you do · what you receive · what happens next (principle 21, `engagement-process.md` §2). Stage 1 marked free |
| **Rules** | Same stage names everywhere. Facts marked [confirm] in `engagement-process.md` §4 are filled before Phase 5 or left out. Ownership of software and data is **not** listed under "what you receive" (consistent with D62) |

### 9. Your time
| | |
|---|---|
| **Job** | Answer the owner's top hesitation, H1 "I don't have time" (D30), honestly |
| **Content** | Where the owner's time goes per stage (`engagement-process.md` §3): most at the start, lighter later; the work exists to give that time back. Never "minimal involvement" (D31). Shown (D64); per-stage facts [confirm] before Phase 5 |

### 10. Client work
| | |
|---|---|
| **Job** | Proof the method runs in real businesses |
| **Content** | 2–3 problem story cards (D41), each tagged with the areas it touched |

### 11. FAQ
| | |
|---|---|
| **Content** | 5–7 questions unique to this page, e.g. do I need all four areas · can we start with one system · how long does an engagement take · what does the first call cover · what does the growth plan look like. Final list in 3.5 |
| **Rules** | `<details>`, answer first, FAQPage JSON-LD, no repeats elsewhere |

### 12. CTA band
Positive hook from the overall outcome (cta-system §2.2), primary + WhatsApp, "what happens next".

## A3. Page-wide rules
- **Long page by design** (it replaces four hub pages): every block stays tight; the sticky tabs keep it navigable. Target ~1,800–2,500 words.
- **Schema:** Organization `@id`, WebPage, FAQPage. Optionally HowTo is **not** used (it is a service process, not instructions).
- **Mobile:** tabs become a horizontally scrollable bar; each area block stacks; stages become a vertical list.

---

# Part B: Services page (`/services/`)

**Reader:** both (owner and evaluator). **Search:** navigational ("StraViTech services"); its title uses buyer words covering the range (consulting, custom software, digital marketing). **Job:** show every service at a glance, grouped by area, and route the reader to the right page.

## B1. The page in one view

```
┌──────────────────────────────────────────────────────────────────┐
│ 1  HERO          H1 in buyer words (consulting, software and      │
│                  digital marketing services) · one-line intro     │
├──────────────────────────────────────────────────────────────────┤
│ 2  VISION        label + descriptor                              │
│                  [Growth strategy consulting]                     │
│    STRUCTURE     [Organisational structure consulting]            │
│                  [Approval workflow system]                       │
│    OPERATIONS    [Business process improvement] [Custom software] │
│                  [Mobile apps] [CRM] [ERP] [Billing] [Financial   │
│                  system] [Operations system] [Automation]         │
│    PRESENCE      [Digital marketing] [Website] [SEO and AI search]│
│                  [Google Business Profile]                        │
│                  each card: name · one line · link                │
├──────────────────────────────────────────────────────────────────┤
│ 3  NOT SURE      "Not sure where to start?" → the free call /     │
│    WHERE TO      How we work                                      │
│    START?                                                         │
├──────────────────────────────────────────────────────────────────┤
│ 4  CLIENT WORK   2–3 case studies                                 │
├──────────────────────────────────────────────────────────────────┤
│ 5  CTA BAND                                                       │
└──────────────────────────────────────────────────────────────────┘
```

## B2. Rules
- Groups and order exactly as the Services menu (D58); each group links to its area on How we work.
- Each card: service name (buyer words) + one line on the result + link. No prices (D10).
- "Not sure where to start?" is a positive invitation (cta-system rules), Pronttera's pattern: the free call is the answer.
- Short page (~400–600 words); no FAQ (FAQs live on the pages that own the intents, principle 34).
- Schema: Organization `@id`, ItemList of the 16 Service pages, BreadcrumbList not needed (top level).

---

## Open questions
None (Q1 and Q2 settled by D64).
