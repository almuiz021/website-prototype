# StraViTech prototype

Static HTML/CSS/JS reference build (D86, D88). Content and specs: `../content/`, `../docs/`.

## Run
```
cd prototype && python3 -m http.server 8765
```
Open http://localhost:8765/ . For phones on the same Wi-Fi: `python3 -m http.server 8080 --bind 0.0.0.0` (if 8080 is taken, use 8765 and add a portproxy for it); Windows forwards port 8080 to WSL (set up 2026-11-28); open http://<laptop Wi-Fi IP>:8080/ (find it with `ipconfig`). Pages linked from the menu do not exist yet; they are built page by page.

## Structure
| Path | Holds |
|---|---|
| `css/tokens.css` | Design tokens (colour, type, spacing, radius, motion) and self-hosted fonts |
| `css/base.css` | Reset, type, layout primitives, focus, reduced motion |
| `css/components.css` | Shared components: header, services menu, mobile menu, sticky bar, footer, buttons, emblems, story panel |
| `css/home.css` | Home sections (§1 hero and its story timeline, §2 logos) |
| `css/scenes.css` | Scene kit (D105), shared by §3, §4 and service pages: lit panel `.sk-panel` (`.sk-fix` = §4 white/cyan theme), caption bar `.sk-bar` with progress track `.sk-track`, mock card `.sk-card` (+ `.sk-back` depth), header row `.sk-head`/`.sk-tile`/`.sk-src`/`.sk-meta`, avatar `.sk-av`, chip `.sk-chip`, icon `.sk-ico`, rolling counter `.sk-roll`, entrance `.sk-in` (`--d` delay). Animations run under `[data-play]`, freeze under `[data-paused]` |
| `css/path.css` | §4 How we work (short): filling path, stage dots, five live cards |
| `css/area-scenes.css` | Area fix scenes (Vision cascade, Structure approval, Operations live view, Presence found) + emblem draw + caption swap; kept for How we work, used by §3 pairs 01/03 |
| `css/pairs.css` | §3 Problems and solutions: sticky split stage, pair strip, problem/solution panels, seam node, iris, the four pairs' scenes (reuses the Decisions and Versions scenes) |
| `js/motion.js` | The in-view switch and story controller (play once, ambient, pause/play/replay) |
| `js/hero.js` | Home hero opening: centred headline, 1.5 s hold, move into the column (FLIP) |
| `js/path.js` | §4 scroll → progress: fills the line, lights dots both ways, plays a card when its dot lights |
| `js/pairs.js` | §3 stage clock per pair (problem 0.4 s, hand-over 6 s, solution 6.4 s, 13 s), scroll-chosen pair on desktop, stacked on phones, one Pause/Play/Replay |
| `js/logos.js` | §2 "Trusted by" logo loop: hover/hold/focus pause, drag and swipe |
| `js/site.js` | Header state, services menu, mobile menu, sticky bar, footer groups |
| `tools/build_path.py` | Generates the §4 markup (five stages and cards) and injects it after §3 |
| `tools/scenes_fix.py` | Markup sources for the area fix scenes and inline emblems (imported by `build_pairs.py`; for How we work later). `tools/scenes_problem.py` = the Decisions and Versions problem scenes |
| `tools/scenes_fix.py` | Markup sources for the area fix scenes and inline emblems (imported by `build_pairs.py`; for How we work later). `tools/scenes_problem.py` = the Decisions and Versions problem scenes |
| `tools/build_hero_story.py` | Generates the hero building SVG and injects it into `index.html` |
| `tools/frame.html` | Review tool: shows a page at a set width (`?w=375&h=812&src=/`), `&nojs=1` blocks scripts |

## Review hooks
- `/?seek=6.5` freezes the hero story at 6.5 s (storyboard check). Press Play to continue from there.
- `/?pairs=2@9` shows §3 pair 2 frozen at 9 s on its stage clock (problem 0.4–6 s, solution 6.4–12.6 s; `@13` = both final frames).
- `/?path=0.6` scrolls §4 to 60% progress; lit cards show their final frame.
- Scene-kit icons are `<symbol id="k-*">` in the sprite at the top of `index.html` (mail, chat, phone, person, people, calendar, file, files, folder, search, lock, tick, ticks, clock, bell, chart, target, building, board, inbox, laptop, bank, pointer).
- `tools/frame.html?...&wait=900` scrolls after the page's own hooks have run (e.g. `src=/%3Fpairs%3D4%4013&sel=.site-footer&y=-700&wait=900`).
- Headless Chrome does not run CSS transitions/animations in real time: a live-scrolled screenshot can catch a scene at opacity 0. Use the hooks for checks.
- `tools/frame.html?...&sel=.pairs&y=200` scrolls the framed page to an element.
- Reduced motion: turn on the system setting; the finished frame shows with a Play button.

