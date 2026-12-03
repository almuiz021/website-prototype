# 4.2 The Building and the Four Area Emblems

**Status:** ☑ signed off ("agreed", 2026-11-27). Decisions: D79, D80.
**What this is:** StraViTech's recurring visual for its method. **The building** shows how the four areas make a business grow; its **four parts** become small emblems that mark each area wherever it is named. Drawing style follows `visual-direction.md` §7 (flat front elevation, D77); colours follow `brand-identity.md` §2.

---

## 1. The idea

A business grows the way a building rises: it is designed first, then built. Each of StraViTech's four areas is one part of that building:

| Area | Part of the building | Outcome word (D59) | What the part says |
|---|---|---|---|
| **Vision** | The blueprint | Direction | The bigger building is drawn before anything is built |
| **Structure** | The frame | Accountability | Columns and beams: who holds what |
| **Operations** | The floors, lit and working | Execution | Work flows through every floor |
| **Presence** | The sign | Visibility | The building is seen and people arrive |

All four together are the finished, larger building: a business that can say yes to more of its demand (D34).

## 2. Where the building appears (full illustration)

| Place | Form |
|---|---|
| **Home hero** (D59) | The full animated story: established building → blueprint → frame → floors → sign → all four together |
| **How we work hero** (D64) | The finished building, still, with its four parts labelled |
| **How we work area blocks** | A still of that area's moment from the story (blueprint, frame, floors, sign) |
| **OG and social images** | May use the finished building on Navy 950 (Phase 6) |

The Home hero artwork is the master. Every still and every emblem is taken from the same drawing, so they always match.

## 3. The four area emblems

### 3.1 How each is drawn
Each emblem is a simplified piece of the building, drawn straight-on, with **exactly one cyan element: the part that changes**.

| Emblem | Drawing | The cyan element |
|---|---|---|
| **Vision** | A drawing sheet with the outline of a taller building on it | The dashed building outline and its dimension line |
| **Structure** | A steel frame: three columns, four beams | One diagonal brace |
| **Operations** | A building face with three floors of windows | Two lit windows |
| **Presence** | A low building with a signboard above it | The signboard |

### 3.2 Sizes and colours
| Size | Used at | Line weight | On light | On Navy 950 |
|---|---|---|---|---|
| **Small** (24 px grid) | Menus, tags, inline labels | 1.75 px, matching the icon set (`visual-direction.md` §7.3) | Navy 800 lines, Cyan 500 element | White lines, Cyan 500 element |
| **Large** (64 px grid) | Area cards, section headers, tabs | 2 px, with Soft Tint fills where needed | Same | Same |

### 3.3 Where they appear
| Place | Size | Source |
|---|---|---|
| Services menu: the four group headings | Small | `ia-spec.md` (D58) |
| Services page: the four group headings | Large | `how-we-work.md` Part B |
| Home §4, the four areas: one per area block | Large | `home.md` §4 |
| How we work: sticky tabs (small) and the area block headers (large) | Both | `how-we-work.md` §3–6 |
| Service pages §7 "Part of {area}" | Large | `service.md` |
| Case study cards and articles: tags for the areas the work touched | Small | `other-pages.md`, D41 |

They do **not** appear in the footer, in body text, or as decoration on their own.

### 3.4 Rules
1. **Always beside the area's name.** An emblem never stands alone; it supports the label, it does not replace it. Because the label is next to it, the emblem is decorative for screen readers (`aria-hidden="true"`).
2. **Fixed order everywhere:** Vision · Structure · Operations · Presence (D58). Never numbered (D7).
3. **No scores or levels.** Emblems show which area something belongs to, never how strong an area is.
4. **One cyan element each,** so cyan keeps meaning "the change" (D72).
5. **Inline SVG** from one shared sprite; no image files (principle 39).
6. Motion (for example, the cyan element drawing in when a How we work tab becomes active) is defined in the animation inventory (4.3) and motion library (4.4).

## 4. Production
- Sketches of the four emblems are on the specimen page (artifact https://claude.ai/artifact/DPVdjSpo1EQvZhNK9P2LYX) to fix the idea; final drawings are made in Phase 6 from the Home hero artwork, so emblems, stills and the hero share exact proportions.
- Each emblem is checked at 24 px on a 375 px screen before it is accepted: it must read as its part of the building at that size.
