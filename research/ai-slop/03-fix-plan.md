# Fix plan: options for the founder

**Status:** recommendations only. Nothing here is decided and nothing in the build has changed. Each item names the decisions it would supersede if agreed. The four big questions follow the format in `research/reasoning-parameters.md`.
**Goal:** move the site from slop score ≈ 43 to ≤ 2 and pass all six authorship tests (`01-teardown.md` §4), while keeping what StraViTech already owns (the building and emblems, real clients, the method, the plain copy).

---

## 1. The four decisions that matter (in this order)

### Q1. Canvas: what ground does the site sit on?
Plainly: today the whole site is near-black with cyan. Credible consultancies sit on light or photographic grounds, or on a deep *brand* colour with real imagery. Our own signed brand system (D71) already says white canvas with Navy 950 story panels.

```
A  Light paper + navy bands         B  Deep brand navy + real imagery     C  Keep near-black + cyan
┌──────────────────────────┐       ┌──────────────────────────┐        ┌──────────────────────────┐
│ off-white, ink type      │       │ Navy 950 #0A1633         │        │ #040506 + cyan glow      │
│ ▓▓▓ navy band (story) ▓▓ │       │ warm or neutral accent   │        │ (current)                │
│ off-white                │       │ photos inside, no glow   │        │                          │
└──────────────────────────┘       └──────────────────────────┘        └──────────────────────────┘
```
| Parameter | A Light paper + navy bands | B Deep brand navy | C Keep current |
|---|---|---|---|
| P1 Buyer psychology | ✔ reads as senior advice; calm | ✔ serious, authored | ✘ reads as a SaaS or security vendor |
| P3 Brand fit | ✔ matches signed D71 and brand-identity §2 | ~ uses brand Navy 950, departs from D71 | ✘ departs from the brand system |
| P5 Differentiation | ✔ out of the SaaS-dark crowd | ✔ OC&C / Elixirr route | ✘ inside a named AI cluster |
| P7 UX | ✔ best reading contrast | ~ fine with care | ~ grey-on-black risk |
| P13 Effort | ~ token swap + rebalance every section | ~ token swap + imagery | ✔ none |
| P14 Reversibility | ✔ tokens; v1 light build exists in `prototype/` | ✔ tokens | — |
| P10 Evidence | moderate: 51-site survey, practitioner sources; no controlled study | moderate | — |
**Recommendation: A**, deciding on P5 and P3. Trade-off: loses the dramatic dark mood. Keep drama in one or two navy story bands (hero panel, CTA). Fallback B if the founder wants the site to stay dark. Would supersede **D117** (canvas part) and restore **D71**.

