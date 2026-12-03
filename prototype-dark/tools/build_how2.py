#!/usr/bin/env python3
"""Builds how-we-work2/index.html (v1 page with the v2 ring story as §2) from tools/hww2-template.html.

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
tpl = (ROOT / 'tools' / 'hww2-template.html').read_text(encoding='utf-8')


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

SCENES = {
    'vision': ('A company scorecard. The yearly target fills to 62 percent, the first two quarters are ticked and the third is in progress; this week’s targets for Sales, Production and Accounts fill, each with an owner.', '''
<div class="vw__bar"><span class="vw__ic"><i class="ic ic-target"></i></span><b>Company scorecard</b><span class="chip chip--c"><i class="live-dot"></i>This week</span></div>
<div class="vw__body">
  <div class="vs-top">
    <div class="vs-ring"><svg viewBox="0 0 100 100"><circle class="t" cx="50" cy="50" r="42"/><circle class="f" cx="50" cy="50" r="42" pathLength="100"/></svg><p><b data-roll="62">62</b><small>% of this<br>year&rsquo;s target</small></p></div>
    <div class="vs-qs">
      <p class="vs-k">Quarters</p>
      <ol class="vs-q"><li class="d"><b>Q1</b><i class="ic ic-tick"></i></li><li class="d"><b>Q2</b><i class="ic ic-tick"></i></li><li class="a"><b>Q3</b><small>Now</small></li><li><b>Q4</b></li></ol>
      <p class="vs-k">Weeks this month</p>
      <div class="vs-wk"><i class="d"></i><i class="d"></i><i class="a"></i><i></i></div>
    </div>
  </div>
  <svg class="vs-link" viewBox="0 0 400 34" preserveAspectRatio="none"><path pathLength="1" d="M318 0 V14 H34 V34"/></svg>
  <p class="vs-k">This week &middot; targets and owners</p>
  <ul class="vs-rows">
    <li><span class="av2">SA</span><span class="vs-n"><b>Sales</b><small>New orders</small></span><em><i style="--v:.82"></i></em><s class="ok">On track</s></li>
    <li><span class="av2">PR</span><span class="vs-n"><b>Production</b><small>Dispatches on time</small></span><em><i style="--v:.7"></i></em><s class="ok">On track</s></li>
    <li><span class="av2">AC</span><span class="vs-n"><b>Accounts</b><small>Collections</small></span><em><i style="--v:.56"></i></em><s>Review Friday</s></li>
  </ul>
</div>'''),
    'structure': ('An approval system. A purchase request is raised and routed to the manager, the department head, Accounts and the owner; Accounts gets an automatic reminder; the request is approved in one day and every step is recorded.', '''
<div class="vw__bar"><span class="vw__ic"><i class="ic ic-route"></i></span><b>Approvals</b><span class="chip chip--c"><i class="live-dot"></i>Live</span></div>
<div class="vw__body">
  <div class="ss-req"><span class="ss-req__ic"><i class="ic ic-doc"></i></span><span class="ss-req__t"><b>Purchase request &middot; PR-418</b><small>Raised by Stores &middot; Mon 10:05</small></span><s data-ss-st>Pending</s></div>
  <ol class="ss-chain">
    <li><span class="av2">RM</span><span class="ss-who"><b>Manager</b><small>Approved &middot; Mon 10:40</small></span><i class="ss-ok ic ic-tick"></i></li>
    <li><span class="av2">DH</span><span class="ss-who"><b>Department head</b><small>Approved &middot; Mon 14:10</small></span><i class="ss-ok ic ic-tick"></i></li>
    <li class="ss-wait"><span class="av2">AC</span><span class="ss-who"><b>Accounts</b><small data-wait>Waiting 4 h</small></span><i class="ss-ok ic ic-tick"></i><span class="ss-bell"><i class="ic ic-bell"></i>Reminder sent</span></li>
    <li><span class="av2">OW</span><span class="ss-who"><b>Owner</b><small>Approved &middot; Tue 11:05</small></span><i class="ss-ok ic ic-tick"></i></li>
    <b class="ss-line" aria-hidden="true"><i></i></b>
  </ol>
  <p class="ss-rec"><i class="ic ic-lock"></i><span>Approved in 1 day &middot; every step recorded</span></p>
</div>'''),
    'operations': ('A live operations view. The counts of orders in progress and due this week roll up; three orders move from production to dispatch to invoiced, each with an owner and a date; one order due tomorrow sends a reminder; the quotation shows one current version.', '''
<div class="vw__bar"><span class="vw__ic"><i class="ic ic-grid"></i></span><b>Operations &middot; today</b><span class="chip chip--c"><i class="live-dot"></i>Live</span></div>
<div class="vw__body">
  <div class="so-kpi"><span><small>Orders in progress</small><b data-roll="48">48</b></span><span><small>Due this week</small><b data-roll="12">12</b></span><span><small>On time this month</small><b><span data-roll="96">96</span>%</b></span></div>
  <ul class="so-rows">
    <li><b>#2417</b><span>Assembly kit &middot; 40 units</span><span class="av2">RK</span><s data-stg="2">Production</s></li>
    <li><b>#2418</b><span>Spare parts &middot; 120 units</span><span class="av2">PD</span><s data-stg="1">Order</s></li>
    <li class="so-due"><b>#2419</b><span>Annual contract</span><span class="av2">AS</span><s data-stg="3">Dispatch</s></li>
  </ul>
  <p class="so-alert"><i class="ic ic-bell"></i><span>#2419 due tomorrow &middot; reminder sent to AS</span></p>
  <div class="so-doc"><span class="so-doc__ic"><i class="ic ic-doc"></i></span><span class="so-doc__t"><b>Quotation #2417</b><small>One current version</small></span><ol class="so-v"><li>v1</li><li>v2</li><li>v3</li><li class="is-cur">v4</li></ol></div>
</div>'''),
    'presence': ('A search for the company name returns its profile with reviews, website, call and directions; enquiries arrive from the website, the Google profile, an AI assistant and a referral, and a small chart shows enquiries by channel.', '''
<div class="vw__bar"><span class="vw__ic"><i class="ic ic-search"></i></span><b>Search &middot; enquiries</b><span class="chip chip--c"><i class="live-dot"></i>Live</span></div>
<div class="vw__body">
  <p class="sx-q"><i class="ic ic-search"></i><span data-type>your company</span><b class="caret"></b></p>
  <div class="sx-res">
    <span class="sx-logo"></span>
    <span class="sx-t"><b>Your company</b><span class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span><small>Website &middot; Call &middot; Directions</small></span>
    <ul class="sx-links"><li>Services</li><li>Case studies</li><li>Contact</li></ul>
  </div>
  <div class="sx-bot">
    <ul class="sx-enq">
      <li><i class="ic ic-mail"></i><span>New enquiry</span><s>Website form</s></li>
      <li><i class="ic ic-search"></i><span>New enquiry</span><s>Google profile</s></li>
      <li><i class="ic ic-chat"></i><span>New enquiry</span><s>AI assistant</s></li>
      <li><i class="ic ic-user"></i><span>New enquiry</span><s>Referral</s></li>
    </ul>
    <div class="sx-ch"><p class="vs-k">By channel</p><div class="sx-bars"><i style="--h:.86"><span>Web</span></i><i style="--h:.64"><span>Profile</span></i><i style="--h:.4"><span>AI</span></i><i style="--h:.52"><span>Ref.</span></i></div></div>
  </div>
</div>'''),
}


def area(a):
    rows = '\n'.join(
        f'        <li><span class="shift__a">{s}</span><i class="shift__arw" aria-hidden="true"></i><span class="sr"> Becomes: </span><span class="shift__b">{b}</span></li>'
        for s, b in a['pairs'])
    svc = ''.join(f'<li><a href="/services/{slug}/">{name}<svg aria-hidden="true"><use href="#i-arrow"/></svg></a></li>' for name, slug in a['services'])
    label, body = SCENES[a['id']]
    return f'''  <!-- {a['label']} -->
  <section class="area area--{a['id']}" id="{a['id']}" data-area="{a['id']}" aria-labelledby="{a['id']}-t">
    <div class="wrap area__grid">
      <div class="area__txt">
        <p class="area__lab"><span class="area__emb"><svg class="emb" aria-hidden="true"><use href="#e-{a['id']}"/></svg></span><span><b>{a['label']}</b><small>{a['desc']}</small></span></p>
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
      </div>
      <div class="area__vis">
        <p class="area__word" aria-hidden="true" style="--n:{len(a['word'])}">{a['word']}</p>
        <div class="vw" data-scene="{a['id']}" role="img" aria-label="{label}">
          <div class="vw__in" aria-hidden="true">{body}
          </div>
        </div>
      </div>
    </div>
  </section>'''


# ---------------------------------------------------------------- stages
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


def stages():
    out = []
    for i, (name, free, loop, time, fields) in enumerate(STAGES):
        dl = ''.join(f'<div><dt>{k}</dt><dd>{v}</dd></div>' for k, v in fields)
        tag = ' <span class="tag">Free</span>' if free else ''
        out.append(f'''      <li class="st" data-st="{i}">
        <p class="st__n" aria-hidden="true">{i + 1:02d}</p>
        <div class="st__body">
          <h3><span class="sr">Stage {i + 1}: </span>{name}{tag}</h3>
          <dl class="st__f">{dl}</dl>
          <p class="st__time"><span>Your time</span><b>{time}</b></p>
          <div class="st__ui" aria-hidden="true" data-loop="{loop}">{inner_ui(loop)}</div>
        </div>
      </li>''')
    return '\n'.join(out)


def panel_widgets():
    return '\n'.join(
        f'          <div class="sp__ui{" is-on" if i == 0 else ""}" data-k="{i}" data-loop="{loop}" data-time="{time}">{inner_ui(loop)}</div>'
        for i, (_, _, loop, time, _) in enumerate(STAGES))


# ---------------------------------------------------------------- client cards
CASES = [('tix', ['operations', 'presence']), ('ledger', ['operations']), ('props', ['presence', 'operations'])]
ALL = [('vision', 'Vision'), ('structure', 'Structure'), ('operations', 'Operations'), ('presence', 'Presence')]


def cases():
    out = []
    for n, (shot, touched) in enumerate(CASES):
        art = block(home, f'<article class="case" data-case data-shot="{shot}"', 'article')
        chip = block(art, '<span class="case__chip', 'span').replace('src="img/', 'src="/img/')
        h3 = re.search(r'<h3>(.*?)</h3>', art, re.S).group(1)
        tags = re.search(r'<ul class="case__tags">.*?</ul>', art, re.S).group(0)
        win = block(art, '<div class="win"')
        areas = ''.join(
            f'<li class="{"on" if k in touched else ""}"><svg class="emb" aria-hidden="true"><use href="#e-{k}"/></svg>{lab}{"<span class=sr> (used)</span>" if k in touched else ""}</li>'
            for k, lab in ALL)
        out.append(f'''    <article class="cwc" data-case data-shot="{shot}">
      <div class="cwc__top">{chip}<span class="cwc__n">0{n + 1}</span></div>
      <h3>{h3}</h3>
      {tags}
      <p class="cwc__k">Areas this project touched</p>
      <ul class="cwc__areas">{areas}</ul>
      <div class="cwc__shot" aria-hidden="true">{win}</div>
    </article>''')
    return '\n'.join(out)


# ---------------------------------------------------------------- CTA + footer from Home
def cta():
    s = home.index('<!-- ============ 9 CTA')
    sec = block(home[s:], '<section class="cta"', 'section')
    sec = sec.replace('<span data-split>Start with one</span> <span class="outline" data-split>conversation.</span>',
                      '<span data-split>Find your</span> <span class="outline" data-split>starting point.</span>')
    sec = re.sub(r'<p class="lede">.*?</p>',
                 '<p class="lede">One free conversation about your business, and an honest view of where to begin.</p>', sec, count=1, flags=re.S)
    return '<!-- ============ §12 CTA (shared with Home) ============ -->\n' + sec.replace('src="img/', 'src="/img/')


def footer():
    s = home.index('<!-- ============ FOOTER')
    e = home.index('</div>', home.index('<div class="mbar"')) + len('</div>')
    return home[s:e].replace('src="img/', 'src="/img/')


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



page = (tpl.replace('{{BUILDING}}', building())
        .replace('{{RING}}', ring())
        .replace('{{AREAS}}', '\n'.join(area(a) for a in AREAS))
        .replace('{{STAGES}}', stages())
        .replace('{{PANEL_WIDGETS}}', panel_widgets())
        .replace('{{CASES}}', cases())
        .replace('{{CTA}}', cta())
        .replace('{{FOOTER}}', footer()))
assert '{{' not in page
out = ROOT / 'how-we-work2' / 'index.html'
out.parent.mkdir(exist_ok=True)
out.write_text(page, encoding='utf-8')
print('wrote', out, len(page), 'bytes')
