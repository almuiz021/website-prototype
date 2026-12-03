# How People Actually Read a Website

**Date:** 28 November 2026. **Why:** founder question in Phase 5: do people read everything? If not, how should content be shown so the most important thing gets through, instead of treating every line as special?
**Use:** an input to every Phase 5 section (content → UI → motion). Evidence levels follow `reasoning-parameters.md` (P10).

---

## 1. The short answer

**No. Almost nobody reads a website.** People glance, decide in seconds whether to stay, then scan headings and the first words of lines. Only a few read a section word by word, and only once something has earned it. A page works when someone who reads **only the headline, the headings and the pictures** still gets the message.

## 2. What the research says

| # | Finding | Figure | Source | Evidence |
|---|---|---|---|---|
| 1 | **People scan; few read word by word** | 79% of test users scanned any new page; 16% read word by word | Nielsen and Morkes, 1997 ([NN/g](https://www.nngroup.com/alertbox/9710a.html)) | Strong (repeated many times since), but old |
| 2 | **Only a fraction of the words get read** | At most 28% of the words in an average visit, about 20% more realistically; the share falls as pages get longer | Nielsen, 2008, from logs of real browsing ([NN/g](https://www.nngroup.com/articles/how-little-do-users-read/)) | Moderate (a calculated upper limit, not eyetracking) |
| 3 | **The stay-or-leave decision takes about 10 seconds** | The first 10 s are when most visitors leave; a page that holds someone for 30 s has a fair chance of a much longer visit. The average page view is a little under a minute | Microsoft Research dwell-time study of 205,873 pages, reported by NN/g ([NN/g](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/), [Microsoft](https://www.microsoft.com/en-us/research/wp-content/uploads/2010/10/dwelltime.pdf)) | Strong (large sample) |
| 4 | **Many visits are shorter still** | 55% of page views got under 15 s of active attention (2014); later 45% of article readers left within 15 s | Chartbeat, about 2 billion visits ([TIME](https://time.com/12933/what-you-think-you-know-about-the-web-is-wrong/), [Chartbeat](https://chartbeat.com/resources/research/scroll-behavior-across-the-web/)) | Strong for news sites; directional for business sites |
| 5 | **The first screen gets most of the attention** | 57% of viewing time is on the first screenful, 17% on the second, the remaining 26% spread over the rest | NN/g eyetracking, 2018 ([NN/g](https://www.nngroup.com/articles/scrolling-and-attention/)) | Strong |
| 6 | **The eye leans left** | About 80% of fixations fall on the left half of the screen (on a 1920 px screen) | NN/g eyetracking, 130,000+ fixations ([NN/g](https://www.nngroup.com/articles/horizontal-attention-leans-left/)) | Strong |
| 7 | **Headings are what scanners read** | Of four scanning patterns (F-pattern, spotted, layer-cake, commitment), the "layer-cake", reading headings and subheadings only, is the most effective, and good headings encourage it | NN/g eyetracking ([NN/g](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/), [F-pattern](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)) | Strong |
| 8 | **Only the first two words of a line are seen** | Scanners usually take in about the first 2 words of a heading or link | NN/g, 2006 ([NN/g](https://nngroup.com/articles/first-2-words-a-signal-for-scanning)) | Moderate |
| 9 | **Looks are judged in a twentieth of a second** | Visual appeal is judged in 50 ms, and that judgement matches the one made after longer viewing | Lindgaard et al., 2006 ([Nature](https://www.nature.com/news/2006/060109/full/news060109-13.html)) | Strong (replicated) |
| 10 | **Design is the main credibility signal** | "Design look" came up in 46.1% of people's comments on why they trusted a site, more than anything else | Stanford Web Credibility study, 2,684 people ([Consumer Reports summary](https://advocacy.consumerreports.org/research/how-do-people-evaluate-a-web-sites-credibility/)) | Strong, but 2002 |
| 11 | **Anything that looks like an ad is skipped** | People ignore elements that look like ads, including real content styled like a promo box | NN/g ([NN/g](https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/)) | Strong |
| 12 | **Phones punish long, difficult text** | Easy text is understood equally on phone and computer; difficult text is understood less and read more slowly on a phone | NN/g, 2016 ([NN/g](https://www.nngroup.com/articles/mobile-content/)) | Moderate |
| 13 | **B2B buyers decide mostly without you** | Buyers spend about 17% of the purchase time meeting suppliers (about 5% each if they compare three) and most of the rest researching alone, much of it online | Gartner ([Gartner](https://www.gartner.com/en/sales-service/insights/b2b-buying-journey)) | Moderate (17%: Gartner; online research share: secondary sources) |
| 14 | **Emphasis wears out with use** | If many things are highlighted, highlighting stops working; a common typographic guide is to emphasise no more than about 10% of the text | Typography practice ([Martin Fowler](https://martinfowler.com/bliki/ExcessiveBold.html), [Baymard](https://baymard.com/research-articles/highlighting-text-online)) | Directional (expert guidance, not a controlled study) |

**Limits:** several key studies are old (1997–2008) or from news sites. Newer studies point the same way, so the direction is safe even where the exact numbers have moved.

## 3. What a visitor actually takes in

A visitor moves through three layers. Each layer reaches fewer people than the one before.

```
GLANCE   everyone · first 10 seconds · first screen
         → the look (trust), the headline, the picture
SCAN     those who stay · headings, first words, pictures, buttons
         → the story told by headings alone
READ     a few · one or two sections that matter to them
         → the detail, the proof, the answers
```

The founder's instinct is right: **if everything is special, nothing is special.** Every section gets **one point**, and that point must survive at the scan layer.

## 4. What this means for StraViTech

| # | Rule for Phase 5 | Why (findings) |
|---|---|---|
| R1 | **One point per section.** Before writing a section, state its one point in a sentence. Anything that does not serve it is cut or moved to a deeper page | 2, 14 |
| R2 | **The heading carries the point.** If a reader sees only the heading, they get the point. The body supports it and is never needed to understand it | 7 |
| R3 | **The heading chain tells the story.** Read top to bottom, the Home H2s alone should give the whole argument: signs → four areas → outcome → how we work → proof → why us → start | 7 |
| R4 | **Front-load.** The first two words of every heading, card title and link carry the meaning ("Approvals wait…", not "When it comes to approvals…") | 8 |
| R5 | **The first screen does the main work.** It has to say what StraViTech is, what the reader gets, and how to start, within about 10 seconds | 3, 4, 5, 9 |
| R6 | **Key text on the left, pictures on the right.** Our hero already does this (text left, story right) | 6 |
| R7 | **Emphasis budget.** At most one highlighted element per section; at most two cyan words in a heading; bold almost never in body text | 14 |
| R8 | **Short body copy.** About half the words of brochure writing; sentences of 20 words or fewer (already in the voice guide); nothing hard that a phone reader would trip on | 1, 2, 12 |
| R9 | **Show, then tell.** A picture, a mock or a number explains faster than a paragraph. The building, the emblems and the service mocks are scan-layer content | 5, 7, 9 |
| R10 | **Nothing that looks like an ad.** No promo boxes, banners or text inside images; proof and CTAs look like part of the page | 11 |
| R11 | **The site is the salesperson.** Buyers research alone for most of the decision, so the site must answer their real questions (what you do, how, proof, how to start) without a call | 13 |
| R12 | **Visual quality is part of the message.** At 50 ms the look decides whether the words get a chance | 9, 10 |

## 5. What this says about the hero we have built

| What we have | Fits? | Note |
|---|---|---|
| Headline alone, large, centred, then subline | ✔ | Matches R2, R5: one strong point in the first seconds |
| Text left, story right | ✔ | R6 |
| Two cyan words in the headline, one cyan subline | ✔ | Within R7; adding more would break it |
| **Story length 28.5 s, with the "→ Growth" sum at the end** | ⚠ | Most visitors decide within about 10 s (finding 3) and many leave within 15 s (finding 4), so many will see only "Your business today" and the Vision step. The headline carries the core message, so this is safe, but **the point of the story lands only for those who stay**. Options for the founder: keep it (the story rewards those who stay), or show the four outcomes earlier |
| **Buttons appear when the story ends (about 32 s)** | ⚠ | The scroll, pause and keyboard triggers and the header button cover most visitors (D93). Worth measuring after launch: hero-button clicks against header-button clicks (P15) |

## 6. Proposed additions to `principles.md`
R1–R4 (one point per section, headings carry it, heading chain, front-loading) and R7 (emphasis budget) are new. They should be added to the principles at the next checkpoint, if the founder agrees.
