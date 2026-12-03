# Reasoning Parameters: How Every Recommendation Is Justified

Every question I ask comes with a **recommended answer**, and that recommendation is justified against the parameters below. Not every parameter applies to every question: I pick the ones that matter for that question, say which I used, and score each option on them. Parameters that pull in different directions are named as trade-offs, not hidden.

---

## The parameters

| # | Parameter | The question it answers | What counts as support |
|---|---|---|---|
| P1 | **Buyer psychology** | How does the reader think, feel and decide at this point? Which persuasion stage does it serve (Attention → Recognition → Cost → Reframe → Belief → Trust → Safety → Action)? | Persuasion logic doc; behavioural science (loss aversion, cognitive load, social proof, reciprocity, ambiguity aversion) |
| P2 | **Audience fit** | Does it speak to an established business leader at their level, without signalling size or location? | D4, D5; the reader profile (1.3) once written |
| P3 | **Positioning and brand fit** | Does it state what StraViTech is, directly? Is it consistent with the tagline, the capability model and the voice? Does it make the firm look the size and seriousness it is? | D6, D11; voice guide (1.6) |
| P4 | **Business and commercial impact** | Does it lead to more or better enquiries? Does it support the services that bring revenue? What is the cost of getting it wrong? | Lead-quality logic; service demand (SEO workbook); founder goals |
| P5 | **Competitive differentiation** | Does it make StraViTech distinct from the consultancies, software firms and agencies a buyer will compare it with, or does it look like everyone else? | `ref-eos.md`, `ref-pronttera.md`, `ref-localplus.md`, competitive research |
| P6 | **Search and discoverability** | Effect on rankings, search intent, keyword ownership (no cannibalisation), AI-assistant answers, local and global reach | SEO workbook; keyword map (2.2); principles F |
| P7 | **User experience and clarity** | Can a busy reader understand it in one pass? Cognitive load, scannability, mobile behaviour, accessibility (WCAG), reduced motion | Principles C–E; NN/g-type usability findings |
| P8 | **Technical feasibility and performance** | Can it be built cleanly in the prototype and carried over to the final stack? Effect on speed (LCP), maintainability, no-JS robustness | Principles E–F; the Local Plus mechanics |
| P9 | **Consistency and scalability** | Does it work across all pages as a uniform pattern? Will it still hold with 30 pages, new services or new markets? | Principles D; template blueprints (Phase 3) |
| P10 | **Evidence strength** | How strong is the support: replicated research, large-sample data, vendor claims, or opinion? I say which | `cta-research.md` style ratings (strong / moderate / directional / unverified) |
| P11 | **Trust, compliance and honesty** | Is every claim true and verifiable? Advertising standards (ASCI), data protection (India's DPDP Act, GDPR), consent, client permissions | D9; principles A–B; legal pages |
| P12 | **Operational reality** | Can StraViTech actually deliver what the page promises (reply times, timelines, deliverables)? | D15; founder confirmation |
| P13 | **Effort, cost and time** | How much work does it take now, and later in the final stack? Is a simpler option nearly as good? | Build estimate, content effort |
| P14 | **Risk and reversibility** | What happens if it is wrong? Easy to change later (copy) or expensive (URL structure, information architecture)? | Higher bar for decisions that are hard to reverse |
| P15 | **Measurability** | Can we tell whether it works (CTA clicks, scroll depth, enquiries, rankings), so we can revisit it with data? | Analytics plan |

---

## Format of every question

```
Q. <the question> (roadmap topic x.y)

Why it matters: one or two lines on what depends on it.

Options
A. <option>: <one line>
B. <option>: <one line>
C. <option>: <one line>

Assessment (only the relevant parameters)
| Parameter | A | B | C |
| P1 Buyer psychology | ✔ reason | ~ reason | ✘ reason |
| P6 Search | ...
| P10 Evidence strength | strong / moderate / directional / unverified |

Recommendation: <option>, because <the 2–3 deciding parameters>.
Trade-off accepted: <what we give up>.
Reversibility: easy / moderate / hard.
```

## Rules
- **Decisions that are hard to reverse** (URLs, sitemap, capability model, brand mark) are assessed on more parameters and need stronger evidence than easily changed copy.
- **Name the evidence level.** I never present an opinion as research.
- **If two parameters conflict**, I say which one I favour and why (for example, P6 search volume vs P3 positioning).
- **Settled decisions** (`decisions.md`) are constraints, not options. I don't reopen them unless the user does.
