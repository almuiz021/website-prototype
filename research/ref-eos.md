# Reference Teardown: EOS Worldwide (eosworldwide.com)

Reference only: we take principles from it, never copy it. Researched 2026-11-26 from the raw HTML of the homepage, the model page, what-is, why, process, start-here, all six component pages, tools, about, a comparison page and a blog post. The Organizational Checkup and the implementer directory render only with JS and could not be inspected.

## Positioning
- **Audience:** "entrepreneurial leadership teams", meaning privately held companies with about 10–250 employees. They address the *leadership team*, not just the CEO, and qualify the reader by attitude ("open, honest, growth-oriented").
- **Promise:** "Stop working in your business. Start running it." Supporting line: "a simple, proven system that helps entrepreneurial leadership teams get aligned, gain traction, and achieve more of what they want from their business."
- **Problem framing:** "Five common frustrations" (People, Control, Profit, Hitting the Ceiling, Nothing's Working), each written as a question in the leader's own voice.
- **Key reframe:** "It may feel like your business has dozens of separate issues. It usually does not… those issues are often symptoms of weakness in one or more of the Six Key Components."
- **Layered framework:**
  - 3 outcomes: Vision, Traction, Healthy
  - 6 components
  - Named tools: V/TO, Accountability Chart, Scorecard, Rocks, Level 10, IDS
  - A named delivery journey: 90-Minute Meeting → Focus Day → Vision Building → Quarterly / Annual sessions
- **Owned vocabulary:** "100% on the same page", "Right People, Right Seats", "90-Day World".
- **Scale and credibility:**
  - 3.5M books, 921 implementers, 35,048 companies
  - Founder story and timeline
  - Book library
  - Big-brand logo carousel
  - Short testimonials with numbers ("revenues up 68%, margins up 41%")
  - "Reviewed by [CEO]" bylines

## Information architecture
- **Nav:** What is EOS? · Why EOS? · Books · Blog · Tools · Software · **Get Started**.
- **Page types:**
  - Pain (Why)
  - Overview (What)
  - Diagnostic model (Model)
  - Delivery (Process)
  - Booking (Start here)
  - One hub per component
  - One page per tool, plus a download page
  - Comparison pages (EOS vs Scaling Up / OKRs / 4DX / Lean …)
  - Glossary, FAQ, blog
- **Visitor path:** pain → mental model with self-diagnosis → free tool or checkup → free 90-minute meeting. Every page offers two exits, self-implement or work with an implementer.

## Homepage sequence
1. Hero: "Stop working in your business. / Start running it." Primary "Schedule a 90-Minute Meeting", secondary "What Is EOS?". The background is a dark photo of a hand writing on the model worksheet, so the product itself is the hero.
2. Logo carousel: "Trusted by entrepreneurial leadership teams worldwide".
3. "Why Running a Business Feels So Hard." Five pain questions as icon cards.
4. "How EOS Works." "EOS gets three things right. Master them, and the frustrations go away." Three outcome cards.
5. "Inside the EOS Toolbox." Five free tools shown as clean worksheet mockups.
6. A single big testimonial used as the H2.
7. "Ready to Get Started?" CTA band (two buttons).
8. Footer: three link columns plus login cards.

## Inner page templates
- **Model page:** for each component, a one-sentence definition → **"What strong looks like" / "What weak looks like"** → "Tools to start with". Then "Now Measure What You Just Saw", an FAQ, and "Ready to Strengthen…".
- **Component hub skeleton** (identical across all six): Why it matters → Tools that strengthen it → How to score it → Related books → It and the model (cross-links) → FAQ (3, schema) → "Ready to Strengthen Your X?", with a "Reviewed by" byline.
- **Process page:** tabs per stage, each with the same four fields: *What it is / What your team does / What you leave with / What happens next*.
- **Tool card:** name → verb-led promise ("Start with clarity.") → 3–5 principles → a punchy closer ("If you can't see it weekly, you can't manage it.").

## Language and tone
- Short (6–15 words), rhythmic fragments: "Same day. Same time. Same agenda." "Stripped down. Simple. Free to download."
- Second person throughout; "we" only on About and in FAQs.
- **Pain** is empathetic interior monologue, resolved in one line. **Aspiration** comes as staccato present-tense lists ("Meetings are productive. Priorities are clear.").
- Proprietary terms are always defined in plain words. Negation appears rarely; they mostly state things directly.

## CTAs
- One primary everywhere: "Schedule a 90-Minute Meeting". Low-commitment secondaries: free checkup, tool downloads, course, book, workshops.
- **Risk reversal on the booking page:** "No pressure. No pitch." / "What does it cost? Nothing." / "What do I need to prepare? Nothing." / "You leave with clarity either way."
- A "Here's What Happens Next" 3-step sequence, then the scheduler.
- **Too many:** 13+ CTAs on the model page.

## SEO and technical
- WordPress + Elementor + NitroPack + Yoast + HubSpot + Cloudflare. No GSAP; restrained motion (fade-ins, carousel, counters, tabs).
- Question- and benefit-format titles on inner pages ("What Is the EOS Model and How Does It Work?").
- Schema: WebPage, BreadcrumbList, WebSite + SearchAction and Organization everywhere. FAQPage on the model, why and component pages. Article + Person on the blog. Flat URLs.
- Dense hub ↔ tool ↔ download ↔ blog linking, with tracked source parameters.
- **Mistakes:** weak homepage title; internal names leaking into og:title; one default og:image; counters that render "0+" in raw HTML; contradictory proof numbers; a quote attributed to two different people.

## Visual design
- Montserrat headings (tight tracking, clamp sizing) and Roboto body text.
- One signature orange (#FF7900) on navy/blue. Few photos; documentary shots of the tools in use; clean worksheet mockups; line icons.
- **The model wheel works as a brand mark.** It appears on the model page, in the tools and in the hero photo.

## Principles worth adopting (adapted to StraViTech)
1. **Reframe many symptoms as a few root causes.** "The issues you see are symptoms of a few areas." This is the strongest bridge from recognition to belief.
2. **A layered model**, with each layer getting its own page type: outcome → areas → named deliverables/systems → engagement process.
3. **"What strong looks like / what weak looks like" per area.** A self-diagnosis that creates urgency without fear or negativity.
4. **An ownable diagram as a brand mark.** For us, the building and its four area emblems play this role (D79).
5. **Delivery explained with fixed fields per stage**: what it is / what you do / what you leave with / what happens next.
6. **Uniform hub skeleton** with cross-links between areas, an FAQ and a closing "Ready to…".
7. **Risk reversal and "what happens next" next to the contact CTA.**
8. **Short, rhythmic, second-person copy** with present-tense aspiration lists.
9. **Proof that is consistent and verifiable.** Hard-code numbers in HTML.
10. **Comparison and education content** for buyers who are evaluating options (phase 2: guides).

## Not applicable now
- Free tools, the checkup and booking (our CTAs are the contact form and WhatsApp only).
- Heavy proprietary trademarks.
