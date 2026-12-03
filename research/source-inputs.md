# Source Inputs: What Each Document Actually Gives Us

These are reference inputs only. None of them is a spec. This file records what each one is useful for and where it misleads.

---

## 1. Brochure Content (PDF, 7 slides, internal draft)

**What it is:** a rough internal deck that mixes four layers on every slide: method, problems, deliverables (services) and software products. It also carries notes to self ("Punch line add", "Add links for source", image prompts).

**Slides:** Vision · Digital Presence · Business Structuring Systems · Organizing your Operations · Operations: Document Management · Operations: Digital Financial System · Operations: Approval Workflow.

### The layers inside it, separated

| Layer | What the brochure contains |
|---|---|
| **Belief / method** | A vision that is never translated into roadmaps and daily actions leaves a business directionless. Move from person-dependent to system-driven. "Right work, right person, right information, right time, measurable results". Repeatable, measurable, accountable processes |
| **Problems (symptoms)** | Directionless business; every product idea looks like an opportunity; every investor looks like a saviour; conflicting departmental priorities; owners, managers and departments not aligned. Leadership-level overload. Missed deadlines and forgotten commitments. Approvals lost in scattered emails, calls and messages. Oral approvals with no audit trail. Cash visibility, revenue leakage, uncontrolled spending |
| **Deliverables (consulting)** | Long- and short-term goals cascaded down to daily; scorecards (daily to yearly); strategy; ICP. Leadership structure, authority matrix, role clarity, decision-making processes, accountability matrix, leadership development plan, weekly leadership meeting. Digital SOPs and templates, quality checklists, handover process |
| **Systems / software** | Workflow and approval automation; leave and task delegation; delivery system (quotation, invoice, delivery challan); reminders and follow-ups; customer promise tracker; KPI alerts (quality rejection, maintenance, enquiry-to-quotation, conversion); DMS; integrated financial system (ageing, collections, vendor calendar, bank and cash position, forecasts, shortage alerts, margin by product/customer, payment approvals) |
| **Outcomes / benefits** | Real-time financial visibility; better cash flow, not just accounting profit; faster collections; less leakage and uncontrolled spend; better purchasing and inventory decisions; less owner dependency; transparency on which decision was taken and why; people become careful when approvals are audited; better people experience |
| **Growth / visibility** | Website, Google Maps, platform registrations, social media (YouTube, LinkedIn, Instagram) |

### Insight for the capability model
- In the brochure, **technology is not a separate area**. Software sits *inside* each area: the approval tool and leave system under Structure, the delivery system and alerts under Operations, the financial system under Operations. It is the means by which each area's discipline is enforced and measured. That fits the name: Strategy · Vision · **Technology**.
- The brochure's areas are effectively **Vision → Structure → Operations (with Finance as a major sub-system) → Digital Presence**.
- The founder's verbal model (rough, not copy): set the vision straight → organise the operations → structure the roles → the company runs at full efficiency → it grows.
- This means "Automation and software" as a standalone fourth capability (from the AI drafts) is probably the **wrong cut**. Candidate models are drafted in `capability-model.md` for discussion.

### What to discard or re-check
- Small-business framing ("WhatsApp", "memory", "your phone never stops", "it's still a shop") conflicts with the intended stature of the audience.
- The MSME survey statistic is India-specific and unsourced on the slide, and does not fit implicit global positioning.

---

## 2. Website Persuasion Logic (docx, 16 Nov 2026), used as a reference

**What it is:** a solid framework. The visitor moves through 8 stages, each answering one silent question:

Attention ("Is this for me?") → Recognition ("Do they understand my situation?") → Pain ("How bad is this?") → Reframe ("Why does this keep happening?") → Belief ("Can they fix it?") → Trust ("Has it worked for people like me?") → Safety ("What do I risk?") → Action ("What do I do now?").

Each stage lists its goal, content types, the reasoning behind it (halo effect, self-reference, loss aversion, information gap, working memory of about 4 items, social proof, reciprocity, Hick's law), trust builders, what kills it, and a lead signal. Inner pages repeat the journey in miniature. It ends with a pre-launch checklist.

**Keep:** the stage model as the backbone of page structure. Several of its rules match the new direction:
- "Slogans that could belong to any agency" kill Attention
- A named method of 4–6 parts, consistent on every page
- Named deliverables
- Depth of proof over volume
- One primary action repeated
- Low friction

**Adjust for the new direction:**
- Its examples assume the small-owner audience ("approvals stuck on WhatsApp", "owner's headache"). Recognition and Pain must be rewritten at the level of an established company.
- It recommends an assessment and a booking flow. **Not in scope now**: the only CTAs are the contact form and WhatsApp.
- "Reply time promise" was previously held back by the founders. Still open.
- The Pain stage needs care: a calm, factual cost of standing still, never fear-led.

---

## 3. SEO Workbook, Stage 4 (xlsx, 16 Nov 2026)

**What it is:** real keyword research. 69 seeds were expanded to 990 phrases, then 62 were shortlisted with volumes, difficulty, results-page notes and competitors. It also includes a site audit of stravitech.in (37 issues) and an SEO glossary with team rules.

### Most useful findings
- **Demand sits in services, not consulting.** Highest volumes are digital marketing agency (5,400), SEO company (3,600), website development (2,900), custom software development company (2,900, national), custom software development companies (2,400) and custom software development (1,600). Consulting phrases are small (<100) but carry the weakest competition.
- **Intent rule:** generic product phrases (approval system, DMS, task management, expense software, WhatsApp automation) return ready-made SaaS products. Adding "custom", "development", "company", "services" or a location brings service providers. So system pages should target build-intent phrasing, or treat generic terms as sections.
- **Buyer language versus company language:** for example, buyers type "employee task tracking system", not "task delegation", and "Google My Business" beats "Google Business Profile" (88 vs 67).
- **Questions and price modifiers exist in every area** (132 price phrases, 194 questions), which makes them natural material for FAQs and guides.
- **Competitive position:** stravitech.in has DR 0, 2 linking sites and 1 Google review. Local leaders have DR 10–71 and 37–270 reviews. Links, reviews and directories are part of the plan.
- **Technical rules from the audit, still valid:** complete HTML before JS (the old site was an empty JS shell); a self-referencing canonical per page; title and H1 that name the service in buyer words; mobile LCP of 2.5 s or less (old site 9.3 s); LocalBusiness/Organization schema with consistent name, address and phone; 301 redirects from stravitech.in to stravitech.com.

### Limits, and the conflict with the new direction
- **All volumes are India-only** (Ubersuggest/Semrush, India), and most of the high-volume phrases include "Pune". **No global keyword research exists yet.** For a site that is global by default, this is a gap to close before the sitemap is finalised.
- Location capture (Pune/PCMC) can coexist with implicit global positioning through the Google Business Profile, the footer address and possibly one location page, without the brand speaking "local". This needs deciding.
- Stage 5 (clustering and keyword-to-page map) was never properly done. The AI content drafts jumped ahead of it.
