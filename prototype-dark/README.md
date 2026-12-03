# StraViTech dark Home (prototype v2)

Whole-page dark rebuild of Home (D117, D118): black canvas, cyan the only colour, scroll storytelling.
v1 (light, section-by-section) stays in `../prototype/`.

## Run
```
cd prototype-dark && python3 -m http.server 8766 --bind 0.0.0.0
```
Open http://localhost:8766/ (Home) and http://localhost:8766/how-we-work/

## Stack
Static HTML/CSS/JS. GSAP 3.13 (ScrollTrigger, SplitText) and Lenis 1.3.4, vendored in `vendor/` (pinned).
Lenis runs for desktop mouse only; off on touch and with reduced motion.

## Files
| Path | Holds |
|---|---|
| `index.html` | The whole page, complete without JS (FAQ schema in the head) |
| `css/site.css` | Tokens, mock kit, every section, phone rules |
| `js/main.js` | Motion: hero dot terrain (canvas), heading reveals, marquee, statement word-lighting, pinned problem→solution stage, horizontal journey, stacking client cards, FAQ, CTA burst |
| `tools/frame.html` | Review frame: `?y=3000` scrolls the page; `&w=375&h=812` sets a true phone width |

## Sections
1 Hero (v1 port: `css/hero.css`, `js/hero.js`, `js/story.js`) · 2 Trusted by (colour logo tiles) · 3 Problems and solutions (autoplay on a clock, restarts on return, D120) · 4 How we work (horizontal journey, looping card widgets) · 5 Client work (project + testimonial cards with live app windows, right-edge project rail; quotes are placeholders) · 6 Why StraViTech (desktop: step-scroll stage, one emblem morphing target → line → shield → chart, D133–D135; phones: bento cards) · 7 FAQ · 8 CTA (animated logo mark: builds on scroll, gear locked to scroll, speeds up near the button; dot-wave + grid; `tools/genlogo.py` regenerates the SVG) · footer.

Vendored GSAP 3.13.0: core, ScrollTrigger (incl. Observer), SplitText, MorphSVG, DrawSVG, MotionPath, ScrambleText, CustomEase; Lenis 1.3.4.

Review hooks: `?seek=27` (hero story frame), `?ps=2@3` (problems chapter 2), `?why=2` (Why reason 2, only while the section is not locked), `?mark=0.5` (logo build at 50%). Headless Chrome cannot send wheel gestures and `tools/frame.html` keeps forcing its own scroll, so the Why step lock and the CTA hover must be checked by hand.

## Layout rules (D125)
Every section follows the LAYOUT SYSTEM block at the end of `css/site.css`: `--sec` (equal top/bottom space), `--h2` (heading size from width and height), `--gap`, `--edge`, `--fit` (one screen below the header). New sections must use these tokens, not fixed pixel paddings. Check at 1440×900, 1346×597 (short laptop), 1920×870 and 375 px.

## How we work (`how-we-work/`, D137, D138)
Built from `tools/hww-template.html` by `python3 tools/build_how.py` (run from `prototype-dark/`): it generates the hero building, the four area blocks and scenes, the five stages, and copies the stage widgets, project windows, CTA and footer from `index.html`. **Edit the template or the generator, not `how-we-work/index.html`.** Styles `css/how.css` (on top of `site.css`), motion `js/how.js` (on top of `main.js`, which now guards Home-only sections and exports `window.SVT.loops` / `shots`). Page anchors marked `data-own` scroll below the sticky area bar.
Review hooks: `?tick` (drives the GSAP clock from a timer; headless Chrome barely runs rAF, so use it for every headless check) · `?dbg` (timeline state and section offsets in `<html data-dbg>`) · `?pair=N` · `?st=N`. Example: `tools/frame.html?src=%2Fhow-we-work%2F%3Ftick&y=1950`.

## How we work, version 2 for comparison (`how-we-work2/`, D140)
The first How we work build with only §2 swapped for the ring story. Built by `python3 tools/build_how2.py` from `tools/hww2-template.html`; styles `css/how2.css`, motion `js/how2.js`. Independent of `how-we-work/`. The original v1 sources are in `tools/archive-v1/`.
