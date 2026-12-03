# StraViTech Website Prototype: Working Principles

## What this project is
A **prototype** of stravitech.com in HTML/CSS (Tailwind and small libraries allowed). It is a reference for the final build in a production stack, and only the stack changes later: content, structure, design and motion carry over. The website is StraViTech's primary visual representation and its most important digital asset. Every word and every section is engineered deliberately.

## Two-session mode (D102)
The work runs in two parallel sessions: a **planner** (decides content, UI and motion with the founder; never builds) and an **implementer** (builds into `prototype/` from the queue; never decides). They hand over through `ops/build-queue.md`, and each owns its own files.
- When the founder opens a session with "planner" or "implementer", read `roles/<role>.md` first and follow its session start instead of the one below.
- Name the session to match (`stravitech-planner` / `stravitech-implementer`) so the two can find each other with ListAgents.
- With no role named, ask which role this session plays.

## Session start (every time, especially after a context clear)
1. Read `status.md`: current phase, topic, next action, open questions.
2. Read this file, `decisions.md` and `about-stravitech.md`.
3. Read the files listed under "Load for the current phase" in `status.md`.
4. Confirm in one or two lines where we are and what is next, then continue. Do not re-ask settled questions; check `decisions.md` first.

## File map
| File | Holds |
|---|---|
| `status.md` | Roadmap with status per topic, current position, open questions, session log. **Pointers only, no detail** |
| `decisions.md` | Every user decision, dated and numbered. Never delete rows; supersede them |
| `about-stravitech.md` | Business facts and intent (**not copy**) |
| `research/` | Inputs and references: teardowns, CTA research, source inputs, `principles.md` (50 principles every piece of work is checked against; H45–49 attention and emphasis, 50 the site is the proof), `ref-motion-study.md` (how the best sites move), `reasoning-parameters.md` (how every recommendation is justified) |
| `docs/0N-<phase>/` | Signed-off outputs of each roadmap topic |
| `content/` | Final page copy (Phase 5) |
| `roles/` | `planner.md` and `implementer.md`: what each session reads, owns and does (D102) |
| `ops/build-queue.md` | Tickets from planner to implementer: spec pointer, status (ready → building → built → done), build notes |
| `prototype/` | The build (implementer's). Run and review hooks: `prototype/README.md` |
| `assets/brand/` | The logo (source PDF + SVG/PNG exports). Logo, colour and type rules: `docs/04-visual-motion/brand-identity.md` |

## Operating protocol
**Phase kickoff brief.** Before discussing any phase, present:
- what I understand about the phase and why it matters (business view and technical view);
- the topics we will cover, and in what order;
- the **end point**: the exact documents and decisions the session should produce;
- what I need from the user.

**How I ask questions.**
- Ask few, important questions.
- Every question follows the format in `research/reasoning-parameters.md`: 2–4 options, each assessed on the relevant parameters (P1 buyer psychology … P15 measurability), a recommendation with its deciding parameters, the trade-off accepted, the reversibility, and the evidence level.
- Never ask ad hoc; every question maps to a roadmap topic.

**Sign-off per topic.** When the user says **"agreed"** (or "finalised"), write the topic's output file under `docs/`, log the decisions in `decisions.md`, and mark the topic ☑ in `status.md`. "Agreed" signs off documents only; **"approved"** is reserved for starting the build.

**Checkpoint (before the user clears context).** When the user says they want to clear:
1. Write or finish every output file for work in progress, in proper tone.
2. Log all new decisions in `decisions.md`.
3. Update facts in `about-stravitech.md` and principles in `research/principles.md` if they changed.
4. Update `status.md`: topic statuses, current position, next action, the load list for the next phase, open questions, and a one-line session log entry.
5. Confirm what was saved and where.

## Hard rules
1. **No building until the user writes "approved".** That exact word, written explicitly. "Good", "fine", "go ahead" and "looks good" do not count.
2. **Do not be biased by the source documents.** The workbooks, ref.docx, hero doc and research report were AI-generated. The brochure, persuasion doc and SEO workbook are rough references. Use all of them as topic lists and raw facts only.
3. **Clarifications are not copy.** Record the *meaning* of what the user explains, never their phrasing, as a tagline or headline.

## How StraViTech presents itself
- **State what it is, directly.** Never position by negation; never set up a negative only to answer it later.
- **Speak to established businesses.** Internally the target is around ₹5–30 Cr; never state or signal a size band on the site. Frame pains at the level of a scaling company, never small-shop chaos (WhatsApp, memory, lost files as headline propositions).
- **Global, implicitly.** No city- or country-anchored positioning and no audience split. The office address appears only where an address belongs.
- **Capability areas, not steps.** The area model is under discussion (`research/capability-model.md`). Technology is the enabler inside every area, not an area of its own. The *steps* are the engagement process (understand → identify gaps → growth plan → implement → measure).
- **Custom plan, then implementation.** Team structure is not a message.
- **Tagline (fixed):** Scaling businesses through strategy, vision and technology.
- **CTAs lead to the contact form and WhatsApp only.**
- **No AI-slop register:** no "leverage", "seamless", "cutting-edge", "unlock", "empower", "one-stop", "No.1", "Welcome to"; no filler triads; no unsourced statistics.

## Design, SEO and tech
These follow `research/principles.md` (sections D–G): uniform templates, coded HTML/CSS/SVG animations driven by one in-view primitive, complete HTML before JS, one search intent per page, page-unique FAQs mirrored in schema, a global Organization graph, and mobile-first with LCP ≤ 2.5 s.

Prototype tech (once approved): static HTML, shared CSS tokens and components, CDN libraries at pinned versions, tested at 375px.
