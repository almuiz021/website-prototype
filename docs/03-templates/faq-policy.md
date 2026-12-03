# 3.5 FAQ Policy

**Status:** ☑ signed off ("agreed", 2026-11-27). Decisions: D67, D68. Rewritten after founder feedback and the reference study in `research/ref-faq-patterns.md`.
**What this is:** the rules every FAQ follows, and the register of which question lives on which page. Questions are **meaning-level wording**; final wording and answers are written in Phase 5.
**Purpose of every FAQ set (founder):** move the reader one step forward in understanding and confidence that StraViTech can deliver, read almost like a summary of the page, and earn visibility in search, AI Overviews and AI assistants (SEO, AEO, GEO).

---

## 1. The pattern (D67)

Every FAQ set mixes two kinds of question:

| Kind | Mark | Purpose | Count per service page |
|---|---|---|---|
| **Search questions** | **S** | Questions people actually type into Google or ask an AI assistant ("What is a CRM system?"). Answered as the clearest plain explanation, so Google can rank it and AI assistants can quote and link it. Builds credibility: StraViTech explains the topic | 2–3 (including the cost question) |
| **StraViTech questions** | **T** | The arc: what's included → how StraViTech does it → what changes → how to start. Moves the reader towards the free call | 3–4 |

**Order on the page:** search questions first (definition first, as Local Plus does), then the StraViTech arc, always ending with **"How do we get started with {service}?"** (the invitation, EOS pattern).

## 2. Rules

