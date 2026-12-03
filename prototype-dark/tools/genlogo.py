"""Generate a clean, layered SVG of the StraViTech mark (traced from the 1024 px PNG; centre 602,512).
Every part is its own group so it can be animated: pixels, ring, circuits, gear, target, bars, arrow."""
import math, sys
CX, CY = 602, 512
def P(r, deg):
    a = math.radians(deg); return (CX + r * math.cos(a), CY + r * math.sin(a))
def f(p): return f"{p[0]:.1f} {p[1]:.1f}"

def annulus_sector(r1, r2, a1, a2):
    """sector of a ring from angle a1 to a2 (degrees, clockwise in screen space, a2>a1)"""
    large = 1 if (a2 - a1) > 180 else 0
    p1, p2, p3, p4 = P(r2, a1), P(r2, a2), P(r1, a2), P(r1, a1)
    return f"M{f(p1)} A{r2} {r2} 0 {large} 1 {f(p2)} L{f(p3)} A{r1} {r1} 0 {large} 0 {f(p4)}Z"


def smooth(pts, move=True):
    """Catmull-Rom through pts -> cubic bezier path string"""
    d = (f"M{pts[0][0]} {pts[0][1]}" if move else f"L{pts[0][0]} {pts[0][1]}")
    for i in range(len(pts) - 1):
        p0 = pts[i - 1] if i else pts[i]; p1 = pts[i]; p2 = pts[i + 1]; p3 = pts[i + 2] if i + 2 < len(pts) else p2
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += f" C{c1[0]:.1f} {c1[1]:.1f} {c2[0]:.1f} {c2[1]:.1f} {p2[0]} {p2[1]}"
    return d

GAP = 'var(--logo-gap, #050607)'
SPLIT_TOP = -76.5

# ---------- cyan ring (left half) ----------
ring = annulus_sector(222, 404, 100, 360 + SPLIT_TOP)

# ---------- gear: full 14-tooth gear, clipped to the right half ----------
def gear_path(r_in, r_body, r_tip, n=14, base_hw=8.8, tip_hw=6.0):
    pts = []
    step = 360 / n
    d = ''
    for i in range(n):
        c = i * step
        a0 = c - step / 2
        # body arc to tooth start, then tooth
        pts += [P(r_body, c - base_hw), P(r_tip, c - tip_hw), P(r_tip, c + tip_hw), P(r_body, c + base_hw)]
    d = 'M' + f(pts[0])
    for i in range(0, len(pts), 4):
        b0, t0, t1, b1 = pts[i:i + 4]
        if i: d += f" A{r_body} {r_body} 0 0 1 {f(b0)}"
        d += f" L{f(t0)} L{f(t1)} L{f(b1)}"
    d += f" A{r_body} {r_body} 0 0 1 {f(pts[0])}Z"
    # inner hole
    d += f" M{CX + r_in} {CY} A{r_in} {r_in} 0 1 0 {CX - r_in} {CY} A{r_in} {r_in} 0 1 0 {CX + r_in} {CY}Z"
    return d
gear = gear_path(226, 342, 404)
gear_rim = gear_path(300, 336, 398, base_hw=7.6, tip_hw=4.9)  # inner bevel line
# clip: right of the top split radial, right of x=683 at the bottom
clip_gear = f"M{f(P(560, SPLIT_TOP))} L{CX} {CY} L683 {CY + 40} L683 980 L1100 980 L1100 -60 Z"
clip_gear = f"M{f(P(0, SPLIT_TOP))} L{f(P(600, SPLIT_TOP))} L1100 -80 L1100 1000 L683 1000 L683 {CY}Z"

# ---------- target ----------
target_rings = [(146, 182), (72, 108)]
def ring_path(r1, r2):
    return (f"M{CX + r2} {CY} A{r2} {r2} 0 1 0 {CX - r2} {CY} A{r2} {r2} 0 1 0 {CX + r2} {CY}Z "
            f"M{CX + r1} {CY} A{r1} {r1} 0 1 1 {CX - r1} {CY} A{r1} {r1} 0 1 1 {CX + r1} {CY}Z")

