# 4.1 Visual Direction and Design Tokens

**Status:** ☑ signed off ("agreed", 2026-11-27). Decisions: D71, D72, D77, D78. Builds on `brand-identity.md` (D73–D76: logo, name, colour, type).
**What this is:** the visual system every page is built from: how the site should feel, the type scale, layout grid, spacing, radius, surfaces, and the illustration and icon style. Motion timing and easing are in `motion-library.md` (4.4); individual components are in `components.md` (4.5).
**Tokens** are written as CSS custom properties so they carry straight into the final stack (Phase 7).

---

## 1. The feel in one line

**Engineered calm.** The site should feel like a well-drawn plan: spacious, exact and quiet, with one colour that moves. Readers should sense that a business run by StraViTech would look like this page: ordered, clear, nothing wasted.

| Trait | Shows up as | Never |
|---|---|---|
| **Exact** | A visible grid, aligned edges, consistent line weights, technical-drawing details in the illustrations | Loose collage layouts, tilted elements, hand-drawn styles |
| **Calm** | Generous white space, few colours, one idea per section, motion that settles | Busy backgrounds, gradients, glow effects, auto-moving content |
| **Established** | Large confident headings, restrained ornament, real client names | Startup tropes: 3D blobs, mesh gradients, emoji, neon, glassmorphism |
| **Constructive** | Cyan appears where something is designed or built; drawings show structure | Decoration that explains nothing (principle 24) |

## 2. Typography scale

Sora 600 for headings, Inter for everything else (D75). Sizes are fluid between a 375 px phone and a 1280 px desktop.

| Token | Use | Face | Phone → desktop | Line height | Tracking |
|---|---|---|---|---|---|
| `--text-h1` | Page title (one per page) | Sora 600 | 32 → 52 px · `clamp(2rem, 1.4rem + 2.6vw, 3.25rem)` | 1.1 | −0.02em |
| `--text-h2` | Section heading | Sora 600 | 26 → 38 px · `clamp(1.625rem, 1.25rem + 1.6vw, 2.375rem)` | 1.2 | −0.02em |
| `--text-h3` | Card and block heading | Sora 600 | 20 → 24 px · `clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)` | 1.3 | −0.01em |
| `--text-h4` | Small heading, FAQ question | Inter 600 | 17 → 18 px | 1.4 | 0 |
| `--text-lede` | Hero subline, section intro | Inter 400 | 18 → 20 px · `clamp(1.125rem, 1.05rem + 0.4vw, 1.25rem)` | 1.55 | 0 |
| `--text-body` | Running text | Inter 400 | 16 → 17 px · `clamp(1rem, 0.95rem + 0.2vw, 1.0625rem)` | 1.65 | 0 |
| `--text-small` | Microcopy, card meta, footer | Inter 400 | 14 px | 1.5 | 0 |
| `--text-label` | Eyebrows, tags, story captions | Inter 600, uppercase | 12 → 13 px | 1.4 | +0.08em |
| `--text-button` | Buttons, navigation | Inter 600 | 15 → 16 px | 1 | 0 |

**Rules**
1. One H1 per page; headings never skip a level (SEO spec).
2. Running text stays at **60–70 characters per line** (`max-width: 68ch`).
3. Headings use `text-wrap: balance`; body uses `text-wrap: pretty`.
4. **Eyebrow labels are optional**, and used only when they carry information (area name, stage name, "Case study"). They are not placed above every heading.
5. Numbers in stats, stages and tables use tabular figures.
6. Bold within running text is rare; italic is not used for emphasis in headings.

## 3. Layout and grid

| Token | Value | Notes |
|---|---|---|
| `--container` | 1200 px content width | Centred; text-only sections narrower (`--container-text`: 760 px) |
| `--gutter-page` | 20 px phone · 32 px tablet · 48 px desktop | Side padding outside the container |
| Columns | 4 (phone) · 8 (tablet, ≥ 640 px) · 12 (desktop, ≥ 960 px) | Gap 16 · 24 · 24 px |
| Breakpoints | `640px` · `960px` · `1280px` | Mobile-first: base styles are the 375 px layout |

**Layout patterns** (used across all templates)
- **Split** (text 5 columns, visual 7, or reversed): the Home hero (text left, animation right, D59), service heroes, area blocks on How we work. On phones: text first, visual below.
- **Grid of cards** (3 across desktop, 2 tablet, 1 phone): services, signs, case study cards. Columns are chosen so a row is always full.
- **Text column** (760 px): case studies, Insights, legal pages.
- **Full-bleed band**: dark story panels, CTA band, footer (Navy 950) and Soft Tint sections; content inside stays on the container.

## 4. Spacing

A 4 px base. Every margin, padding and gap uses one of these steps.

