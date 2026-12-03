# How we work (`/how-we-work/`): Page Copy

**Status:** built in `prototype-dark/how-we-work/` (D137, D138; v2 visuals D139), awaiting founder review on the live page. Template: `docs/03-templates/how-we-work.md` Part A, amended by D113 (no "Together" section) and D137.
**Two builds (D140):** this file describes `/how-we-work/` (v2). `/how-we-work2/` is the first build with only §2 swapped for the ring story: its §3–6 use four dashboard scenes (scorecard, approvals, operations view, search), §8 uses the Home stage widgets, §10 three client cards with live windows, §12 the shared Home CTA; its sources are in `prototype-dark/tools/archive-v1/`. Copy is the same in both except §10 lede and §12. One version is chosen next.
**Reader:** founder or MD. **One point for the page:** growth comes from four areas, and every engagement runs in the same five stages, starting with a free conversation.
**Source of the build:** `prototype-dark/tools/hww-template.html` + `tools/build_how.py` (areas, stages, scenes) → `how-we-work/index.html`. Styles `css/how.css`, motion `js/how.js` (shares `js/main.js`).

## Page head
| Item | Copy |
|---|---|
| Title | How We Grow Businesses: Four Areas, Five Stages \| StraViTech |
| Meta description | How StraViTech plans and builds growth: four areas of your business, five stages from a free first conversation to measured results. |
| Schema | Organization, WebSite, WebPage, FAQPage (six questions below) |

---

## 1. Hero
**Content**
| Element | Copy |
|---|---|
| Eyebrow | How we work |
| H1 | A business built to *grow*, one area at a time. ("grow" in cyan; Q1 A, D137) |
| Lede | Four areas of your business, one plan made for it, then the systems that hold it in place. |
| Buttons | Schedule a free consultation · WhatsApp |
| Microcopy | Pick a time that suits you. We confirm within 24 hours. |
| Drawing tags | Vision · Direction · Structure · Accountability · Operations · Execution · Presence · Visibility (each links to its area) |

**UI.** Split screen: text left, a drawing sheet right (blueprint grid, crop marks, title block "Sheet 01 · Your business · front elevation · 4 parts"). The building in flat front elevation (D77) in four layers: blueprint (Vision), steel frame (Structure), lit floors (Operations), roof sign and people (Presence). Phones: text first, the drawing below with the four tags in its corners.

**Motion.** Headline lines rise; the drawing assembles in about 6 s, one area at a time, each tag arriving on a leader line as its part is drawn: the blueprint outline is drawn by a pen and turns dashed, the dimension line ticks up; columns rise, beams set, the cyan brace locks; floors fill bottom to top and windows light; the sign goes up and glows, people walk in. Then it lives quietly: work dots move along the floors, windows switch on and off, the sign breathes. Hovering or focusing a tag lights that part and dims the rest. Desktop: the sheet tilts slightly towards the cursor with a soft light, and as the hero scrolls away the four parts drift apart (exploded view, scrubbed both ways).

## 2. The idea (v2, D139)
**Content**
| Element | Copy |
|---|---|
| Eyebrow | The idea |
| H2 | Four areas decide how far a business can go. |
| Caption 1 | Growth depends on four areas of the business. |
| Caption 2 | In each one, we design the way of working. |
| Caption 3 | Then we build the system that keeps it running. |
| Caption 4 | A business may need one area, several or all four. |
| Ring labels | Vision · Direction, Structure · Accountability, Operations · Execution, Presence · Visibility; core "Together · Growth" |

**UI.** A centred cinematic stage: a ring cut into four pieces (one per area, each with its emblem), labels outside, a dark core. The four captions sit under it, one at a time, with a four-part progress bar and a pause/replay button. No cards, no dashboards. Without JS all four captions show as a paragraph and the ring is assembled.

**Motion (story on a clock, D120, about 16 s, restarts when it comes back on screen):** beat 1, the four grey pieces drift apart, out of place · beat 2, a cyan pen draws a blueprint slot for each piece, the slots turn dashed and guide lines point the way · beat 3, the pieces fly into their slots one after another, light up in cyan, the ring flashes as it locks, the core lights "Growth" and its ring draws · beat 4, only Structure stays lit (one area), then Structure and Operations (several), then all four. The outer tick ring turns slowly and the halo breathes.