# ---------- bars: clipped by the outer circle ----------
bars = [(345, 392, 812), (408, 460, 768), (476, 528, 718), (545, 597, 684), (612, 665, 657)]

# ---------- arrow ----------
arrow_shaft = "M298 823 C 380 812, 452 770, 512 708 L 548 668 L 572 694 L 532 738 C 470 800, 392 832, 298 823Z"
arrow_head = "M606 500 L 520 600 L 618 628Z"
arrow_old = "M298 823 C 380 812, 452 770, 512 708 L 548 668 L520 600 L606 500 L618 628 L 572 694 L 532 738 C 470 800, 392 832, 298 823Z"

LOWER = [(617, 622), (593, 630), (580, 645), (568, 660), (554, 675), (540, 690), (525, 705), (510, 720), (492, 735), (474, 750), (453, 765), (430, 780), (402, 795), (367, 810), (338, 818), (298, 822)]
UPPER = [(298, 822), (337, 810), (369, 795), (394, 780), (414, 765), (432, 750), (449, 735), (463, 720), (476, 705), (489, 690), (500, 675), (511, 660), (520, 645), (530, 630), (538, 615)]
arrow_all = "M603 503 L608 545 L611 575 L614 600 " + smooth(LOWER, move=False) + " " + smooth(UPPER, move=False)[1:].split(' ',2)[2].join(['','']) if False else None
_l = smooth(LOWER); _u = smooth(UPPER)
arrow_all = "M603 503 L608 545 L611 575 L614 600 L" + _l[1:] + " L" + _u[1:] + " L522 604 L538 585 L553 570 L568 555 L582 540 Z"
ring_clip = "M0 0 L1024 0 L1024 512 L602 512 L538 615 L" + smooth(list(reversed(UPPER)))[1:] + " L0 840 Z"
# ---------- circuits ----------
traces = [
    (smooth([(591,180),(550,183),(500,195),(450,216),(400,247),(350,294),(317,340),(309,350)]), [(605, 180, 'o'), (304, 363, 'o')]),
    ("M655 236 L 612 232", []),
    (smooth([(584,232),(550,235),(525,241),(500,247),(487,254)]), [(598, 231, 'o'), (474, 262, 'o')]),
    (smooth([(462,269),(450,275),(425,293),(400,316),(375,345),(355,380),(343,402),(330,418),(312,426),(290,427),(262,427)]), [(245, 426, 'f')]),
    ("M384 484.5 L 332 484.5", [(318, 484, 'o')]),
    (smooth([(304,485),(285,486),(273,496),(270,520),(270,545),(272,562),(276,580),(280,600),(287,620),(294,640),(304,660),(310,672)]), [(319, 688, 'f')]),
    (smooth([(331,588),(334,600),(342,620),(351,640),(363,660),(376,680),(393,700)]), [(328, 572, 'f'), (404, 711, 'f')]),
]

pixels = [(178,282,22),(206,300,22),(128,328,38),(158,376,38),(68,402,22),(104,422,38),(16,426,22),(64,448,22),(160,474,20),(30,478,22),(72,500,38),(136,532,22),(28,550,22),(104,592,22),(156,596,38),(128,658,22),(170,678,22)]

