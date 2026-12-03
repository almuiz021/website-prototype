# Why this happened on this project (and on the other sites)

The teardown (`01-teardown.md`) lists *what* reads as AI. This document explains *why* those choices arrived, so the same thing does not repeat on the next page or the next project. Each cause links to the general mechanism in `~/design-playbook/01-why-ui-looks-ai-generated.md`.

---

## 1. Every open choice was filled by the model's default
The prototype is built by an AI implementer. Where the documents fixed a value (the building, the five stages, the copy), the result is specific. Where they left a choice open (what a card looks like, how a section opens, what goes behind a heading, how a number is styled, which effects to use), the model filled it with its most common answer: the eyebrow, the accent word, the 18px card, the glow, the grid background, the status chip. **That is the definition of distributional convergence**, and it is why every other website you build drifts to the same look: the open choices are the same on every project, so the defaults are the same too.

## 2. Black with one cyan accent is itself a named default (D117)
D117 set "a black background with cyan as the only colour". In 2026 this exact pairing is on the published list of AI clusters: Anthropic's own skill (v3) names "near-black background with one bright acid accent", alongside cream + serif + terracotta. Choosing it put the whole site inside a recognised fingerprint before any component was built. It also left the signed brand system (D71, brand-identity §2: white canvas, navy anchor, cyan sparingly, no gradients) behind.

## 3. The scene standard asks for the SaaS card kit (D105)
The scene kit (`docs/04-visual-motion/scene-kit.md`, D105) asks for "layered mock cards that look like real software (icon tiles, avatars, status chips, depth…)". Read against the research, that list is close to a description of the template vocabulary: icon tiles, status pills, nested cards, depth through glow and shadow. The intent was right (scenes should look polished, not crude). The specification pointed the polish at software chrome instead of at StraViTech's own artefacts.

## 4. "The site is the proof" was read as "more motion"
The founder's principle (principle 50; memory "site is the proof") is that the website must show StraViTech builds the best sites. The build answered that with *quantity* of motion: terrain canvas, text reveals, marquee, smooth scroll, pinned stages, horizontal journey, stacking cards, a step-locked section, morphing emblem, many loops. The research says the best sites prove craft through **restraint, specificity and one signature moment** ("spend your boldness in one place"; Codrops 2026: "Knowing When to Do Less"). Proof of craft reads as *decisions*, not as effects.

## 5. The references were mostly product and SaaS sites
The motion and pattern studies (`ref-motion-study.md`, `ref-pattern-library.md`) drew heavily on product and tech sites, whose surface is exactly what models and component kits learned (the "Linear look"). The consultancy survey shows credible growth firms look different: light or deep brand colour, real photography, serif display type, outcome blocks, method drawn as a diagram (`03-fix-plan.md` §4).

## 6. Typefaces were chosen as safe defaults (D75)
Inter is the most common AI face; Sora is one of the "Inter alternatives" that listicles recommend, so it is the next default. Neither carries a point of view. The research consensus is that typography is the cheapest and strongest identity lever ("change the font first").

## 7. The whole page was generated in one pass (D117)
The research names two entry points for sameness: the first prompt for a whole page, and accepting the output during refinement. A one-pass whole-page rebuild is the first one. Iterating section by section on the live page then refined *mechanisms* (timing, morphs, speeds: D126–D136) more than identity.

## 8. No identity file with a reject list, and no scorecard
Design rules lived across many documents and decisions, and in chat. There was no single file the implementer reads before every UI change that says: these are our signature moves, these are the reflexes we reject, rewrite instead of restyle. There was also no review step that counts tells. The research is unanimous that a **file + enforcement + review loop** is what keeps output off the default.

## 9. Real content is missing where it matters most
No photographs, placeholder quotes (D122), no dated outcomes yet. With nothing real to show, the build filled the space with mock software, which is the only "evidence" an AI can generate. The moment real photographs, real quotes and real numbers exist, much of the AI look goes with them.

---

## What this means for every future project
1. Write the identity file first (`~/design-playbook/templates/DESIGN.md`), with the founder, before any page is generated.
2. Pick type and colour for a stated reason. Check them against `02-tell-catalogue.md` before committing.
3. Specify scenes and visuals in terms of the business's *own* artefacts, not software chrome.
4. Give each page one signature moment; treat motion as a budget.
5. Build section by section against the file; score each round with `09-review-scorecard.md`.
6. Gather real content (photos, quotes, numbers) early. Where it is missing, show a visible placeholder, not a mock-up.