## 3–6. The four areas (v2, D139)
A sticky area bar (Vision · Structure · Operations · Presence with emblems) sits under the header through all four blocks, aligned over the right column on desktop: a cyan pill slides to the area being read; tapping jumps (offset below the bar). Areas are never numbered (D7).

**Layout:** the four area texts scroll on the left; **one living form** stays sticky on the right through all four (phones: a slim sticky band under the area bar with the form and the area → outcome caption). A reading line at 55% picks the area.

Each text block: emblem tile + "Label · Outcome" + descriptor · H2 in buyer words · **signs → strong states** (four rows) · We design / We build · service chips.

**Signs → strong states, motion:** on a clock, each row flips in turn (0.9 s apart): the sign dims and is struck through, a cyan arrow draws, the strong state lights with a tick and a light sweep crosses the row. Restarts when the block comes back on screen. Without JS or with reduced motion all rows show flipped.

**The living form (MorphSVG, business language, no software screens):** one solid cyan form morphs between four shapes as the reader moves through the areas, with the area's outcome word in large outline type behind it and "Area → Outcome" in the caption bar:
| Area | Form | Its quiet loop |
|---|---|---|
| Vision | A north star (this year's goal) above a horizon | A road draws from "Today" to the star; milestones Q1–Q4 light as a traveller passes; rays turn slowly |
| Structure | A hub at the top of a tree: the decision owner | Branches draw, every node gets an owner ring; a decision climbs from a branch to the hub, a tick lands, it returns decided |
| Operations | A loop with an arrow: one process | Work moves round the loop at an even pace; Order, Production, Delivery, Invoice light as each item passes; "One process for every order" in the centre |
| Presence | A lit sign | Signal rings go out; enquiries travel in from Search, AI assistants, Website and Referrals; "New enquiry" pulses as each arrives |

### Vision · Direction
*Where the business is going, and the targets that get it there*
**H2:** A growth strategy that turns into *weekly* targets.
| What you may notice | When it is in place |
|---|---|
| Annual targets are set, then rarely looked at until the year ends. | Progress is visible every week, not at year end. |
| Each department works to its own priorities. | Every team works to the same targets, broken down to its week. |
| New opportunities get chased with no clear yardstick. | Opportunities are judged against one clear direction. |
| The growth plan lives mainly in the owner's head. | The plan is written and shared, with the year's target beside today's numbers. |

**We design:** Long- and short-term goals, cascaded from the year to each week, with the business strategy and the customers you want most. **We build:** Goal and scorecard tools that show every team its targets, from the year down to today.
**Services:** Growth strategy consulting.

### Structure · Accountability
*Who owns what, who decides, and how leadership reviews progress*
**H2:** An organisational structure where every decision has an *owner*.
| What you may notice | When it is in place |
|---|---|
| Decisions wait for one person. | Every decision has an owner, so work moves when you step back. |
| Two managers think they own the same task. | Authority is written down and understood. |
| Approvals happen in conversations no one can trace. | Every approval leaves a record. |
| Adding people added more coordination than output. | Leadership meets on a fixed rhythm and reviews the same numbers. |

**We design:** The leadership structure, clear roles, who decides what, and a fixed rhythm for leadership reviews. **We build:** Approval workflows, task delegation and leave management that follow those rules.
**Services:** Organisational structure consulting · Approval workflow system.

### Operations · Execution
*How work, documents, approvals and money move through the business*
**H2:** Operations systems that show every order, approval and *payment*.
| What you may notice | When it is in place |
|---|---|
| As orders rise, so do delays and rework. | Every commitment has a date, an owner and an alert before it slips. |
| How a job goes depends on who handles it. | Every job follows one defined process, whoever runs it. |
| The numbers are compiled by hand and arrive at month end. | Cash, receivables and margins are visible every day, down to one order. |
| Data sits in tools that do not talk to each other. | One connected system, and one current version of every document. |

**We design:** Standard operating procedures, quality checklists, handovers and the figures that matter. **We build:** Operations, document and financial systems, CRM, ERP, billing and automation, connected to each other.
**Services:** Business process improvement · Custom software development · Mobile app development · Custom CRM development · Custom ERP development · Billing and invoicing software · Financial system and dashboards · Operations management system · Business process automation.

### Presence · Visibility
*How the market finds, judges and contacts the business*
**H2:** A market presence that matches the business you have *built*.
| What you may notice | When it is in place |
|---|---|
| The website describes the business as it was years ago. | The website shows the company at its real size and capability. |
| Buyers searching for what you do find others first. | You are easier to find in search engines and AI assistants. The platforms decide rankings. |
| Profiles and listings say different things. | Profiles and listings are consistent and current. |
| Most enquiries still come through existing contacts. | Enquiries arrive through more channels than referrals. |

**We design:** How the business is positioned, where buyers find it and how enquiries arrive. **We build:** Your website, search and AI-search visibility, Google Business Profile, social media and listings.
**Services:** Digital marketing · Website design and development · SEO and AI search · Google Business Profile.

## 8. The five stages
**Content**
| Element | Copy |
|---|---|
| Eyebrow | The five stages |
| H2 | Five stages, and the first one is *free*. |
| Lede | What happens at each stage, what we need from you and what you receive. |

| Stage | What it is | What you do | What you receive | What happens next | Your time [confirm] |
|---|---|---|---|---|---|
| 01 Understand the business · Free | A first conversation about where your business is going and what is holding growth back. | Tell us about the business, its plans and what you want to change. | An honest view of where we can help, and what the next stage would involve. | If it is a fit for both sides, we schedule stage two. | One conversation |
| 02 Identify the gaps | Time inside your business, seeing how work really moves across the four areas, including the software, data and processes you already use. | Give us time with your key people and walk us through how the work flows. | Findings, area by area: what works well and where the gaps are. | We build the growth plan from these findings. | Highest |
| 03 Build the growth plan | A plan made for your business: the key challenges, what to fix first, the systems needed and the goals progress will be measured against. | Review the plan with us and decide the priorities. | Your growth plan. | We start building on the agreed priorities. | High |
| 04 Put the plan into action | We put the ways of working in place and build the systems that keep them running. | Your team takes part, tests and gives feedback. You decide at agreed milestones. | Working systems, documented ways of working and training for your team. | The systems go live, and measurement begins. | Lighter |
| 05 Measure and improve | Progress tracked against the goals in your plan, with adjustments where needed. | Use the systems day to day and review progress with us. | Support after go-live and regular progress reviews. | Further work as your business needs it. | Periodic reviews |

**UI (Q3 A, D137; panel art v2, D139).** Desktop: the five stages as a reading list on the left (big outlined number, name, the four fields in a 2×2 grid, a "Your time" pill), a cyan rail filling down the list with a dot per stage; on the right a sticky panel: "Stage 02 / 05" with progress dashes, **a single-line drawing** for the stage with a short caption, and the **Your time** chart (five bars, relative heights, labels only, the current stage lit; Q2 A). Phones: each stage stacked with its own drawing under the text; no side panel.

| Stage | Drawing | Caption |
|---|---|---|
| 01 | Two circles meeting, the overlap glows | A first conversation |
| 02 | A ring with three gaps, each marked and rippling | Gaps found, area by area |
| 03 | Steps rising, numbered 1 to 4 | Priorities, in order |
| 04 | Three blocks stacking into one structure, filling bottom up | Systems built and in use |
| 05 | A line rising to a dashed goal, with a review loop on the way; a dot keeps riding it | Progress against the goals |

**Motion.** A reading line at 55% of the screen picks the stage (normal scroll, no lock). On change: the number and caption roll, the old line undraws from its start, the new one draws (a pen dot rides the tip on the single-stroke drawings), then its accents land; the time label scrambles to its new value and its bar lights. Inactive stages dim to 28%.

## 10. Client work (v2, D139)
| Element | Copy |
|---|---|
| Eyebrow | Client work |
| H2 | The method, running in real businesses. |
| Lede | Each project started with the business, then the plan, then the build. Filter by the area you care about. |
| Filter | All projects · Vision · Structure · Operations · Presence |
| Link | See all case studies → |

Six project cards in a grid (three columns desktop, two tablet, one phone). Each: a rendered device scene (browser and/or phone mock-up on a cyan-lit stage, with its own endless CSS loop), client logo, the four area emblems with the touched ones lit, headline, deliverable tags. No quotes (D122).
| Project | Headline | Areas | Device scene |
|---|---|---|---|
| Krisha Mechatronics | Service requests, engineers and the website, in one place. | Operations, Presence | Ticket app on a phone (a new ticket slides in), the website behind |
| Sara Optics | Sales, billing and accounts on one ledger. | Operations | Ledger in a browser, a highlight steps down the invoices, bars breathe |
| Dalal | A property platform buyers can find and use. | Presence, Operations | Listings app scrolling on a phone, a saved home lights, the site behind |
| Halden Interiors **(mock)** | A growth plan every studio works to, week by week. | Vision, Structure | Quarter roadmap board, a card moves into the current quarter |
| Orbis Freight **(mock)** | Approvals routed, reminded and recorded across every branch. | Structure, Operations | Approval chain ticking on a phone, "Approved · recorded" |
| Kestrel Foods **(mock)** | A website and search presence that matches the company's size. | Presence | A designed website, the cursor moves to the button and clicks |

**Mock projects are placeholders for the layout (founder, 2026-12-01) and must be replaced with real, approved work before launch.** Areas touched for the real projects **[confirm]**.
**Motion:** cards rise in on arrival; filter = the pill slides, non-matching cards shrink out and the rest glide to their new places (FLIP); hover tilts the device stage towards the cursor with a soft light.

## 11. FAQ (page-unique, mirrored in FAQPage schema)
1. **What is a business growth plan?** A business growth plan is a written plan that sets where a business is going, what has to change to get there and in what order. A useful plan breaks yearly goals into quarterly, monthly and weekly targets, names an owner for each and states how progress will be measured.
2. **How do you turn business goals into weekly targets for a team?** Start with the yearly goal, break it into quarterly and monthly targets, then into weekly targets for each team and person. Every target needs one owner and one clear measure. A short weekly review against a shared scorecard keeps everyone working to the same numbers.
3. **Why does StraViTech work across four areas?** Because growth depends on all four working together: a clear direction (Vision), clear ownership (Structure), dependable execution (Operations) and visibility in the market (Presence). We look at all four while we learn the business, then focus the plan on the areas that matter most for yours.
4. **How is the growth plan built for our business?** From what we see inside your business: how work really moves, the systems you already use and where the gaps are. The plan sets out the key challenges, what to fix first, the systems needed and the goals progress will be measured against. You agree the priorities before anything is built.
5. **Can we start with one area or one system?** Yes. Many businesses start with one system or one area. It still begins with a free conversation and a look at how that part of the business works, so what we build fits the way you run it. Other areas can follow when you are ready. **[confirm: single-system clients go through all five stages, scaled]**
6. **How involved is the owner during an engagement?** Most at the start. Learning the business and agreeing the plan need your knowledge and your decisions. During the build, your key people work with us and you decide at agreed milestones. Once the systems are live, your time moves to regular progress reviews. **[confirm]**

H2: "How it works, answered." Lede: "Anything else, ask us directly. We reply within 24 hours."

## 12. Get started (v2, D139, page-specific)
| Element | Copy |
|---|---|
| Eyebrow | Get started |
| H2 | Find your *starting point.* (second line in cyan) |
| Lede | One free conversation about your business, and an honest view of where to begin. |
| What happens next | 01 Pick a time that suits you · 02 We confirm within 24 hours · 03 We talk about your business |
| Buttons | Schedule a free consultation · Message us on WhatsApp |

**UI.** Text left; on the right the building from the hero, now at night, on a perspective grid floor under a faint starfield: lit windows, the roof sign, a door. **Motion:** on arrival the headline rises, the sign flickers on and the windows light floor by floor; people walk to the door; windows switch on and off now and then. **While the reader is on either button, the door opens, light spills onto the ground and the windows brighten**; it closes when they move away. The building rises slightly with the scroll. This bookends the page: the hero builds the business, the close invites the reader in.

## Facts still to confirm
- Owner time per stage (the five labels) · single-system clients through all five stages · stage 1 output (verbal or written) · support duration (not stated on the page).
- Areas touched by each client project.
- Mock projects 4–6 and all figures inside device scenes are illustrative, not claims.

## Review hooks
`?tick` drives the clock from a timer for headless checks (headless Chrome barely runs rAF) · `?dbg` writes timeline state and section offsets to `<html data-dbg>` · `?area=N` opens the living form at area N · `?door` opens the CTA door · `?st=N` opens stage N · with `tools/frame.html?src=%2Fhow-we-work%2F%3Ftick&y=…` for scroll positions.
