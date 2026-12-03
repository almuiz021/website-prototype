# Scene Kit: How Every Coded Scene Looks (D105)

**Status:** set 2026-11-30 from the founder's review of Home §3: "the mechanism is right, but it looks raw, basic and dull". This is the visual standard for every coded scene: Home §3 (the situation), Home §4 (the fix) and the service-page stories. It sits on `brand-identity.md` (colours, type), `visual-direction.md` and `components.md` C30/C32. Principle 50: the scenes are the proof that StraViTech builds the best websites, so they must look like a real, well-made product, never a wireframe.

---

## 1. What made the first build look raw
| Seen in the §3 build | Why it reads as basic |
|---|---|
| Flat white rectangles on flat navy, all the same weight | No depth, no hierarchy; reads as a wireframe |
| Text-only cards: no icons, avatars, chrome or status marks | Doesn't look like real software |
| Contents float in the middle with empty bands above and below (Versions) | Composition not designed; the panel feels empty |
| Uniform grid over the whole panel | Mechanical texture, no light |
| Caption is a plain line of white text | No sense of progress through the story |
| Left column: plain text, large empty space under each sign, header leaves the top right empty | The page around the stage looks unfinished |

## 2. The panel (stage)
| Item | Spec |
|---|---|
| **Base** | Navy 950, radius 24 px (desktop) / 18 px (phone) |
| **Light** | Two soft radial glows inside the panel: one top-left (`#1B2B56` at 70%, about 60% of panel width), one bottom-right, very faint (`#12A5C9` at 6% in §4 only; §3 uses `#33435F` at 25%). The panel looks lit, not painted |
| **Grid** | The blueprint grid (24 px, white 4%) fades out towards the edges (radial mask), strongest behind the scene |
| **Edge** | 1 px inner hairline (white 8%) plus a soft outer shadow `0 30px 80px -20px rgba(10,22,51,.45), 0 2px 6px rgba(10,22,51,.15)` |
| **Fill** | The scene composition fills about 80% of the panel width and 70–80% of its height, optically centred (slightly above centre). No empty bands |
| **Caption bar** | Along the foot, separated by a 1 px white-8% line: on the left a **progress track** (four short segments, the current one filling over the scene's length, white 20% → white 80% in §3, Cyan 300 in §4); the caption in Sora 600, 20 px desktop / 17 px phone, white; on the right the Pause / Play / Replay button (44 × 44, white-10% fill, 1 px white-15% ring, radius 12) |

## 3. Mock cards (the "app" layer)
Scenes are built from cards that look like screens of real software.

| Item | Spec |
|---|---|
| **Surface** | §3 situation: `#F3F6F9` (slightly off-white, so it reads quieter). §4 fix: pure white |
| **Shape** | Radius 14 px; padding 14–18 px; shadow `0 1px 2px rgba(10,22,51,.25), 0 12px 32px -8px rgba(0,0,0,.45)` |
| **Header row** | Every card has one: a 28 px rounded-square **glyph tile** (story-grey-500 at 12% fill + story-grey-700 line icon in §3; Cyan 500 at 12% + Cyan 600 icon in §4) · the source label (Inter 600, 11 px, uppercase, +0.06em, Grey 600) · metadata on the right (time, count), tabular numerals |
| **Type scale inside cards** | Title Inter 600 14 px Ink · body Inter 400 13 px Grey 600 · meta 11 px. Never more than three sizes in one scene |
| **People** | Initials avatars (24 px circles, story greys, white initials) where a person acts: "Stores", "Accounts", "Owner" |
| **Status chips** | Pill, 11 px, 600. §3: story-grey-700 text on story-grey-500 at 14%, with a small dot. §4: Cyan 600 text on Cyan 500 at 12%, with a tick or dot. No red, no green, no amber (D72) |
| **Depth** | Cards sit on two or three layers: the card in focus at full size and shadow; supporting cards slightly smaller (scale .96), 85% opacity, softer shadow. Overlaps of 8–16 px are allowed and look designed |
| **Icons** | One line-icon set (1.75 px stroke, round caps), inline SVG sprite: mail, chat, phone, person, calendar, file, folder, search, lock, tick, clock, bell, chart, target, building |

## 4. Colour in scenes (D72 kept)
- **§3 (situation):** story greys and off-white only. "Waiting" and "ageing" are shown by **motion and fading**, never by red or amber: a badge's text counts up, a card slowly loses contrast, a pulse slows.
- **§4 (fix):** the same layout language in white, with **Cyan 500 / 600 as the only accent**: connectors drawing, ticks landing, the active chip, a soft cyan glow (`0 0 0 6px rgba(18,165,201,.12)`) on the element that just changed.
- The pairing is the message: the reader sees the same kind of screen go from grey and stuck to white and moving.

## 5. Motion inside scenes
| Item | Spec |
|---|---|
| **Entrance** | Cards rise 10 px, scale .98 → 1, blur 4 px → 0, opacity 0 → 1, 420 ms `--ease-settle`, staggered 90 ms |
| **Swap between scenes** (sticky stage) | Outgoing scene: opacity → 0 and scale → .98, 260 ms; incoming as entrance. No slide; no hard cut |
| **Counters** | Tabular numerals, each digit rolls (translateY) rather than snapping |
| **Connectors** (§4) | SVG stroke drawing, 500 ms, then a small cyan dot travels along it |
| **Ticks** (§4) | Circle fills, tick strokes in, 300 ms, with one soft glow pulse |
| **Pointer** (§4 only, optional per scene) | A small navy cursor moves to the action (Submit, Approve) and taps (scale .9 → 1); used at most once per scene |
| **Holds** | Every beat holds at least 1.2 s before the next starts, so it can be read |
| **Rules** | Transform, opacity and filter only (plus SVG stroke offset); play once per activation, then hold the final frame; stop off screen; reduced motion and no JS show the final frame |

## 6. The page around the stage
| Item | Spec |
|---|---|
| **Section header** | Desktop: H2 on the left (7 columns), lede on the right (5 columns), bottom-aligned, so no empty corner above the stage |
| **Step list** (§3 signs, §4 uses the deck instead) | Each item: a 40 px glyph tile (the scene's icon, story greys) · title Sora 600 24 px · body 17 px. The item is **vertically centred** against the panel when active. A vertical rail runs beside the list; the active item's section of the rail **fills over the scene's length** (navy 800), matching the progress track in the panel. Inactive items at 35% opacity, the active one at full strength, 300 ms cross-fade |
| **Surface rhythm** | §3 on Soft Tint with a faint white-to-tint fade at its top edge; §4 on white |
