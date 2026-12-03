#!/usr/bin/env python3
"""Builds the Home hero building story (inline SVG) and injects it into index.html
between <!-- hero-story:start --> and <!-- hero-story:end -->.

Storyboard: content/home.md §1 (Motion). Drawing rules: visual-direction.md §7.1,
shape-mark.md. Every animated element carries class "a k-<keyframes>" and
style "--d:<start s>;--dur:<length s>" in desktop seconds; css/home.css scales them
by --t (1 on desktop, 0.8 on phones = 12 s). The SVG as written IS the final frame.

Run:  python3 tools/build_hero_story.py
"""
import pathlib, random, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
INDEX = ROOT / "index.html"

# ---------- geometry (flat front elevation, viewBox 640 x 440) ----------
GROUND = 400
FLOOR_H = 40
COLS = [170, 245, 320, 395, 470]          # frame columns; 4 bays of 75
NEW_FLOORS = 8                             # new building: y 80..400
OLD_FLOORS = 4                             # existing building: bays 1–2, y 240..400
TOP = GROUND - FLOOR_H * NEW_FLOORS        # 80
OLD_TOP = GROUND - FLOOR_H * OLD_FLOORS    # 240
DOOR = (300, 368, 40, 32)

# palette (brand-identity.md §2)
NAVY950, NAVY800, TINT = "#0A1633", "#1B2B56", "#EAF3F7"
CYAN500, CYAN300, ONDARK, ONDARK_M = "#12A5C9", "#4FC3E0", "#E6EDF5", "#A9B6C6"
G700, G500 = "#33435F", "#5E6E88"
WIN_OFF = "#0F1D3D"

rnd = random.Random(7)

# ---------- the timeline (desktop seconds; phones run at 0.8x) ----------
# Each step: its card shows, its drawing plays, then it holds so the reader takes it in.
STEPS = [
    # (start, length, area label, outcome word, descriptor — fixed area descriptors, D19)
    (0.3, 2.7, None, "Your business today", None),
    (3.0, 5.6, "Vision", "Direction", "Where the business is going, and the targets that get it there"),
    (8.6, 5.8, "Structure", "Accountability", "Who owns what, who decides, how leadership reviews progress"),
    (14.4, 6.0, "Operations", "Execution", "How work, documents, approvals and money move"),
    (20.4, 5.6, "Presence", "Visibility", "How the market finds, judges and contacts the business"),
]
FINALE = 26.0
END = 28.5


def a(k, d, dur, extra=""):
    """Animation hook: class + timing custom properties (desktop seconds)."""
    return f'class="a {k}{(" " + extra) if extra else ""}" style="--d:{d:g};--dur:{dur:g}"'


def floor_top(i):
    return GROUND - FLOOR_H * (i + 1)


out = []
w = out.append
w(f'<svg class="story__stage" viewBox="40 24 560 400" aria-hidden="true" focusable="false">')
w('<defs>')
w(f'<clipPath id="hs-clip"><rect x="{COLS[0]}" y="{TOP}" width="300" height="{GROUND - TOP}"/></clipPath>')
w('<mask id="hs-outline-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="440">'
  f'<path {a("k-draw", 4.2, 2.2)} pathLength="1" d="M170 {GROUND}V{TOP}H470V{GROUND}" '
  'fill="none" stroke="#fff" stroke-width="8"/></mask>')
w('</defs>')

# ---------- ground ----------
w(f'<g {a("k-fade", 0, 1)}>'
  f'<line x1="24" y1="{GROUND}" x2="616" y2="{GROUND}" stroke="{ONDARK_M}" stroke-width="1.5" opacity=".55"/>'
  '</g>')

# ---------- Operations: floor slabs, door, windows (behind the frame) ----------
w('<g class="hs-floors">')
for i in range(NEW_FLOORS):
    w(f'<rect {a("k-fade", 15.0 + i * 0.2, 0.5)} x="170" y="{floor_top(i)}" width="300" height="{FLOOR_H}" fill="{NAVY800}"/>')
x, y, dw, dh = DOOR
w(f'<rect {a("k-fade", 15.0, 0.5)} x="{x}" y="{y}" width="{dw}" height="{dh}" fill="{NAVY950}" stroke="{TINT}" stroke-opacity=".5"/>')
w('</g>')