| # | Rule |
|---|---|
| 1 | **Each question lives on exactly one page.** Every question names its topic, so "How do we get started with a custom CRM?" and "…with a website?" are different questions with different answers (each names that service's first step) |
| 2 | **Questions in the searcher's words**, from the workbook's People Also Ask list and `keyword-addendum.md` question phrases. The page's service phrase appears in most questions (Local Plus pattern) |
| 3 | **Search answers (S):** the first sentence is a complete, neutral definition or answer that stands alone and uses the term ("A CRM system is software that…"); no sales language in that sentence; 40–60 words in total; may end with one line connecting to StraViTech. No invented statistics |
| 4 | **StraViTech answers (T):** confident and direct, often opening with a short statement ("Three things:", "Yes."); build confidence through *how* the work is done (Pronttera pattern), not through claims; 30–60 words; present tense; no figures promised |
| 5 | **Cost questions** (one per service page, an S question): no prices (D10). The answer names what the cost depends on for that service, then invites: the free call gives a clear estimate. Each answer differs because each service's cost drivers differ |
| 6 | **Never in an FAQ:** logistics (meeting in person, office, areas covered) · questions answered with what StraViTech is not ("Do you also advise on finance?") · guarantees, disclaimers, terms or legal-style caveats · deep technical detail that belongs in the sales conversation · prices · size framing ("for small business") · place names on main pages (D49) |
| 7 | **No unconfirmed facts:** a question whose answer needs a [confirm] fact (durations, support period) is held until the fact is confirmed |
| 8 | **FAQ vs guide:** an FAQ answers a topic in ~50 words; the full explanation lives in a guide (`/insights/`) and the FAQ links to it, so the two never compete for one search |
| 9 | **Markup:** native `<details>`, all answers in the HTML, first item open, mirrored exactly in FAQPage JSON-LD. Since 2023 Google shows FAQ rich results only for a few site types; the schema still helps search engines and AI assistants read the page, and the answer text is the main value |
| 10 | **The register below is the source of truth.** New questions are added here first |

**Counts:** Home 7 · How we work 6 · service pages 6–7 · Pune 4 · Mumbai and Bengaluru 3 each · guides 0–4 · none on Services, About, Contact, Thank you, 404, Case studies.

## 3. Register

### Home (7)
| | Question |
|---|---|
| S | What does a business growth consultant do? |
| S | How do you build systems into a business so it can grow without depending on the owner? |
| T | What does StraViTech do? |
| T | What are the four areas StraViTech works on? |
| T | How does an engagement with StraViTech work? |
| T | What changes for a business that works with StraViTech? |
| T | How do we get started with StraViTech? |

### How we work (6)
| | Question |
|---|---|
| S | What is a business growth plan? |
| S | How do you turn business goals into weekly targets for a team? |
| T | Why does StraViTech work across four areas? |
| T | How is the growth plan built for our business? |
| T | Can we start with one area or one system? |
| T | How involved is the owner during an engagement? |

### Service pages

**Growth strategy consulting**
| | Question |
|---|---|
| S | What is growth strategy consulting? |
| S | What is a goal cascade, and how does it work? |
| S | How much does growth strategy consulting cost? |
| T | What do we receive from a growth strategy engagement? |
| T | How does StraViTech make sure the plan is carried out week by week? |
| T | What changes when the whole team works to one plan? |
| T | How do we get started with growth strategy consulting? |

**Organisational structure consulting**
| | Question |
|---|---|
| S | What is organisational structure, and why does it matter as a company grows? |
| S | What is a RACI (responsibility) matrix? |
| S | How much does organisational structure consulting cost? |
| T | What do we receive from an organisational structure engagement? |
| T | How does StraViTech set who decides what? |
| T | What changes when every decision has an owner? |
| T | How do we get started with organisational structure consulting? |

**Approval workflow system**
| | Question |
|---|---|
| S | What is an approval workflow? |
| S | How much does a custom approval workflow system cost? |
| T | What does StraViTech's approval workflow system include? |
| T | How is the system set up around who approves what in our business? |
| T | What changes when every approval has a route and a record? |
| T | How do we get started with an approval workflow system? |

**Business process improvement**
| | Question |
|---|---|
| S | What are standard operating procedures? |
| S | How do you document business processes? |
| S | How much does business process improvement cost? |
| T | What do we receive from a process improvement engagement? |
| T | How does StraViTech get processes followed day to day? |
| T | What changes when every job follows a defined process? |
| T | How do we get started with business process improvement? |

**Custom software development**
| | Question |
|---|---|
| S | What is custom software development? |
| S | Custom or off-the-shelf software: which suits a growing business? |
| S | How much does custom software development cost? |
| T | What kinds of software does StraViTech build? |
| T | How does StraViTech build software around how our business works? |
| T | What changes when the business runs on software built for it? |
| T | How do we get started with custom software development? |

**Mobile app development**
| | Question |
|---|---|
| S | What can a business app do for a company? |
| S | How much does it cost to develop a business app? |
| T | What kinds of apps does StraViTech build? |
| T | How does StraViTech build apps that connect with our existing systems? |
| T | What changes when staff and customers have the app? |
| T | How do we get started with mobile app development? |

**Custom CRM development**
| | Question |
|---|---|
| S | What is a CRM system? |
| S | Custom or ready-made CRM: which suits a growing business? |
| S | How much does a custom CRM cost? |
| T | What does a StraViTech custom CRM include? |
| T | How does StraViTech build a CRM around the way we sell? |
| T | What changes once the business runs on its own CRM? |
| T | How do we get started with custom CRM development? |

**Custom ERP development**
| | Question |
|---|---|
| S | What is an ERP system? |
| S | What is a custom ERP, and when is it the right choice? |
| S | How much does custom ERP development cost? |
| T | Which parts of the business can a StraViTech ERP connect? |
| T | How does StraViTech build an ERP in phases? |
| T | What changes when every department works from one system? |
| T | How do we get started with custom ERP development? |

**Billing and invoicing software**
| | Question |
|---|---|
| S | What is billing and invoicing software? |
| S | How much does custom billing software cost? |
| T | What does StraViTech's billing and invoicing software include? |
| T | How is the software built around how our business bills? |
| T | What changes when billing, ledger and payments sit in one system? |
| T | How do we get started with billing and invoicing software? |

**Financial system and dashboards**
| | Question |
|---|---|
| S | What is a financial dashboard? |
| S | What should a management dashboard show? |
| S | How much does a custom financial dashboard cost? |
| T | What does StraViTech's financial system include? |
| T | How does the dashboard get its figures from our existing records? |
| T | What changes when cash, receivables and margins are visible every day? |
| T | How do we get started with a financial system? |

**Operations management system**
| | Question |
|---|---|
| S | What is an operations management system? |
| S | How much does a custom operations management system cost? |
| T | What does StraViTech's operations management system cover? |
| T | How does it fit the way our teams already work? |
| T | What changes when every job, commitment and document is tracked in one place? |
| T | How do we get started with an operations management system? |

**Business process automation**
| | Question |
|---|---|
| S | What is business process automation? |
| S | Which business processes can be automated first? |
| S | How much does business process automation cost? |
| T | What does StraViTech automate, and where does AI help? *(D53)* |
| T | How does StraViTech automate WhatsApp and other communication? |
| T | What changes when routine work runs on its own? |
| T | How do we get started with business process automation? |

**Digital marketing**
| | Question |
|---|---|
| S | What is digital marketing for a B2B business? |
| S | How much does a digital marketing agency charge? |
| T | What does StraViTech's digital marketing include? |
| T | How does StraViTech plan digital marketing around the business's goals? |
| T | What changes when enquiries arrive through more channels? |
| T | How do we get started with digital marketing? |

**Website design and development**
| | Question |
|---|---|
| S | What makes a good business website? |
| S | How much does a business website cost? |
| T | What's included in a StraViTech website? |
| T | How does StraViTech build a website that shows the company at its real size? |
| T | What changes when the website starts bringing enquiries? |
| T | How do we get started with a new website? |

**SEO and AI search**
| | Question |
|---|---|
| S | What is SEO? |
| S | What is generative engine optimisation (GEO)? |
| S | How do businesses get recommended by ChatGPT and other AI assistants? |
| S | How much does SEO cost? |
| T | What's included in StraViTech's SEO and AI search work? |
| T | How does StraViTech make a business easier to find in Google and AI answers? |
| T | How do we get started with SEO? |

**Google Business Profile management**
| | Question |
|---|---|
| S | What is a Google Business Profile (Google My Business)? |
| S | How do you rank in the Google map results? |
| S | How much does Google Business Profile management cost? |
| T | What does StraViTech's profile management include? |
| T | How do reviews and posts strengthen the profile? |
| T | How do we get started with Google Business Profile management? |

### Location pages (place names allowed here only)
| Page | | Question |
|---|---|---|
| **Pune** | S | How do you choose a software development company in Pune? |
| | S | How can a Pune business grow its online visibility? |
| | T | What does StraViTech do for businesses in Pune? |
| | T | How do Pune businesses get started with StraViTech? |
| **Mumbai** | S | How do you choose a business growth firm in Mumbai? |
| | T | What does StraViTech do for businesses in Mumbai? |
| | T | How do Mumbai businesses get started with StraViTech? |
| **Bengaluru** | S | How do you choose a custom software company in Bengaluru? |
| | T | What does StraViTech do for businesses in Bengaluru? |
| | T | How do Bengaluru businesses get started with StraViTech? |

"How do you choose…" answers give honest buyer criteria (proof of real systems, a plan before the build, understanding of operations), never a "No.1" claim.

### Guides
0–4 follow-up questions per guide, added here when each guide is written.

## 4. Ownership and support
Not included as FAQ questions (founder: not a buyer concern to lead with; D62). Revisit only if real enquiries keep asking.
