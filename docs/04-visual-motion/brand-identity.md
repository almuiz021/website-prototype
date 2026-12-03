# Brand Identity: Logo, Colour and Type

**Status:** ☑ decided (2026-11-27). Decisions: D73 (logo), D74 (colour), D75 (type), D76 (name and lockup). Part of topic 4.1; the full token set (type scale, spacing, radius, illustration style) follows in `visual-direction.md`.
**Specimen:** `specimen-4-1.html` (artifact https://claude.ai/artifact/DPVdjSpo1EQvZhNK9P2LYX).
**This file is the single source** for the logo, the colours and the typefaces. Nothing outside it defines them.

---

## 1. Logo

The StraViTech logo mark: a circle split into a cyan-to-blue circuit half and a navy gear half, with a target and a rising arrow over growth bars at the centre.

| File (`assets/brand/`) | Use |
|---|---|
| `stravitech-logo-source.pdf` | The source artwork. Layer 34 is the finished logo; the other layers are construction layers and are never used |
| `stravitech-logo-mark.svg` | Master for the web (vector paths; the gradients are embedded at the source resolution) |
| `stravitech-logo-mark-4096.png` | Large uses, OG images, print |
| `stravitech-logo-mark-1024.png`, `-512.png` | Standard web and social sizes |

### 1.1 The mark

**Rules**
- The mark is used **exactly as supplied**. It is not redrawn, recoloured, cropped, outlined or given effects.
- The mark is made for **light surfaces** (white, Soft Tint). It is not placed on Navy 950 (its gear has almost no contrast there, 1.3:1); on dark surfaces the brand appears as the name alone (§1.2).
- Clear space around the mark is at least one quarter of its width. Minimum size is 32 px on screen; the favicon uses its own small-size version (made in Phase 6 from the 512 px file).
- Favicon, Organization `logo` in schema and the OG fallback image all use this mark (`seo-spec.md`).

### 1.2 The name (D76)
The name is always written **StraViTech**, with **"Vi" in Cyan 500**: Vi is the Vision in Strategy, Vision and Technology, and cyan is the colour of vision and change across the site.

| Surface | "Stra" + "Tech" | "Vi" | Typeface |
|---|---|---|---|
| Light (white, Soft Tint) | Navy 800 `#1B2B56` | Cyan 500 `#12A5C9` | Sora 600 |
| Dark (Navy 950) | White `#FFFFFF` | Cyan 500 `#12A5C9` (6.2:1) | Sora 600 |

- **Header lockup:** the mark, then the name, vertically centred; the name's cap height is about 45% of the mark's height; gap between them about one third of the mark's width. The whole lockup links to Home.
- **Footer and other dark surfaces:** the name alone, white with a cyan "Vi"; no mark.
- "Vi" has the same weight, size and baseline as the other letters; only its colour differs. Tracking about −0.01em; no other letter is coloured or styled.
- The two-colour styling is used for the **logo name only** (header, footer, favicon-adjacent brand uses, social avatars and documents). In running text the name is plain text in the surrounding colour.
- Logos are exempt from WCAG text-contrast rules; Cyan 500 on white (2.9:1) is therefore allowed in the name, and nowhere else as text on light.
- The name is set as live text in Sora (or outlined from Sora for files that cannot load fonts). A designed vector wordmark may replace it later in one place.

## 2. Colour palette

**Principle:** the canvas is white and spacious, navy is the anchor, and **cyan means change** (D59, D62, D72). Cyan is the only strong colour in a story, so it is used sparingly everywhere else. Light reading sections sit on white or Soft Tint; Navy 950 is used only for story panels, the CTA band and the footer (D71).

### 2.1 Core colours
| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--white` | `#FFFFFF` | Page background | — |
| `--tint` | `#EAF3F7` | Quiet sections, callouts | — |
| `--navy-950` | `#0A1633` | Dark story panels, CTA band, footer | white 17.9:1 |
| `--navy-800` | `#1B2B56` | Headings, primary button, key text (the logo's gear navy) | on white 13.8:1 · white on it 13.8:1 |
| `--ink` | `#1A2733` | Body text on light | on white 15.2:1 |
| `--grey-600` | `#5A6672` | Captions, secondary notes, fine print | on white 5.9:1 · on tint 5.2:1 |
| `--line` | `#D9E2EA` | Hairlines, card borders, dividers | — |

### 2.2 Accents
| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--teal-700` | `#007494` | **Interactive only:** links, focus rings, small labels on light | on white 5.4:1 · on tint 4.8:1 |
| `--cyan-500` | `#12A5C9` | **The change:** StraViTech's contribution in every story, the brand's energy moments. Text only on Navy 950 | on Navy 950 6.2:1 · on white 2.9:1 (graphics and large fills only) |
| `--cyan-300` | `#4FC3E0` | Highlights and glow on dark panels | on Navy 950 8.7:1 |
| `--cyan-600` | `#0E93B4` | **Cyan for large display words on light** (headings ≥ 24 px only), e.g. the key words of the Home headline (D94). Same hue as Cyan 500, deep enough to pass | on white 3.6:1 · on tint 3.2:1 (large text only) |

### 2.3 On dark panels
| Token | Hex | Role | Contrast on Navy 950 |
|---|---|---|---|
| `--on-dark` | `#E6EDF5` | Body text on Navy 950 | 15.1:1 |
| `--on-dark-muted` | `#A9B6C6` | Captions on Navy 950 | 8.7:1 |
| Headings on dark | `#FFFFFF` | — | 17.9:1 |

### 2.4 Story greys (D72)
| Token | Hex | Role |
|---|---|---|
| `--story-grey-700` | `#33435F` | "Situation" fills on dark panels |
| `--story-grey-500` | `#5E6E88` | "Situation" lines and details on dark panels (3.5:1) |

A story moves from these greys (the situation, calm) → cyan (the change) → full colour: white, Soft Tint and Navy 800 with cyan (the result).

### 2.5 Feedback
| Token | Hex | Role |
|---|---|---|
| `--error` | `#B42318` | Form validation messages only (6.6:1 on white). Never used in stories or illustrations |
| Success | `--teal-700` | Form success state |

### 2.6 Usage rules
1. **Cyan 500 is never text on light** (2.9:1); the logo name (§1.2) is the only exception. On light surfaces it appears only as fills, illustration and large graphic shapes, paired with a navy outline where it carries meaning. **Cyan 600** may colour a few key words in large headings (≥ 24 px) on light, never body text, links or more than two words per heading (D94).
2. **Teal is for interaction, cyan is for change.** They are never swapped, so readers learn both signals.
3. **Accents never dominate.** No cyan or teal section backgrounds; no gradients except inside the logo.
4. **Every text pairing meets WCAG AA** (4.5:1 body, 3:1 large text and meaningful graphics), as listed above.
5. **Meaning never relies on colour alone** (the story beats also differ in brightness, motion and captions).
6. Neutrals stay cool (blue-biased), never warm or pure mid-grey.

## 3. Typography

| Role | Typeface | Weights | Use |
|---|---|---|---|
| **Headings** | **Sora** | 600 (500 only for small headings if 600 feels heavy) | H1–H3 and key statements. Slight negative tracking (about −0.02em) |
| **Everything else** | **Inter** | 400, 500, 600 | Body, captions, labels, buttons, navigation, forms, figures (tabular numbers where digits align) |

**Rules**
1. **Only Sora and Inter.** No third typeface anywhere: web, social or print.
2. Sora is used with restraint: headings only, never for body copy, buttons or long text.
3. Fonts are **self-hosted** (woff2, Latin subset, variable where available) with metric-matched fallbacks, so the text never shifts when the fonts load (principle 39). Fallback stack: `Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`.
4. Both are open-licence (SIL OFL) Google Fonts, free to self-host and to use in print.
5. The type scale (sizes, line heights, tracking per breakpoint) is defined in `visual-direction.md`.