def windows(kind):
    """kind 'd' = desktop (two windows per bay), 'm' = phone (one wide window per bay)."""
    g = [f'<g class="hs-win hs-win--{kind}">']
    amb_off, amb_on = 0, 0
    for f in range(NEW_FLOORS):
        ty = floor_top(f) + 11
        for b in range(4):
            bx = COLS[b]
            slots = [(bx + 12, 22), (bx + 41, 22)] if kind == "d" else [(bx + 12, 51)]
            for s, (wx, ww) in enumerate(slots):
                # the entrance replaces the two windows either side of the centre column
                if f == 0 and ((kind == "d" and ((b == 1 and s == 1) or (b == 2 and s == 0))) or (kind == "m" and b in (1, 2))):
                    if kind == "m":
                        # phone: keep the outer half of the centre bays
                        wx, ww = (bx + 12, 22) if b == 1 else (bx + 41, 22)
                    else:
                        continue
                d_start = 15.0 + f * 0.2
                g.append(f'<rect {a("k-fade", d_start, 0.5)} x="{wx}" y="{ty}" width="{ww}" height="18" fill="{WIN_OFF}"/>')
                lit = rnd.random() < 0.7
                d_lit = round(16.6 + f * 0.15 + b * 0.04 + s * 0.02, 2)
                if lit:
                    colour = CYAN300 if rnd.random() < 0.18 else TINT
                    extra = ""
                    if amb_off < 3 and rnd.random() < 0.12:
                        extra = f"amb-off amb-off-{amb_off}"; amb_off += 1
                    g.append(f'<rect {a("k-fade", d_lit, 0.35, extra)} x="{wx}" y="{ty}" width="{ww}" height="18" fill="{colour}"/>')
                elif amb_on < 3 and f > 1 and rnd.random() < 0.5:
                    g.append(f'<rect class="hs-amb-on amb-on-{amb_on}" x="{wx}" y="{ty}" width="{ww}" height="18" fill="{TINT}"/>')
                    amb_on += 1
    g.append('</g>')
    return "".join(g)


w(windows("d"))
w(windows("m"))

# ---------- Structure: the frame ----------
w('<g class="hs-frame" stroke="#FFFFFF" stroke-width="2" stroke-linecap="square" opacity=".9">')
for i, cx in enumerate(COLS):
    w(f'<line {a("k-rise", 9.3 + i * 0.12, 1.6)} x1="{cx}" y1="{GROUND}" x2="{cx}" y2="{TOP}"/>')
for i in range(NEW_FLOORS):
    y = floor_top(i)
    w(f'<line {a("k-beam", 10.5 + i * 0.18, 0.4)} x1="170" y1="{y}" x2="470" y2="{y}"/>')
w('</g>')
# the one cyan brace (the Structure emblem's element)
w(f'<path {a("k-draw", 12.2, 0.5)} pathLength="1" d="M395 {floor_top(5)}L470 {floor_top(6)}" '
  f'fill="none" stroke="{CYAN500}" stroke-width="2.5" stroke-linecap="round"/>')

# ---------- the existing building (story greys): fades in, then hands over ----------
w(f'<g {a("k-fadeout", 15.0, 1.4)} opacity="0">')
w(f'<g {a("k-fade", 0, 1)}>')
w(f'<rect x="245" y="{OLD_TOP}" width="150" height="{GROUND - OLD_TOP}" fill="{G700}" stroke="{G500}" stroke-width="1.5"/>')
w(f'<line x1="241" y1="{OLD_TOP}" x2="399" y2="{OLD_TOP}" stroke="{G500}" stroke-width="3"/>')
old_lit = {(1, 0), (2, 3), (3, 1)}
for f in range(OLD_FLOORS):
    ty = floor_top(f) + 11
    for k, wx in enumerate([257, 286, 332, 361]):
        if f == 0 and k in (1, 2):
            continue
        fill = G500 if (f, k) in old_lit else "#25334E"
        w(f'<rect x="{wx}" y="{ty}" width="22" height="18" fill="{fill}"/>')
w(f'<rect {a("k-blink", 1.5, 1.0)} x="361" y="{floor_top(1) + 11}" width="22" height="18" fill="{G500}"/>')
w(f'<rect x="{DOOR[0]}" y="{DOOR[1]}" width="{DOOR[2]}" height="{DOOR[3]}" fill="#25334E" stroke="{G500}"/>')
w('</g></g>')

# ---------- Vision: the blueprint (stays as a faint trace: final opacity .3) ----------
w(f'<g {a("k-to30", 12.6, 0.8)} opacity=".3">')
w(f'<path d="M170 {GROUND}V{TOP}H470V{GROUND}" fill="none" stroke="{CYAN500}" stroke-width="1.5" '
  'stroke-dasharray="7 5" mask="url(#hs-outline-mask)"/>')
# dimension line with end ticks
w(f'<path {a("k-draw", 3.8, 0.4)} pathLength="1" d="M508 {GROUND}V{TOP}" fill="none" stroke="{CYAN500}" stroke-width="1.5"/>')
w(f'<g {a("k-fade", 6.4, 0.6)} stroke="{CYAN500}" stroke-width="1.5">')
for i in range(NEW_FLOORS + 1):
    y = GROUND - FLOOR_H * i
    half = 7 if i in (0, NEW_FLOORS) else 3.5
    w(f'<line x1="{508 - half}" y1="{y}" x2="{508 + half}" y2="{y}"/>')
w('</g>')
for (nx, ny), dd in zip([(170, GROUND), (170, TOP), (470, TOP), (470, GROUND)], [4.2, 4.95, 5.65, 6.4]):
    w(f'<circle {a("k-pop", dd, 0.3)} cx="{nx}" cy="{ny}" r="3.5" fill="{CYAN500}"/>')
w('</g>')