out = []
w = out.append
w('<svg class="mark" viewBox="0 70 1024 880" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="StraViTech mark">')
w('<defs>')
w('<linearGradient id="lg-ring" x1="200" y1="0" x2="690" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#13a6c6"/><stop offset=".55" stop-color="#127aa8"/><stop offset="1" stop-color="#174c86"/></linearGradient>')
w('<linearGradient id="lg-bar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#14a7c4"/><stop offset="1" stop-color="#17508a"/></linearGradient>')
w('<linearGradient id="lg-px" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#14a7c4"/><stop offset="1" stop-color="#175a90"/></linearGradient>')
w('<linearGradient id="lg-arrow" x1="300" y1="820" x2="610" y2="500" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#14a3c4"/><stop offset="1" stop-color="#174c86"/></linearGradient>')
w('<radialGradient id="rg-gear" cx="602" cy="512" r="404" gradientUnits="userSpaceOnUse"><stop offset=".55" stop-color="#050d24"/><stop offset=".72" stop-color="#0b1c46"/><stop offset=".86" stop-color="#1d3266"/><stop offset="1" stop-color="#22396f"/></radialGradient>')
w('<radialGradient id="rg-eye" cx="602" cy="512" r="44" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffffff"/><stop offset=".22" stop-color="#5fd6ee"/><stop offset=".6" stop-color="#1590bb"/><stop offset="1" stop-color="#14467e"/></radialGradient>')
w(f'<clipPath id="cp-gear"><path d="{clip_gear}"/></clipPath>')
w(f'<clipPath id="cp-ring"><path d="{ring_clip}"/></clipPath>')
w(f'<clipPath id="cp-bars"><circle cx="{CX}" cy="{CY}" r="404"/></clipPath>')
w('</defs>')
# pixels
w('<g class="m-pixels">')
for x, y, s in pixels:
    w(f'<rect x="{x}" y="{y}" width="{s}" height="{s}" fill="url(#lg-px)"/>')
w('</g>')
# ring
w(f'<g class="m-ring" clip-path="url(#cp-ring)"><path d="{ring}" fill="url(#lg-ring)"/></g>')
# circuits
w('<g class="m-circuits" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round">')
for d, nodes in traces:
    w(f'<path class="m-trace" d="{d}"/>')
for d, nodes in traces:
    for x, y, k in nodes:
        if k == 'o': w(f'<circle class="m-node" cx="{x}" cy="{y}" r="13.5" stroke-width="7"/>')
        else: w(f'<circle class="m-node" cx="{x}" cy="{y}" r="18" fill="#fff" stroke="none"/>')
w('</g>')
# split gap (ring | gear)
w(f'<line class="m-split" x1="{f(P(212, SPLIT_TOP)).split()[0]}" y1="{f(P(212, SPLIT_TOP)).split()[1]}" x2="{f(P(420, SPLIT_TOP)).split()[0]}" y2="{f(P(420, SPLIT_TOP)).split()[1]}" stroke="{GAP}" stroke-width="15"/>')
# gear
w('<g class="m-gearwrap" clip-path="url(#cp-gear)"><g class="m-gear">')
w(f'<path d="{gear}" fill="url(#rg-gear)" fill-rule="evenodd" stroke="#0a1328" stroke-width="10" stroke-linejoin="round"/>')
w(f'<path d="{gear_rim}" fill="none" stroke="#4d6aa6" stroke-opacity=".7" stroke-width="2.4" stroke-linejoin="round"/>')
w('</g></g>')
# target
w('<g class="m-target">')
for i, (r1, r2) in enumerate(target_rings):
    w(f'<path class="m-tring m-tring--{i}" d="{ring_path(r1, r2)}" fill="#141a44" fill-rule="evenodd"/>')
w('<g class="m-ticks" stroke="#141a44" stroke-width="13">')
w(f'<line x1="{CX}" y1="{CY-208}" x2="{CX}" y2="{CY-128}"/>')
w(f'<line x1="{CX-208}" y1="{CY}" x2="{CX-128}" y2="{CY}"/>')
w(f'<line x1="{CX+128}" y1="{CY}" x2="{CX+208}" y2="{CY}"/>')
w('</g>')
w(f'<circle class="m-eye" cx="{CX}" cy="{CY}" r="44" fill="url(#rg-eye)"/>')
w('</g>')
# bars
w('<g class="m-bars" clip-path="url(#cp-bars)">')
for x1, x2, top in bars:
    w(f'<rect class="m-bar" x="{x1}" y="{top}" width="{x2-x1}" height="{940-top}" fill="url(#lg-bar)"/>')
w('</g>')
# arrow (with gap outline)
w(f'<g class="m-arrow"><path d="{arrow_all}" fill="none" stroke="{GAP}" stroke-width="28" stroke-linejoin="round"/><path class="m-arrow__fill" d="{arrow_all}" fill="url(#lg-arrow)"/></g>')
w('</svg>')
sys.stdout.write('\n'.join(out))
