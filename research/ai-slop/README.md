# AI-slop research: StraViTech

Why the dark build reads as AI-generated, and what to do about it. Researched 2026-12-02. Research only: no build files or decisions were changed.

| File | Holds |
|---|---|
| `01-teardown.md` | Element-by-element audit of the dark Home and How we work, CSS measurements, slop score (≈ 43), authorship tests, what StraViTech already owns |
| `02-root-causes.md` | Why it happened on this project (and on other projects): open choices filled by defaults, D117 black + cyan, D105 scene kit, motion as quantity, SaaS references, default typefaces, one-pass generation, no identity file, missing real content |
| `03-fix-plan.md` | Four founder decisions in the reasoning-parameters format (canvas, display type, visuals, motion budget), changes that follow the signed brand rules, content to gather, references, sequence |
| `shots/` | Audit screenshots (`home-*`, `how-*`, `m-home-0`) and consultancy references (`ref-*`) |

**The generic, reusable playbook** (all browser UI, all projects): `~/design-playbook/` (start with its README). The Claude Code skill `~/.claude/skills/ui-without-slop/` applies it automatically to UI work.
