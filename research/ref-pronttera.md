# Reference Teardown: Pronttera (pronttera.com)

Reference only: we take principles from it, never copy it. Researched 2026-11-26 from 10 pages (home, services hub, web development, product modernisation, AI agents, case-study index, two case studies, about, an insights article), with the raw HTML, CSS and JS checked.

## What it is
A Pune-based services agency (about 45 people) offering "AI-first product engineering & growth": strategy, design, engineering and digital marketing under one roof. Audience: founders and growth-stage SMBs (healthcare, fintech, SaaS, D2C).

## Positioning
- **It sells the business state the software creates, not the tech.** The homepage H1 is a case-study outcome: "One stock figure." The subhead names the system ("Inventory, warehouse and GST point-of-sale… one product master, one stock pool, one customer").
- **Outcome-led service headlines:**
  - "Rebuild the platform without stopping the business."
  - "Ship every day, sleep every night."
  - "Paid acquisition that reports against revenue, not clicks."
  - "Operations consoles that replace the spreadsheet and the Slack thread."
- **Trust promises:** "Senior teams, no handoffs" · "Deliverables, not decks." · "Nothing depends on us staying." · "From idea to launched in twelve weeks."

## Information architecture
- **Nav:** Home · AI (7 pages) · Services (11 pages in 3 groups) · Case Studies (industry filters) · About. One sticky "Get in touch".
- **Industries are a filter on case studies,** not landing pages.
- **Every page ends on the same enquiry form** ("Take the brighter path.", "within one business day").

## Homepage sequence
1. Case-study hero carousel (auto-advances every 6 s; four of the five slides have placeholder images).
2. Logo marquee.
3. About teaser.
4. "How we work": five steps, each with a looping muted video.
5. A twelve-week timeline in three phases with named deliverables, footnoted "Indicative plan · scoped per engagement".
6. Services cards.
7. Selected work as one-line outcomes.
8. "Why us".
9. Featured customer story.
10. "Three practices, one standard."
11. Insights.
12. Testimonial marquee.
13. Newsletter.
14. Enquiry form.

## Service page skeleton (uniform)
1. Eyebrow
2. Outcome H1 + subhead naming the technology
3. "Start a project" / "See related work"
4. A 3–4 stat band
5. "What we build…": 4 use-case shapes, interactive
6. "The engagement, step by step." (4 steps)
7. "Deliverables, not decks." (6 bullets + tool chips)
8. "Where we've done this." (case cards)
9. FAQ (3 questions: ownership, risk and oversight fears, e.g. "Who owns the code?")
10. Contextual CTA ("Need web development? Tell us the problem. We'll come back within one business day…")
11. Shared form
12. Next-service link

## Case study skeleton (strong)
1. Breadcrumb
2. Eyebrow
3. Outcome H1
4. **Spec sheet** (Client, Industry, Services, Timeline, Platform, Team)
5. Hero image
6. "What the client measured." (4 metrics)
7. Challenge, in plain words
8. "How we got there." (4 numbered steps)
9. Solution and modules
10. Captioned screens ("Inside the product.")
11. Stack
12. Named testimonial
13. Next case
14. "Building something like X?"

## Language and tone
- Short declaratives, often fragments ending in a full stop. Headlines are 4–9 words.
- **Signature device: contrast pairs** ("Deliverables, not decks.", "built in, not bolted on", "revenue, not clicks"). These contrast against a *bad alternative*; they are not "we're not X" disclaimers. **For StraViTech:** use sparingly, if at all, given the founder rule against definition by negation.
- Jargon is pushed down into deliverables lists; headlines stay in business language.
- The About page slips into generic agency talk ("We are the best", "Dream team.").

## CTAs
- Primary: "Start a project" (2–3 times per page). Nav: "Get in touch". Variants: "Start a conversation", "Talk to us".
- Secondary: "See our work", "Read the case study".
- **A concrete response promise** ("within one business day"), plus a "Not sure which service you need?" path.
- No booking calendar, prices or lead magnet. This is close to our contact-form-only model.

## SEO and technical
- Next.js (server-rendered, so content is in the HTML), Tailwind v4 tokens, Plus Jakarta Sans via next/font, GSAP core for marquees.
- **Good:** one H1, a clean outline, clean trailing-slash URLs, strong internal linking (service ↔ cases ↔ siblings), unique metas, AVIF/WebP pipeline, lazy images, preloaded LCP image.
- **Bad:** no canonical, no OG tags, no JSON-LD at all, no FAQ schema, no robots.txt or sitemap, soft-404s (every unknown path returns 200 with the homepage), 330 KB homepage HTML, 57 hotlinked icons, no reduced-motion handling.

## Visual design
- Light UI. Ink #0B1226, brand blue #2E7CF6, navy #02042B for dark bands, surface #F5F7FB, fine hairlines.
- Extrabold headlines with tight tracking (-0.03em), fluid sizes, balanced wrapping.
- Real product screenshots in device frames. Stock-like process videos. Grayscale logos that colour on hover.
- No coded UI mocks; restrained motion (fade-up, hover nudges, marquees).

## Principles worth adopting (adapted to StraViTech)
1. **Headline the business state a system creates** ("one figure everyone trusts"), with the system named in the subhead and the tech lower still.
2. **Make proof the hero, or near it.** A real client outcome makes promise and proof arrive together (once results exist).
3. **One fixed service template** that reads as a method.
4. **Concrete handover lists** ("what you receive"), which counter the buyer's fear of slideware consulting.
5. **An indicative timeline with an honest footnote.**
6. **FAQs that answer ownership, risk and adoption fears.**
7. **Case studies as business stories with a spec sheet** and "Building something like X?".
8. **Group services by buyer intent**, each group with a one-line promise.
9. **A specific response promise beside the CTA**, and a "not sure where to start?" path.
10. **A clean light UI with one brand colour, tight extrabold type, and real screens.**

## Avoid
- Auto-rotating heroes and unfinished visuals.
- Unattributed or conflicting stats, and targets presented as results.
- Filler testimonials and generic About copy.
- Technical SEO gaps (canonical, OG, schema, robots, sitemap, proper 404s).
- Missing reduced-motion support.
