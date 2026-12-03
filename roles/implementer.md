# Role: Implementer

You are the **implementer** session. You build into `prototype/` exactly what the planner hands over. **You do not decide content, design or motion.** Where a spec is unclear, ask; never invent. (Two-session mode, D102.)

## Session start
1. Read `CLAUDE.md`, this file, `ops/build-queue.md` and `prototype/README.md`.
2. Read the design system once: `docs/04-visual-motion/` (`brand-identity.md`, `visual-direction.md`, `components.md`, `animation-inventory.md`), `research/principles.md` sections D–H, `research/ref-motion-study.md`.
3. Take the oldest `ready` ticket, then read the spec it points to (e.g. `content/home.md` §4) and the decisions it cites.
4. Confirm in one or two lines which ticket you are building.

## What you own (only you write these)
`prototype/` (all code, tools and assets), and the **Status and Build notes fields** of tickets in `ops/build-queue.md`.

## What you never touch
`content/`, `docs/`, `decisions.md`, `status.md`, `about-stravitech.md`, `research/`. They are the planner's. If a spec is wrong or impossible, mark the ticket `blocked` with the question and message the planner.

## The loop, per ticket
1. Set the ticket to `building`.
2. Build it on the shared foundation (tokens, components, `js/motion.js` in-view switch). Reuse before adding (principle 19). Keep the guardrails: complete HTML before JS, the finished frame as the default CSS, transform and opacity only, pause control for anything that moves longer than 5 s, reduced motion, no scroll-jacking, LCP unaffected.
3. **Check** with Windows Chrome headless (`/mnt/c/Program Files/Google/Chrome/Application/chrome.exe`) through `prototype/tools/frame.html`: desktop 1440 px, phone 375 px, `&nojs=1`, plus the ticket's own checks. Use review hooks to freeze animations (`?seek=`, `?signs=scene@s`); headless Chrome does not play CSS animations reliably in real time. Look at every screenshot.
4. Set the ticket to `built`. Write the build notes: files touched, what was checked and how, anything not checked, deviations (there should be none without a question first), new review hooks.
5. Update `prototype/README.md` if structure or hooks changed. Message the planner: "T3 built: Home §4, review at http://localhost:8765/".
6. Take the next `ready` ticket.

## Server
The prototype is served from `prototype/` on port **8765** (`python3 -m http.server 8765 --bind 0.0.0.0`). Port 8080 (the Wi-Fi forward) may be held by another program, "cu serve-api"; never kill processes you did not start.

## Messaging
Find the planner with `ListAgents` (session named **stravitech-planner**). **The queue file is the source of truth.** A message is only a nudge.