### Q2. Display typeface
Plainly: Sora and Inter are both on the AI-default lists. Senior consultancies use a serif display face (ReD, PA, McKinsey's Bower, Oliver Wyman, OC&C, L.E.K.) with a sober sans.

| Parameter | A Serif display + tuned sans body | B Distinctive grotesk display | C Keep Sora + Inter |
|---|---|---|---|
| P1 / P2 | ✔ "heritage and judgment" for owners of established firms | ~ modern, less senior | ✘ startup register |
| P5 | ✔ strongest single lever | ~ | ✘ |
| P8 Performance | ✔ one extra variable woff2 | ✔ | ✔ |
| P13 Effort | ✔ low (tokens) | ✔ low | ✔ none |
| P14 Reversibility | ✔ easy | ✔ easy | — |
| P10 Evidence | moderate (survey + type research) | directional | — |
**Recommendation: A**, deciding on P1 and P5. Free candidates to specimen side by side: Newsreader, Literata, Source Serif 4, Instrument Serif *(avoid its italic accent-word use)*; licensed: Tiempos, Lyon, GT Super, Signifier. Body: keep Inter with its Display cut and tabular figures, or move to a quieter grotesk. Would supersede **D75** ("only Sora and Inter").

### Q3. What the visuals show
Plainly: most scenes are mock software. For a consultancy they suggest a product StraViTech does not sell, and they are a named AI tell. The research favours real people, real outcomes and the method drawn as a consulting diagram.

| Parameter | A Method diagrams + real photos + real client screens | B Keep scenes, strip the chrome | C Keep scenes as they are |
|---|---|---|---|
| P1 | ✔ shows people and judgment, the thing being bought | ~ | ✘ "is this a software company?" |
| P3 | ✔ "custom plan, then implementation" | ~ | ~ |
| P5 | ✔ no other firm has our emblems + our photos | ~ | ✘ |
| P11 Honesty | ✔ only real artefacts | ~ mocks still invented | ✘ mocks + placeholder quotes |
| P12 Operational reality | ~ needs a photo shoot and client permissions | ✔ | ✔ |
| P13 Effort | ✘ highest (shoot, redraws) | ~ medium | ✔ none |
| P14 Reversibility | ✔ section by section | ✔ | — |
| P10 Evidence | moderate (NN/g images, Baymard, survey: 0 of 51 use mock software as the main visual for advice) | directional | — |
**Recommendation: A**, deciding on P1, P5 and P11. Trade-off: needs real content (a half-day photo session of working sessions and the team; client permission for one or two real screens and quotes). Where software genuinely is the deliverable (Operations systems), show **real screens from real client builds**, with permission, in Client work only. Would amend **D105** (scene kit), **D120/D121** (problem stories and card widgets) and **D122** (client cards).

### Q4. Motion budget
Plainly: twelve motion ideas on one page dilute the one that matters. Proposal: the **building story** is the site's one signature motion; everything else is still, or answers a user action.

| Parameter | A One signature per page, rest quiet | B Keep current set |
|---|---|---|
| P1 | ✔ attention goes to the method | ✘ attention scattered |
| P7 UX / accessibility | ✔ no scroll capture, faster reading | ✘ smooth scroll + step lock + many loops |
| P8 Performance | ✔ lighter (drop Lenis, terrain canvas, SplitText) | ✘ |
| P3 "site is the proof" | ✔ proof through restraint (current craft consensus) | ~ proof through quantity |
| P14 | ✔ easy to add back one at a time | — |
| P10 | moderate (Kowalski, Vercel, NN/g, Thoughtworks Radar, 10 of 16 rule sources) | — |
**Recommendation: A.** Concretely: keep the hero building story; keep problem → solution as a short, user-started or once-per-view story; drop the terrain canvas, Lenis, the Why step lock, heading text reveals, the marquee (static logos with links to cases), stacking cards and the always-on loops. Would amend **D118** (Lenis), **D120**, **D127**, **D129/D134–D136** and the motion parts of **D138/D139**.

## 2. Changes that follow the signed brand rules (no new decision needed, once Q1–Q4 are settled)
1. **Remove all gradients except inside the logo** (brand-identity §2.6.3).
2. **Remove glow everywhere.** Separate surfaces with a hairline and a one-step surface change.
3. **Cyan back to "the change" only** (D72): the moment StraViTech's contribution arrives in a story. Not on buttons, borders, numerals and eyebrows at the same time.
4. **Delete the eyebrow labels.** The H2 names the section. If a section truly needs a label, use one quiet sentence-case word, not a tracked caps pill with a dot.
5. **Stop accenting words in headings**, or keep it to the hero only (D94 allows it on light; using it on every heading is what makes it a tell).
6. **Vary the section skeleton.** Each section gets a form matching its job: hero statement, evidence (clients), demonstration (the building/method), process (stages), reasons (Why), questions (FAQ), invitation (CTA). No two in a row with the same shape.
7. **Radius and shadow by role** (controls 4px, panels 8–12px; one shadow tier or none) instead of 18px + glow everywhere.
8. **Replace the four-point star** in the Vision scene with the Vision emblem from the building (D79).
9. **Numbered markers only for the five stages** (a real sequence). Not for the Why reasons.
10. **Remove status-chip decoration and pulsing "Live" dots** from scenes.
11. **No placeholder testimonials on a public build.** Show `[client quote pending]` in the prototype until real, permitted quotes exist (D122 already requires this before launch).

## 3. Content to gather (the real fix)
| Item | Why | Owner |
|---|---|---|
| A half-day photo session: working sessions, whiteboards, the team, a client site visit | Real people beat any visual effect (NN/g); 0 photos today | Founder |
| 2–3 real client quotes with name, role, company and written permission | Replace placeholders (D122); legal requirement | Founder |
| One measured outcome per client, with a date ("approvals from 6 days to 1, March 2026") | Dated, specific numbers are the strongest anti-AI signal (P1 in the playbook) | Founder + clients |
| One or two real screens from delivered systems, with permission | Honest proof where software is the deliverable | Founder + clients |
| A named founder voice: one signed paragraph on how StraViTech works | Named humans and first person (playbook P5) | Founder |

## 4. References to study before redesigning (from the 51-site survey)
Screenshots in `shots/ref-*.png`. Full table: `~/design-playbook/research-notes/08-consultancy-landscape.md` §3.
| Site | Take this | Not this |
|---|---|---|
| redassociates.com (`ref-red.png`) | Serif headline over one real, slow image; small caps nav; hairline rules | — |
| paconsulting.com (`ref-pa.png`) | Type as the hero; named client quotes as the case spine | — |
| bain.com (`ref-bain.png`) | Every story ends in a labelled "The impact" block with two or three hard numbers | the generic headline copy |
| occstrategy.com (`ref-occ.png`) | Dark done as an authored idea: navy + white corner-bracket frame + italic serif phrase | — |
| elixirr.com (`ref-elixirr.png`) | Dark works when the visual is people, not UI | — |
| prophet.com, edenmccallum.com | Real faces in a brand colour field; restraint as credibility | — |
| theready.com, eosworldwide.com | Method shown as named artefacts and people working | EOS's loud register |
| strategicgears.com (`ref-strategicgears.png`) | **Counter-example:** dark + cyan reads as stock corporate template | — |

## 5. Suggested sequence (once the founder decides)
1. Founder answers Q1–Q4 (this document).
2. Write `DESIGN.md` for StraViTech from `~/design-playbook/templates/DESIGN.md`: brief, ranked principles, signature moves (the building as the one signature; footnoted dated outcomes; method drawn in ink), tokens with boundaries, reject-reflexes list. Log the decisions.
3. Specimen page: 2–3 type pairings and the canvas option side by side (one screen, like `specimen-4-1.html`).
4. Rebuild one section (the hero, then Problems and solutions) against the DESIGN.md; score it with the scorecard; iterate.
5. Roll out section by section; book the photo session in parallel.
6. Score the whole page; ship bar: slop ≤ 2, all six authorship tests pass.

**Scope note:** per the founder's working rule, nothing here starts until the founder chooses, and broader rebuilds can first be tried on a separate comparison page (as with `/how-we-work2/`).