# ---------- Operations: lift and work moving through the floors ----------
w(f'<rect {a("k-fade", 15.0, 0.8)} x="477" y="{TOP}" width="14" height="{GROUND - TOP}" fill="none" stroke="{ONDARK_M}" stroke-opacity=".45"/>')
w(f'<g {a("k-fade", 15.0, 0.8)}><rect {a("k-lift", 17.4, 1.4, "hs-lift")} x="479" y="{GROUND - 16}" width="10" height="14" rx="1.5" fill="{CYAN300}"/></g>')
for n, (fl, dd) in enumerate([(2, 18.2), (4, 18.4), (6, 18.6)]):
    cy = floor_top(fl) + 35
    w(f'<circle {a("k-flow", dd, 1.0)} cx="182" cy="{cy}" r="3" fill="{CYAN500}" opacity="0"/>')

# ---------- Presence: the sign, the glass, people arriving ----------
w(f'<g {a("k-fade", 21.1, 0.4)}>')
w(f'<line x1="282" y1="{TOP}" x2="282" y2="66" stroke="{ONDARK_M}" stroke-width="2"/>'
  f'<line x1="358" y1="{TOP}" x2="358" y2="66" stroke="{ONDARK_M}" stroke-width="2"/>')
w(f'<rect x="250" y="40" width="140" height="26" rx="2" fill="{G700}" stroke="{G500}"/>')
w(f'<g {a("k-fade", 21.5, 0.5)}><rect x="250" y="40" width="140" height="26" rx="2" fill="{CYAN500}"/>'
  f'<rect x="266" y="49" width="66" height="8" rx="1" fill="{NAVY950}" opacity=".55"/>'
  f'<rect x="340" y="49" width="34" height="8" rx="1" fill="{NAVY950}" opacity=".55"/></g>')
w('</g>')
w(f'<g clip-path="url(#hs-clip)" class="hs-glass"><rect {a("k-glass", 22.1, 0.9)} x="170" y="{TOP}" width="46" '
  f'height="{GROUND - TOP}" fill="#FFFFFF" opacity="0"/></g>')


def person(x, cls_attr):
    return (f'<g {cls_attr}><circle cx="{x}" cy="{GROUND - 23}" r="5" fill="{TINT}"/>'
            f'<rect x="{x - 5}" y="{GROUND - 16}" width="10" height="16" rx="5" fill="{TINT}"/></g>')


w(person(286, f'{a("k-walk", 22.5, 1.8)[:-1]};--from:-250px"'))
w(person(352, f'{a("k-walk", 22.8, 1.9, "hs-extra")[:-1]};--from:280px"'))
w(person(370, f'{a("k-walk", 23.1, 1.8)[:-1]};--from:300px"'))
w(person(0, 'class="hs-walker"'))

# ---------- end marker for the controller ----------
w(f'<rect {a("k-end", 0, END)} x="0" y="0" width="1" height="1" fill="none"/>')
w('</svg>')

svg = "\n".join(out)

# ---------- the caption area: one step card at a time, then all four together ----------
foot = ['<div class="story__foot" data-nosnippet aria-hidden="true">', '<ol class="story__steps">']
for start, length, label, word, desc in STEPS:
    head = (f'<span class="story__step-area">{label}</span><span class="story__step-arrow">→</span>' if label else "")
    body = f'<span class="story__step-desc">{desc}</span>' if desc else ""
    foot.append(f'<li class="story__step a k-step" style="--d:{start:g};--dur:{length:g}">'
                f'<span class="story__step-head">{head}<span class="story__step-word">{word}</span></span>{body}</li>')
foot.append('</ol>')
# the ending: the four outcomes add up to growth (D92)
foot.append('<p class="story__sum">')
terms = [(label, word) for _, _, label, word, _ in STEPS if label]
for n, (label, word) in enumerate(terms):
    if n % 2 == 0:
        foot.append('<span class="story__half">')      # pairs stay together: wraps 2 + 2, never 3 + 1
    if n % 2 == 1:
        foot.append(f'<span class="story__op a k-fade" style="--d:{FINALE + n * 0.3 - 0.15:g};--dur:.3">+</span>')
    foot.append(f'<span class="story__term a k-fade" style="--d:{FINALE + n * 0.3:g};--dur:.4">'
                f'<span class="story__term-area">{label}</span><span class="story__term-word">{word}</span></span>')
    if n % 2 == 1:
        foot.append('</span>')
        if n < len(terms) - 1:
            foot.append(f'<span class="story__op a k-fade" style="--d:{FINALE + (n + 1) * 0.3 - 0.15:g};--dur:.3">+</span>')
foot.append(f'<span class="story__lead"><span class="story__op a k-fade" style="--d:{FINALE + 1.3:g};--dur:.3">→</span>'
            f'<span class="story__result a k-pop-text" style="--d:{FINALE + 1.5:g};--dur:.5">Growth</span></span>')
foot.append('</p></div>')
svg = svg + "\n" + "\n".join(foot)

html = INDEX.read_text()
new = re.sub(r"(<!-- hero-story:start -->).*?(<!-- hero-story:end -->)",
             lambda m: m.group(1) + "\n" + svg + "\n" + m.group(2), html, flags=re.S)
INDEX.write_text(new)
print(f"hero story: {len(svg.encode()) / 1024:.1f} KB injected, {END} s")