| Token | px | Typical use |
|---|---|---|
| `--space-1` | 4 | Icon to label |
| `--space-2` | 8 | Tight groups (tag rows) |
| `--space-3` | 12 | Label to heading |
| `--space-4` | 16 | Paragraph gap, card inner gap on phones |
| `--space-5` | 24 | Card padding, heading to body |
| `--space-6` | 32 | Between blocks within a section |
| `--space-7` | 48 | Section heading to section content |
| `--space-8` | 64 | Large separations inside a section |
| `--space-section` | 64 → 120 · `clamp(4rem, 2.8rem + 5vw, 7.5rem)` | Top and bottom of every section |

Rules: sections are separated by space, not by lines; two Soft Tint sections never sit next to each other; a dark band never sits directly next to another dark band (D71).

## 5. Shape: radius, borders, elevation

| Token | Value | Use |
|---|---|---|
| `--radius-sm` | 6 px | Tags, chips, small inputs |
| `--radius-md` | 10 px | Buttons, form fields, menu items |
| `--radius-lg` | 16 px | Cards, story panels, images and mocks |
| `--radius-full` | 999 px | Carousel dots and toggles only (not buttons) |
| `--border` | 1 px solid `--line` | Card edges, dividers, table rules |
| `--shadow-float` | `0 8px 24px rgba(10, 22, 51, 0.10)` | Floating layers only: open menu, mobile sticky bar, popovers |

- **Flat by default.** Cards are defined by a hairline border or a Soft Tint fill, not by shadows.
- **One radius per element type,** never mixed within a component.
- **Focus:** 2 px Teal 700 outline with 2 px offset on every interactive element (keyboard), never removed.

## 6. Surfaces

| Surface | Background | Text | Accent | Used for |
|---|---|---|---|---|
| **Light** (default) | White | Ink; headings Navy 800 | Teal 700 (links) | Most sections |
| **Quiet** | Soft Tint | Ink; headings Navy 800 | Teal 700 | Alternating sections, callouts, FAQ, form panel |
| **Dark** | Navy 950 | On-dark; headings white | Cyan 500 / 300 | Story panels (hero visuals), CTA band, footer (D71) |

**Dark panel detail (D77):** a faint **blueprint grid** (1 px lines, white at about 5% opacity, 24 px squares) sits behind the story animations and the CTA band. It ties the dark surface to "designed, then built" and stays too faint to affect text contrast. It never appears on light surfaces.

## 7. Illustration, mocks and icons

### 7.1 Illustrations (the building story, area stills, consulting-page stories)
- **Flat, geometric, technical-drawing style:** straight edges, consistent stroke weight (1.5 px at the base 1× viewBox scale), flat fills from the palette only, no gradients, no textures, no drop shadows.
- **Colour follows D72:** situation in story greys → StraViTech's change in Cyan 500 (blueprint lines, dashed construction lines, small node dots) → result in white, Soft Tint and Navy 800 with cyan accents.
- **Projection (D77): flat front elevation**, like an architect's drawing: objects are drawn straight-on, with no perspective or depth. StraViTech's change appears as cyan construction lines, dimension marks and node dots, so the blueprint visibly becomes the building.
- **People** (Presence beat, D59): simple geometric figures (a circle and a rounded body), no faces, no gender or skin-tone detail, in Soft Tint or Navy 800. No photographs of people anywhere (D65).
- **Built as inline SVG** in one shared viewBox grid per scene, so the same parts animate in 4.4 (principle 25).
- Every illustration has a full-sentence `aria-label`; decorative parts are `aria-hidden` (principle 29).

### 7.2 System mocks (service heroes, D62)
- **Live HTML in a simple panel**, not screenshots and not device frames: a Soft Tint or white card at `--radius-lg` on the dark story panel, using Inter and the palette, so it reads as part of the page (Local Plus pattern).
- Content is illustrative and labelled as such for screen readers ("Illustrative example"), with `data-nosnippet` so mock text stays out of search snippets.
- Data in mocks is neutral and plausible: no real client data, no place names (D49), no currency symbol that anchors a country (D5); amounts shown as plain figures where needed.

### 7.3 Icons
- **One line-icon set:** Lucide (ISC licence), 24 px grid, **1.75 px stroke**, round caps, inlined as SVG (principle 39).
- Colour: Navy 800 on light, white on dark; Teal 700 only when the icon itself is a link.
- Icons support labels; they never stand alone without text (except universally understood ones: menu, close, arrows, WhatsApp).
- WhatsApp uses its official glyph in a single colour (Navy 800 or white), not WhatsApp green, so it stays secondary to the primary button (principle 43).

### 7.4 Client names and imagery
- **Client logos** in the proof strip are shown in one colour (Grey 600) at a uniform optical height, so no single client dominates; full colour only inside that client's case study.
- **No stock photography** anywhere. Case studies may use real screens of the client's system with sensitive data hidden (proof inventory, permission granted).
- **OG images:** a template on Navy 950 with the page title in white Sora and the name (white with cyan "Vi"); produced per page in Phase 6.
