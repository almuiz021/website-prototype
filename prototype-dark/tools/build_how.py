#!/usr/bin/env python3
"""Builds how-we-work/index.html from tools/hww-template.html (v2, D139).

Generated parts: the hero building (SVG), the four area blocks with their live scenes,
the five stages, the panel widgets, the client cards. The stage widgets, the project
windows, the CTA band and the footer are copied from the dark Home (index.html), so the
two pages stay identical where they share a component. Run from prototype-dark/:
    python3 tools/build_how.py
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
home = (ROOT / 'index.html').read_text(encoding='utf-8')
tpl = (ROOT / 'tools' / 'hww-template.html').read_text(encoding='utf-8')


def block(src, start_pat, tag='div'):
    """Return the element that starts at the first match of start_pat, balanced on `tag`."""
    i = src.index(start_pat)
    depth, j = 0, i
    rx = re.compile(r'<(/?)%s\b' % tag)
    for m in rx.finditer(src, i):
        depth += -1 if m.group(1) else 1
        if depth == 0:
            j = src.index('>', m.end()) + 1
            break
    return src[i:j]


def inner_ui(stage_name):
    """The live widget inside one Home stage card (data-loop=...)."""
    i = home.index('data-loop="%s"' % stage_name)
    ui = block(home[i:], '<div class="stage__ui"')
    ui = ui[ui.index('>') + 1: ui.rindex('</div>')].strip()
    return ui


# ---------------------------------------------------------------- building
def building():
    out = []
    a = out.append
    a('<svg class="bp__svg" viewBox="0 0 640 470" aria-hidden="true" focusable="false">')
    a('<defs><filter id="bp-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>'
      '<linearGradient id="bp-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#13213f"/><stop offset="1" stop-color="#0c162c"/></linearGradient></defs>')
    a('<line class="bp__ground" x1="40" y1="420" x2="600" y2="420"/>')
    # leader lines (drawn from each tag to its part)
    a('<g class="bp__leads">'
      '<path data-lead="v" pathLength="1" d="M150 104 H172 L186 112"/><circle data-lead-dot="v" cx="186" cy="112" r="3"/>'
      '<path data-lead="p" pathLength="1" d="M500 100 H470 L394 106"/><circle data-lead-dot="p" cx="394" cy="106" r="3"/>'
      '<path data-lead="s" pathLength="1" d="M500 250 H476 L440 240"/><circle data-lead-dot="s" cx="440" cy="240" r="3"/>'
      '<path data-lead="o" pathLength="1" d="M150 330 H180 L210 332"/><circle data-lead-dot="o" cx="210" cy="332" r="3"/>'
      '</g>')
    # Operations: the floors, windows, door, work moving through
    a('<g class="ly ly-o" data-ly="o">')
    for k in range(7):
        y = 140 + k * 40
        a(f'<rect class="fl" x="200" y="{y}" width="240" height="40" fill="url(#bp-floor)"/>')
    lit = {(0, 1), (0, 6), (1, 2), (1, 3), (1, 7), (2, 0), (2, 5), (3, 1), (3, 4), (3, 6), (4, 2), (4, 7), (5, 0), (5, 3), (5, 5), (6, 6)}
    for k in range(7):
        y = 140 + k * 40 + 12
        for b in range(4):
            for w in range(2):
                x = 200 + b * 60 + (9 if w == 0 else 33)
                idx = b * 2 + w
                if k == 6 and b in (1, 2):
                    continue  # door bay
                cls = 'wn wn--on' if (k, idx) in lit else 'wn'
                a(f'<rect class="{cls}" x="{x}" y="{y}" width="18" height="15" rx="1.5"/>')
    a('<rect class="door" x="296" y="384" width="48" height="36" rx="2"/>')
    a('<line class="door__l" x1="320" y1="386" x2="320" y2="420"/>')
    for k, y in enumerate((175, 255, 335)):
        a(f'<circle class="flow" data-flow="{k}" cx="206" cy="{y}" r="3.2"/>')
    a('</g>')
    # Structure: steel frame + the one cyan brace
    a('<g class="ly ly-s" data-ly="s">')
    for x in (200, 260, 320, 380, 440):
        a(f'<line class="col" x1="{x}" y1="420" x2="{x}" y2="140"/>')
    for k in range(8):
        y = 140 + k * 40
        a(f'<line class="beam" x1="200" y1="{y}" x2="440" y2="{y}"/>')
    a('<path class="brace" pathLength="1" d="M380 260 L440 220"/>')
    a('</g>')
    # Vision: the blueprint of the bigger building, dimension line, nodes
    a('<g class="ly ly-v" data-ly="v">')
    a('<path class="vo" pathLength="1" d="M186 420 V112 H454 V420"/>')
    a('<path class="vo-dash" d="M186 420 V112 H454 V420"/>')
    a('<line class="dim" x1="476" y1="420" x2="476" y2="112" pathLength="1"/>')
    for k in range(9):
        y = 420 - k * 38.5
        w = 8 if k in (0, 8) else 4
        a(f'<line class="tick" x1="{476 - w}" y1="{y:.1f}" x2="{476 + w}" y2="{y:.1f}"/>')
    for (x, y) in ((186, 420), (186, 112), (454, 112), (454, 420)):
        a(f'<circle class="node" cx="{x}" cy="{y}" r="3.6"/>')
    a('</g>')
    # Presence: the sign on the roof, its glow, people arriving
    a('<g class="ly ly-p" data-ly="p">')
    a('<line class="post" x1="284" y1="140" x2="284" y2="124"/><line class="post" x1="356" y1="140" x2="356" y2="124"/>')
    a('<rect class="sign__glow" x="246" y="92" width="148" height="32" rx="4" filter="url(#bp-glow)"/>')
    a('<rect class="sign" x="246" y="92" width="148" height="32" rx="4"/>')
    a('<rect class="sign__t" x="262" y="103" width="70" height="10" rx="2"/><rect class="sign__t" x="340" y="103" width="38" height="10" rx="2"/>')
    for k, (x, frm) in enumerate(((262, -120), (382, 140), (404, 170))):
        a(f'<g class="ppl" data-ppl="{k}" data-from="{frm}"><circle cx="{x}" cy="398" r="4.5"/><rect x="{x - 4.5}" y="404" width="9" height="15" rx="4.5"/></g>')
    a('</g>')
    a('</svg>')
    return '\n'.join(out)


# ---------------------------------------------------------------- areas
AREAS = [
    dict(id='vision', label='Vision', word='Direction',
         desc='Where the business is going, and the targets that get it there',
         h2='A growth strategy that turns into <em>weekly</em> targets.',
         pairs=[
             ('Annual targets are set, then rarely looked at until the year ends.', 'Progress is visible every week, not at year end.'),
             ('Each department works to its own priorities.', 'Every team works to the same targets, broken down to its week.'),
             ('New opportunities get chased with no clear yardstick.', 'Opportunities are judged against one clear direction.'),
             ('The growth plan lives mainly in the owner’s head.', 'The plan is written and shared, with the year’s target beside today’s numbers.'),
         ],
         design='Long- and short-term goals, cascaded from the year to each week, with the business strategy and the customers you want most.',
         build='Goal and scorecard tools that show every team its targets, from the year down to today.',
         services=[('Growth strategy consulting', 'growth-strategy-consulting')]),
    dict(id='structure', label='Structure', word='Accountability',
         desc='Who owns what, who decides, and how leadership reviews progress',
         h2='An organisational structure where every decision has an <em>owner</em>.',
         pairs=[
             ('Decisions wait for one person.', 'Every decision has an owner, so work moves when you step back.'),
             ('Two managers think they own the same task.', 'Authority is written down and understood.'),
             ('Approvals happen in conversations no one can trace.', 'Every approval leaves a record.'),
             ('Adding people added more coordination than output.', 'Leadership meets on a fixed rhythm and reviews the same numbers.'),
         ],
         design='The leadership structure, clear roles, who decides what, and a fixed rhythm for leadership reviews.',
         build='Approval workflows, task delegation and leave management that follow those rules.',
         services=[('Organisational structure consulting', 'organisational-structure-consulting'), ('Approval workflow system', 'approval-workflow-system')]),
    dict(id='operations', label='Operations', word='Execution',
         desc='How work, documents, approvals and money move through the business',
         h2='Operations systems that show every order, approval and <em>payment</em>.',
         pairs=[
             ('As orders rise, so do delays and rework.', 'Every commitment has a date, an owner and an alert before it slips.'),
             ('How a job goes depends on who handles it.', 'Every job follows one defined process, whoever runs it.'),
             ('The numbers are compiled by hand and arrive at month end.', 'Cash, receivables and margins are visible every day, down to one order.'),
             ('Data sits in tools that do not talk to each other.', 'One connected system, and one current version of every document.'),
         ],
         design='Standard operating procedures, quality checklists, handovers and the figures that matter.',
         build='Operations, document and financial systems, CRM, ERP, billing and automation, connected to each other.',
         services=[('Business process improvement', 'business-process-improvement'), ('Custom software development', 'custom-software-development'),
                   ('Mobile app development', 'mobile-app-development'), ('Custom CRM development', 'custom-crm-development'),
                   ('Custom ERP development', 'custom-erp-development'), ('Billing and invoicing software', 'billing-invoicing-software'),
                   ('Financial system and dashboards', 'financial-system'), ('Operations management system', 'operations-management-system'),
                   ('Business process automation', 'business-process-automation')]),
    dict(id='presence', label='Presence', word='Visibility',
         desc='How the market finds, judges and contacts the business',
         h2='A market presence that matches the business you have <em>built</em>.',
         pairs=[
             ('The website describes the business as it was years ago.', 'The website shows the company at its real size and capability.'),
             ('Buyers searching for what you do find others first.', 'You are easier to find in search engines and AI assistants. The platforms decide rankings.'),
             ('Profiles and listings say different things.', 'Profiles and listings are consistent and current.'),
             ('Most enquiries still come through existing contacts.', 'Enquiries arrive through more channels than referrals.'),
         ],
         design='How the business is positioned, where buyers find it and how enquiries arrive.',
         build='Your website, search and AI-search visibility, Google Business Profile, social media and listings.',
         services=[('Digital marketing', 'digital-marketing'), ('Website design and development', 'website-design-development'),
                   ('SEO and AI search', 'seo'), ('Google Business Profile', 'google-business-profile')]),
]

STAGES = [
    ('Understand the business', True, 'book', 'One conversation', [
        ('What it is', 'A first conversation about where your business is going and what is holding growth back.'),
        ('What you do', 'Tell us about the business, its plans and what you want to change.'),
        ('What you receive', 'An honest view of where we can help, and what the next stage would involve.'),
        ('What happens next', 'If it is a fit for both sides, we schedule stage two.')]),
    ('Identify the gaps', False, 'gaps', 'Highest', [
        ('What it is', 'Time inside your business, seeing how work really moves across the four areas, including the software, data and processes you already use.'),
        ('What you do', 'Give us time with your key people and walk us through how the work flows.'),
        ('What you receive', 'Findings, area by area: what works well and where the gaps are.'),
        ('What happens next', 'We build the growth plan from these findings.')]),
    ('Build the growth plan', False, 'plan', 'High', [
        ('What it is', 'A plan made for your business: the key challenges, what to fix first, the systems needed and the goals progress will be measured against.'),
        ('What you do', 'Review the plan with us and decide the priorities.'),
        ('What you receive', 'Your growth plan.'),
        ('What happens next', 'We start building on the agreed priorities.')]),
    ('Put the plan into action', False, 'live', 'Lighter', [
        ('What it is', 'We put the ways of working in place and build the systems that keep them running.'),
        ('What you do', 'Your team takes part, tests and gives feedback. You decide at agreed milestones.'),
        ('What you receive', 'Working systems, documented ways of working and training for your team.'),
        ('What happens next', 'The systems go live, and measurement begins.')]),
    ('Measure and improve', False, 'measure', 'Periodic reviews', [
        ('What it is', 'Progress tracked against the goals in your plan, with adjustments where needed.'),
        ('What you do', 'Use the systems day to day and review progress with us.'),
        ('What you receive', 'Support after go-live and regular progress reviews.'),
        ('What happens next', 'Further work as your business needs it.')]),
]



# ---------------------------------------------------------------- geometry helpers
from math import cos, sin, radians, pi


def P(cx, cy, r, a):
    return (cx + r * cos(radians(a)), cy + r * sin(radians(a)))


def f(p):
    return f'{p[0]:.1f} {p[1]:.1f}'


def sector(cx, cy, R, r, a0, a1):
    large = 1 if (a1 - a0) > 180 else 0
    return (f'M{f(P(cx, cy, R, a0))} A{R} {R} 0 {large} 1 {f(P(cx, cy, R, a1))} '
            f'L{f(P(cx, cy, r, a1))} A{r} {r} 0 {large} 0 {f(P(cx, cy, r, a0))}Z')


def circle_path(cx, cy, r):
    return f'M{cx - r} {cy} a{r} {r} 0 1 0 {2 * r} 0 a{r} {r} 0 1 0 {-2 * r} 0Z'


def rrect(cx, cy, w, h, r):
    x, y = cx - w / 2, cy - h / 2
    return (f'M{x + r} {y} H{x + w - r} A{r} {r} 0 0 1 {x + w} {y + r} V{y + h - r} A{r} {r} 0 0 1 {x + w - r} {y + h} '
            f'H{x + r} A{r} {r} 0 0 1 {x} {y + h - r} V{y + r} A{r} {r} 0 0 1 {x + r} {y}Z')


def bez(p0, p1, p2, p3, t):
    u = 1 - t
    return (u ** 3 * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t ** 3 * p3[0],
            u ** 3 * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t ** 3 * p3[1])


EMB = ['vision', 'structure', 'operations', 'presence']
LAB = ['Vision', 'Structure', 'Operations', 'Presence']
OUT = ['Direction', 'Accountability', 'Execution', 'Visibility']


# ---------------------------------------------------------------- §2 the ring
def ring():
    cx, cy, R, r, g = 500, 300, 182, 108, 1.8
    o = ['<svg class="ring__svg" viewBox="0 30 1000 545" aria-hidden="true" focusable="false">',
         '<defs><linearGradient id="rg-lit" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fd9ef"/><stop offset=".45" stop-color="#12a5c9"/><stop offset="1" stop-color="#0a5d77"/></linearGradient>'
         '<radialGradient id="rg-core" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#0f3a4a"/><stop offset="1" stop-color="#05090d"/></radialGradient>'
         '<filter id="rg-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter></defs>']
    o.append(f'<circle class="r-orbit" cx="{cx}" cy="{cy}" r="262"/><circle class="r-orbit" cx="{cx}" cy="{cy}" r="292"/>')
    o.append('<g class="r-ticks" data-rticks>' + ''.join(
        f'<line x1="{f(P(cx, cy, 206, a)).split()[0]}" y1="{f(P(cx, cy, 206, a)).split()[1]}" x2="{f(P(cx, cy, 214 if a % 30 else 222, a)).split()[0]}" y2="{f(P(cx, cy, 214 if a % 30 else 222, a)).split()[1]}"/>'
        for a in range(0, 360, 5)) + '</g>')
    o.append(f'<circle class="r-halo" cx="{cx}" cy="{cy}" r="190" filter="url(#rg-glow)"/>')
    # blueprint slots (solid pen + dashed copy) and guides
    for i in range(4):
        a0, a1 = -90 + i * 90 + g, -90 + (i + 1) * 90 - g
        d = sector(cx, cy, R, r, a0, a1)
        o.append(f'<path class="rs" data-rs="{i}" pathLength="1" d="{d}"/><path class="rs-d" data-rsd="{i}" d="{d}"/>')
    for i in range(4):
        mid = -45 + i * 90
        sx, sy = P(cx, cy, 145, mid)
        dx, dy = cos(radians(mid)) * 118, sin(radians(mid)) * 118
        o.append(f'<line class="rg" data-rg="{i}" x1="{sx + dx:.1f}" y1="{sy + dy:.1f}" x2="{sx:.1f}" y2="{sy:.1f}"/>')
    # the pieces
    rots = [-16, 12, -9, 20]
    for i in range(4):
        a0, a1 = -90 + i * 90 + g, -90 + (i + 1) * 90 - g
        mid = (a0 + a1) / 2
        d = sector(cx, cy, R, r, a0, a1)
        dx, dy = cos(radians(mid)) * 118, sin(radians(mid)) * 118
        ex, ey = P(cx, cy, 145, mid)
        o.append(f'<g class="rp" data-rp="{i}" data-dx="{dx:.1f}" data-dy="{dy:.1f}" data-rot="{rots[i]}" data-ox="{ex:.1f}" data-oy="{ey:.1f}">'
                 f'<path class="rp__base" d="{d}"/><path class="rp__lit" d="{d}"/>'
                 f'<use class="rp__emb" href="#e-{EMB[i]}" x="{ex - 19:.1f}" y="{ey - 19:.1f}" width="38" height="38"/></g>')
    # labels outside
    for i in range(4):
        mid = -45 + i * 90
        lx, ly = P(cx, cy, 252, mid)
        anchor = 'start' if cos(radians(mid)) > 0 else 'end'
        o.append(f'<g class="rl" data-rl="{i}"><text x="{lx:.1f}" y="{ly - 4:.1f}" text-anchor="{anchor}" class="rl__a">{LAB[i]}</text>'
                 f'<text x="{lx:.1f}" y="{ly + 18:.1f}" text-anchor="{anchor}" class="rl__o">{OUT[i]}</text></g>')
    # the core
    o.append(f'<g class="rc" data-rc><circle class="rc__disc" cx="{cx}" cy="{cy}" r="88"/><circle class="rc__ring" cx="{cx}" cy="{cy}" r="88" pathLength="1"/>'
             f'<text class="rc__k" x="{cx}" y="{cy - 14}" text-anchor="middle">Together</text><text class="rc__t" x="{cx}" y="{cy + 22}" text-anchor="middle">Growth</text></g>')
    o.append(f'<circle class="r-flash" cx="{cx}" cy="{cy}" r="190"/>')
    o.append('</svg>')
    return '\n'.join(o)


# ---------------------------------------------------------------- §3–6 area text blocks
def area(a):
    rows = '\n'.join(
        f'        <li><span class="shift__a">{s}</span><i class="shift__arw" aria-hidden="true"></i><span class="sr"> Becomes: </span><span class="shift__b">{b}</span></li>'
        for s, b in a['pairs'])
    svc = ''.join(f'<li><a href="/services/{slug}/">{name}<svg aria-hidden="true"><use href="#i-arrow"/></svg></a></li>' for name, slug in a['services'])
    return f'''      <section class="area" id="{a['id']}" data-area="{a['id']}" aria-labelledby="{a['id']}-t">
        <p class="area__lab"><span class="area__emb"><svg class="emb" aria-hidden="true"><use href="#e-{a['id']}"/></svg></span><span><b>{a['label']} <i>&middot; {a['word']}</i></b><small>{a['desc']}</small></span></p>
        <h2 class="h2 area__h" id="{a['id']}-t" data-split>{a['h2']}</h2>
        <div class="shift" data-shift>
          <p class="shift__hd" aria-hidden="true"><span>What you may notice</span><span>When it is in place</span></p>
          <ul>
{rows}
          </ul>
        </div>
        <dl class="area__do">
          <div><dt>We design</dt><dd>{a['design']}</dd></div>
          <div><dt>We build</dt><dd>{a['build']}</dd></div>
        </dl>
        <div class="area__svc"><p class="area__svc-k">{a['label']} services</p><ul>{svc}</ul></div>
      </section>'''


# ---------------------------------------------------------------- the living form beside the areas
def ast():
    star_c, R = (350, 205), 92
    c = R * 0.17
    sx, sy = star_c
    star = (f'M{sx} {sy - R} Q{sx + c} {sy - c} {sx + R} {sy} Q{sx + c} {sy + c} {sx} {sy + R} '
            f'Q{sx - c} {sy + c} {sx - R} {sy} Q{sx - c} {sy - c} {sx} {sy - R}Z')
    hub = circle_path(280, 118, 44)
    a0, a1, R1, R2, cx, cy = -50, 240, 160, 128, 280, 300
    loop = (f'M{f(P(cx, cy, R1, a0))} A{R1} {R1} 0 1 1 {f(P(cx, cy, R1, a1))} L{f(P(cx, cy, R1 + 18, a1))} '
            f'L{f(P(cx, cy, (R1 + R2) / 2, a1 + 17))} L{f(P(cx, cy, R2 - 18, a1))} L{f(P(cx, cy, R2, a1))} '
            f'A{R2} {R2} 0 1 0 {f(P(cx, cy, R2, a0))}Z')
    sign = rrect(280, 300, 196, 106, 16)
    o = ['<svg class="ast__svg" viewBox="0 0 560 560" aria-hidden="true" focusable="false">',
         '<defs><linearGradient id="mo-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8ce2f6"/><stop offset=".5" stop-color="#12a5c9"/><stop offset="1" stop-color="#095a73"/></linearGradient>'
         '<filter id="mo-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>'
         '<pattern id="ast-dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="rgba(255,255,255,.08)"/></pattern>'
         f'<path id="mo-v" d="{star}"/><path id="mo-s" d="{hub}"/><path id="mo-o" d="{loop}"/><path id="mo-p" d="{sign}"/></defs>',
         '<rect width="560" height="560" fill="url(#ast-dots)" class="ast__dots-bg"/>',
         '<circle class="a-guide" cx="280" cy="300" r="214"/><circle class="a-guide" cx="280" cy="300" r="258"/>',
         f'<path class="mo__glow" data-mo-glow d="{star}" filter="url(#mo-glow)"/>', f'<path class="mo" data-mo d="{star}"/>']
    # Vision details: the road from today to the year's goal
    p0, p1, p2, p3 = (70, 470), (150, 445), (200, 410), (240, 370)
    q1, q2, q3 = (280, 330), (300, 300), (318, 276)
    road = f'M70 470 C150 445 200 410 240 370 C280 330 300 300 318 276'
    pts = [bez(p0, p1, p2, p3, 0.45), bez(p0, p1, p2, p3, 0.95), bez(p3, q1, q2, q3, 0.45), bez(p3, q1, q2, q3, 0.95)]
    v = [f'<g class="dt dt--v" data-dt="0">', '<line class="hz" x1="40" y1="470" x2="520" y2="470"/>',
         f'<path class="rd-g" d="{road}"/><path class="rd" id="ast-road" pathLength="1" d="{road}"/>']
    for k, (x, y) in enumerate(pts):
        v.append(f'<g class="ms" data-ms="{k}"><circle cx="{x:.1f}" cy="{y:.1f}" r="7"/><text x="{x - 14:.1f}" y="{y + 4:.1f}" text-anchor="end" class="svt">Q{k + 1}</text></g>')
    v.append('<text x="70" y="498" class="svt" text-anchor="middle">Today</text>')
    v.append(f'<text x="{sx}" y="{sy - R - 22}" class="svt svt--c" text-anchor="middle">This year&rsquo;s goal</text>')
    v.append('<g class="rays">' + ''.join(f'<line x1="{f(P(sx, sy, R + 12, a)).split()[0]}" y1="{f(P(sx, sy, R + 12, a)).split()[1]}" x2="{f(P(sx, sy, R + 30, a)).split()[0]}" y2="{f(P(sx, sy, R + 30, a)).split()[1]}"/>' for a in (-45, 45, 135, 225)) + '</g>')
    v.append('<circle class="trav" r="6" cx="70" cy="470"/></g>')
    o += v
    # Structure details: who decides what
    mids = [(130, 270), (280, 270), (430, 270)]
    bots = [(80, 410), (180, 410), (240, 410), (320, 410), (380, 410), (480, 410)]
    s = ['<g class="dt dt--s" data-dt="1">']
    s += [f'<line class="ln-s" x1="280" y1="162" x2="{x}" y2="{y - 24}"/>' for x, y in mids]
    s += [f'<line class="ln-s" x1="{mids[k // 2][0]}" y1="{mids[k // 2][1] + 24}" x2="{x}" y2="{y - 16}"/>' for k, (x, y) in enumerate(bots)]
    s += [f'<g class="nd" data-nd="m{k}"><circle class="nd__c" cx="{x}" cy="{y}" r="24"/><circle class="own" cx="{x}" cy="{y}" r="31"/></g>' for k, (x, y) in enumerate(mids)]
    s += [f'<g class="nd" data-nd="b{k}"><circle class="nd__c" cx="{x}" cy="{y}" r="16"/><circle class="own" cx="{x}" cy="{y}" r="22"/></g>' for k, (x, y) in enumerate(bots)]
    s.append('<path id="ast-route" class="route" d="M320 394 L284 294 L280 162"/>')
    s.append('<circle class="pulse" r="7" cx="320" cy="394"/>')
    s.append('<g class="hub-ok"><circle cx="336" cy="84" r="14"/><path d="M329 84 l5 5 l9 -10"/></g>')
    s.append('<text x="360" y="124" class="svt">Decision owner</text></g>')
    o += s
    # Operations details: one process, every order
    lp = f'M{f(P(280, 300, 144, a0))} A144 144 0 1 1 {f(P(280, 300, 144, a1))}'
    op = ['<g class="dt dt--o" data-dt="2">', f'<path id="ast-loop" class="loop-c" d="{lp}"/>']
    for k, (ang, lab) in enumerate(zip((-20, 60, 140, 215), ('Order', 'Production', 'Delivery', 'Invoice'))):
        x, y = P(280, 300, 144, ang)
        lx, ly = P(280, 300, 198, ang)
        anchor = 'start' if cos(radians(ang)) > 0.2 else ('end' if cos(radians(ang)) < -0.2 else 'middle')
        op.append(f'<g class="stn" data-stn="{k}"><circle cx="{x:.1f}" cy="{y:.1f}" r="9"/><text x="{lx:.1f}" y="{ly + 4:.1f}" text-anchor="{anchor}" class="svt">{lab}</text></g>')
    op += [f'<circle class="bead" data-bead="{k}" r="5.5" cx="0" cy="0"/>' for k in range(6)]
    op.append('<text x="280" y="294" class="svt svt--big" text-anchor="middle">One process</text><text x="280" y="318" class="svt" text-anchor="middle">for every order</text></g>')
    o += op
    # Presence details: found from every direction
    pr = ['<g class="dt dt--p" data-dt="3">']
    pr += [f'<circle class="pr-ring" data-ring="{k}" cx="280" cy="300" r="120"/>' for k in range(3)]
    for k, (ang, lab) in enumerate(zip((-135, -45, 45, 135), ('Search', 'AI assistants', 'Website', 'Referrals'))):
        x, y = P(280, 300, 232, ang)
        ix, iy = P(280, 300, 118, ang)
        anchor = 'start' if cos(radians(ang)) > 0 else 'end'
        tx = x + (16 if anchor == 'start' else -16)
        pr.append(f'<line class="pr-ray" x1="{x:.1f}" y1="{y:.1f}" x2="{ix:.1f}" y2="{iy:.1f}"/>')
        pr.append(f'<g class="pr-src"><circle cx="{x:.1f}" cy="{y:.1f}" r="9"/><text x="{tx:.1f}" y="{y + 4:.1f}" text-anchor="{anchor}" class="svt">{lab}</text></g>')
        pr.append(f'<circle class="pr-dot" data-dot="{k}" r="5" cx="{x:.1f}" cy="{y:.1f}" data-x1="{x:.1f}" data-y1="{y:.1f}" data-x2="{ix:.1f}" data-y2="{iy:.1f}"/>')
    pr.append('<rect class="sg-t" x="212" y="290" width="84" height="12" rx="3"/><rect class="sg-t" x="304" y="290" width="44" height="12" rx="3"/>')
    pr.append('<text x="280" y="388" class="svt svt--c" text-anchor="middle">New enquiry</text></g>')
    o += pr
    # sign text sits above the morph for Presence
    o.append('<g class="dt-top" data-dt-top><rect x="212" y="290" width="84" height="12" rx="3"/><rect x="304" y="290" width="44" height="12" rx="3"/></g>')
    o.append('</svg>')
    return '\n'.join(o)


# ---------------------------------------------------------------- §8 one line, redrawn per stage
def gapped(cx, cy, r, gaps, w):
    pts = sorted(gaps)
    segs = []
    for k, g0 in enumerate(pts):
        g1 = pts[(k + 1) % len(pts)] + (360 if k + 1 == len(pts) else 0)
        s, e = g0 + w / 2, g1 - w / 2
        large = 1 if e - s > 180 else 0
        segs.append(f'M{f(P(cx, cy, r, s))} A{r} {r} 0 {large} 1 {f(P(cx, cy, r, e))}')
    return ' '.join(segs)


ART = [
    ('A first conversation',
     'M80 130 a70 70 0 1 0 140 0 a70 70 0 1 0 -140 0 M180 130 a70 70 0 1 0 140 0 a70 70 0 1 0 -140 0',
     '<path class="ln__a" d="M200 81 A70 70 0 0 1 200 179 A70 70 0 0 1 200 81Z"/><circle class="ln__dot" cx="200" cy="130" r="5"/>'),
    ('Gaps found, area by area',
     gapped(200, 130, 92, [30, 150, 262], 24),
     ''.join(f'<g class="ln__g"><circle cx="{f(P(200, 130, 92, a)).split()[0]}" cy="{f(P(200, 130, 92, a)).split()[1]}" r="6"/><circle class="ln__rip" cx="{f(P(200, 130, 92, a)).split()[0]}" cy="{f(P(200, 130, 92, a)).split()[1]}" r="6"/></g>' for a in (30, 150, 262))),
    ('Priorities, in order',
     'M60 225 H130 V180 H200 V135 H270 V90 H340',
     ''.join(f'<g class="ln__n"><circle cx="{x}" cy="{y}" r="12"/><text x="{x}" y="{y + 4}" text-anchor="middle">{k + 1}</text></g>' for k, (x, y) in enumerate(((95, 205), (165, 160), (235, 115), (305, 70))))),
    ('Systems built and in use',
     'M134 225 h64 v-62 h-64 Z M202 225 h64 v-62 h-64 Z M168 159 h64 v-62 h-64 Z',
     '<line class="ln__ground" x1="60" y1="225" x2="340" y2="225"/>' + ''.join(f'<rect class="ln__f" x="{x + 4}" y="{y + 4}" width="56" height="54" rx="3"/>' for x, y in ((134, 163), (202, 163), (168, 97)))),
    ('Progress against the goals',
     'M50 215 C110 210 140 190 170 160 C190 140 225 128 228 152 C231 176 196 172 200 146 C205 110 260 88 350 62',
     '<line class="ln__goal" x1="50" y1="62" x2="362" y2="62"/><text class="ln__gl" x="362" y="50" text-anchor="end">Goal</text><circle class="ln__end" cx="350" cy="62" r="6"/>'),
]


def art_group(k):
    cap, d, acc = ART[k]
    return f'<g class="ln" data-ln="{k}"><path class="ln__p" pathLength="1" d="{d}"/>{acc}</g>'


def panel_art():
    return ('<svg class="sp__svg" viewBox="0 0 400 260" aria-hidden="true" focusable="false">'
            + ''.join(art_group(k) for k in range(5)) + '<circle class="pen" r="5" cx="-20" cy="-20"/></svg>')


def stages():
    out = []
    for i, (name, free, loop, time, fields) in enumerate(STAGES):
        dl = ''.join(f'<div><dt>{k}</dt><dd>{v}</dd></div>' for k, v in fields)
        tag = ' <span class="tag">Free</span>' if free else ''
        out.append(f'''      <li class="st" data-st="{i}" data-time="{time}" data-cap="{ART[i][0]}">
        <p class="st__n" aria-hidden="true">{i + 1:02d}</p>
        <div class="st__body">
          <h3><span class="sr">Stage {i + 1}: </span>{name}{tag}</h3>
          <dl class="st__f">{dl}</dl>
          <p class="st__time"><span>Your time</span><b>{time}</b></p>
          <div class="st__art" aria-hidden="true"><svg viewBox="0 0 400 260">{art_group(i)}</svg></div>
        </div>
      </li>''')
    return '\n'.join(out)


# ---------------------------------------------------------------- §10 client work
# Projects 4–6 are MOCK projects for the prototype layout (founder, 2026-12-01). Replace with real, client-approved work before launch.
MOCKS = {
    'tickets': '''<div class="mk mk--browser mk--back"><div class="mk__bar"><i></i><i></i><i></i><span>krisha.in</span></div><div class="mk__scr mk-site mk-site--sm"><b class="mk-site__h"></b><b class="mk-site__h mk-site__h--2"></b><i class="mk-site__btn"></i><span class="mk-site__img"></span></div></div>
<div class="mk mk--phone"><div class="mk__notch"></div><div class="mk__scr"><p class="mk-ph__h"><b>Service tickets</b><span class="mk-live"></span></p>
<ul class="mk-tix"><li class="mk-new"><b>#1043</b><span>Spindle check</span><s class="c">New</s></li><li><b>#1042</b><span>Alignment</span><s class="a">Assigned</s></li><li><b>#1041</b><span>Annual service</span><s class="o">On site</s></li><li><b>#1040</b><span>Controller fault</span><s>Closed</s></li><li><b>#1039</b><span>Calibration</span><s>Closed</s></li></ul></div></div>''',
    'ledger': '''<div class="mk mk--browser"><div class="mk__bar"><i></i><i></i><i></i><span>ledger.saraoptics.in</span></div><div class="mk__scr"><div class="mk-l__top"><span><small>Receivables</small><b>18,40,200</b></span><span><small>Collected today</small><b>2,16,500</b></span><div class="mk-spark"><i style="--h:.4"></i><i style="--h:.55"></i><i style="--h:.48"></i><i style="--h:.7"></i><i style="--h:.62"></i><i style="--h:.85"></i><i style="--h:.78"></i></div></div>
<ul class="mk-rows"><li><b>INV-3381</b><span>Retail order</span><em>42,800</em><s class="a">Paid</s></li><li><b>INV-3380</b><span>Branch transfer</span><em>1,12,000</em><s>Due 4 Dec</s></li><li><b>INV-3379</b><span>Wholesale</span><em>68,450</em><s class="a">Paid</s></li><li><b>INV-3378</b><span>Retail order</span><em>9,600</em><s class="a">Paid</s></li></ul><i class="mk-hl"></i></div></div>''',
    'props': '''<div class="mk mk--phone mk--phone-l"><div class="mk__notch"></div><div class="mk__scr"><p class="mk-ph__h"><b>Homes near you</b><span class="mk-chip">Filters</span></p><div class="mk-feed"><div class="mk-feed__in">
<div class="mk-card"><span class="mk-card__img"></span><b>3 BHK apartment</b><small>1,240 sq ft &middot; Ready to move</small><i class="mk-heart"></i></div>
<div class="mk-card"><span class="mk-card__img mk-card__img--2"></span><b>Villa with garden</b><small>2,100 sq ft &middot; 4 beds</small><i class="mk-heart"></i></div>
<div class="mk-card"><span class="mk-card__img mk-card__img--3"></span><b>2 BHK, high floor</b><small>980 sq ft &middot; Lake view</small><i class="mk-heart"></i></div>
<div class="mk-card"><span class="mk-card__img"></span><b>3 BHK apartment</b><small>1,240 sq ft &middot; Ready to move</small><i class="mk-heart"></i></div>
</div></div></div></div>
<div class="mk mk--browser mk--side"><div class="mk__bar"><i></i><i></i><i></i><span>dalal.in</span></div><div class="mk__scr mk-site mk-site--sm"><b class="mk-site__h"></b><i class="mk-site__btn"></i><span class="mk-site__img"></span></div></div>''',
    'roadmap': '''<div class="mk mk--browser"><div class="mk__bar"><i></i><i></i><i></i><span>plan.halden.studio</span></div><div class="mk__scr"><p class="mk-rm__h"><b>Growth plan &middot; this year</b><span class="mk-chip mk-chip--c">On track</span></p>
<div class="mk-rm"><div><small>Q1</small><i class="d"></i><i class="d"></i></div><div><small>Q2</small><i class="d"></i><i class="d"></i><i class="d"></i></div><div class="is-now"><small>Q3 &middot; now</small><i class="a"></i><i></i><i class="mk-move"></i></div><div><small>Q4</small><i></i><i></i></div></div>
<div class="mk-rm__bar"><i></i></div><p class="mk-rm__f"><span>Studios on plan</span><b>6 / 6</b></p></div></div>''',
    'approve': '''<div class="mk mk--phone"><div class="mk__notch"></div><div class="mk__scr"><p class="mk-ph__h"><b>Approvals</b><span class="mk-live"></span></p>
<div class="mk-req"><b>Fuel advance &middot; Branch 4</b><small>Raised 09:12 by Dispatch</small></div>
<ol class="mk-chain"><li><span>Branch manager</span></li><li><span>Regional head</span></li><li><span>Accounts</span></li></ol><p class="mk-toast">Approved &middot; recorded</p></div></div>
<div class="mk mk--browser mk--back"><div class="mk__bar"><i></i><i></i><i></i><span>orbis &middot; approvals</span></div><div class="mk__scr"><ul class="mk-rows mk-rows--sm"><li><b>AP-902</b><span>Branch 2</span><s class="a">Approved</s></li><li><b>AP-901</b><span>Branch 6</span><s class="a">Approved</s></li><li><b>AP-900</b><span>Branch 1</span><s>Waiting</s></li></ul></div></div>''',
    'site': '''<div class="mk mk--browser"><div class="mk__bar"><i></i><i></i><i></i><span>kestrelfoods.com</span></div><div class="mk__scr mk-site"><p class="mk-site__nav"><b>Kestrel</b><span></span><span></span><span></span><i></i></p><b class="mk-site__h"></b><b class="mk-site__h mk-site__h--2"></b><b class="mk-site__p"></b><i class="mk-site__btn"></i><span class="mk-site__img"></span><i class="mk-cursor"></i></div></div>''',
}

PROJECTS = [
    dict(name='Krisha Mechatronics', logo='<img src="/img/clients/krisha.webp" alt="Krisha Mechatronics" width="177" height="128">', h='Service requests, engineers and the website, in one place.',
         tags=['Service-ticket app', 'Engineer admin app', 'Website'], areas=['operations', 'presence'], mock='tickets'),
    dict(name='Sara Optics', logo='<img src="/img/clients/sara.webp" alt="" width="128" height="128"><span>Sara Optics</span>', h='Sales, billing and accounts on one ledger.',
         tags=['Billing system', 'Ledger and accounts'], areas=['operations'], mock='ledger'),
    dict(name='Dalal', logo='<img src="/img/clients/dalal.webp" alt="" width="91" height="91"><span>Dalal</span>', h='A property platform buyers can find and use.',
         tags=['Property listing platform', 'Mobile app'], areas=['presence', 'operations'], mock='props'),
    dict(name='Halden Interiors', logo='<i class="mono">HI</i><span>Halden Interiors</span>', h='A growth plan every studio works to, week by week.',
         tags=['Growth strategy', 'Scorecard system'], areas=['vision', 'structure'], mock='roadmap', sample=True),
    dict(name='Orbis Freight', logo='<i class="mono">OF</i><span>Orbis Freight</span>', h='Approvals routed, reminded and recorded across every branch.',
         tags=['Decision rights', 'Approval workflow app'], areas=['structure', 'operations'], mock='approve', sample=True),
    dict(name='Kestrel Foods', logo='<i class="mono">KF</i><span>Kestrel Foods</span>', h='A website and search presence that matches the company&rsquo;s size.',
         tags=['Website', 'SEO and AI search', 'Google Business Profile'], areas=['presence'], mock='site', sample=True),
]


def cases():
    out = []
    for n, p in enumerate(PROJECTS):
        emb = ''.join(f'<li class="{"on" if k in p["areas"] else ""}" title="{lab}"><svg class="emb" aria-hidden="true"><use href="#e-{k}"/></svg><span class="sr">{lab}{" (used)" if k in p["areas"] else ""}</span></li>' for k, lab in zip(EMB, LAB))
        tags = ''.join(f'<li>{t}</li>' for t in p['tags'])
        note = '<!-- MOCK project for the prototype layout; replace before launch -->' if p.get('sample') else ''
        out.append(f'''      {note}<article class="pj" data-pj data-areas="{" ".join(p["areas"])}">
        <div class="pj__vis pj__vis--{p["mock"]}" aria-hidden="true"><div class="pj__stage">{MOCKS[p["mock"]]}</div></div>
        <div class="pj__body">
          <div class="pj__top"><span class="pj__logo">{p["logo"]}</span><ul class="pj__areas" aria-label="Areas">{emb}</ul></div>
          <h3>{p["h"]}</h3>
          <ul class="pj__tags">{tags}</ul>
        </div>
      </article>''')
    return '\n'.join(out)


# ---------------------------------------------------------------- §12 the building at night
def night():
    o = ['<svg class="nb" viewBox="70 84 380 386" focusable="false">',
         '<defs><linearGradient id="nb-cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bff0fb" stop-opacity=".85"/><stop offset="1" stop-color="#12a5c9" stop-opacity="0"/></linearGradient>'
         '<linearGradient id="nb-face" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101b33"/><stop offset="1" stop-color="#0a1222"/></linearGradient>'
         '<filter id="nb-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter></defs>',
         '<polygon class="nb-cone" data-cone points="238,410 282,410 372,470 148,470"/>',
         '<rect class="nb-face" x="140" y="158" width="240" height="252"/>']
    for k in range(7):
        y = 158 + k * 36
        o.append(f'<line class="nb-beam" x1="140" y1="{y}" x2="380" y2="{y}"/>')
    for x in (140, 188, 236, 284, 332, 380):
        o.append(f'<line class="nb-col" x1="{x}" y1="158" x2="{x}" y2="410"/>')
    for k in range(7):
        y = 158 + k * 36 + 10
        for j in range(5):
            x = 152 + j * 48
            if k == 6 and j == 2:
                continue
            o.append(f'<rect class="nb-win" data-fl="{6 - k}" x="{x}" y="{y}" width="24" height="16" rx="1.5"/>')
    o.append('<rect class="nb-in" x="238" y="364" width="44" height="46"/>')
    o.append('<rect class="nb-door nb-door--l" data-door-l x="238" y="364" width="22" height="46"/><rect class="nb-door nb-door--r" data-door-r x="260" y="364" width="22" height="46"/>')
    o.append('<line class="nb-post" x1="222" y1="158" x2="222" y2="140"/><line class="nb-post" x1="298" y1="158" x2="298" y2="140"/>')
    o.append('<rect class="nb-sign__glow" x="186" y="108" width="148" height="32" rx="4" filter="url(#nb-glow)"/><rect class="nb-sign" x="186" y="108" width="148" height="32" rx="4"/>')
    o.append('<rect class="nb-sign__t" x="202" y="119" width="74" height="10" rx="2"/><rect class="nb-sign__t" x="284" y="119" width="34" height="10" rx="2"/>')
    o.append('<line class="nb-ground" x1="20" y1="410" x2="500" y2="410"/>')
    for k, (x0) in enumerate((90, 440, 74)):
        o.append(f'<g class="nb-walk" data-walk="{k}" data-from="{x0}"><circle cx="0" cy="392" r="4.5"/><rect x="-4.5" y="398" width="9" height="13" rx="4.5"/></g>')
    o.append('</svg>')
    return '\n'.join(o)


def footer():
    s = home.index('<!-- ============ FOOTER')
    e = home.index('</div>', home.index('<div class="mbar"')) + len('</div>')
    return home[s:e].replace('src="img/', 'src="/img/')


page = (tpl.replace('{{BUILDING}}', building())
        .replace('{{RING}}', ring())
        .replace('{{AREAS}}', '\n'.join(area(a) for a in AREAS))
        .replace('{{AST}}', ast())
        .replace('{{STAGES}}', stages())
        .replace('{{PANEL_ART}}', panel_art())
        .replace('{{CASES}}', cases())
        .replace('{{NIGHT}}', night())
        .replace('{{FOOTER}}', footer()))
assert '{{' not in page, page[page.index('{{'):page.index('{{') + 30]
out = ROOT / 'how-we-work' / 'index.html'
out.write_text(page, encoding='utf-8')
print('wrote', out, len(page), 'bytes')
