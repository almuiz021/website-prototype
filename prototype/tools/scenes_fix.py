#!/usr/bin/env python3
"""Area fix scenes (scene kit, fix theme), kept for reuse after the Home four-areas deck was removed
(D114): Vision cascade, Structure approval, Operations live view (two beats), Presence found, plus
the inline area emblems with a drawable cyan element. Styles: css/area-scenes.css.
Imported by tools/build_pairs.py (Structure for pair 01) and, later, the How we work generator."""
import pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent

def ico(name):
    return f'<svg class="sk-ico"><use href="#k-{name}"/></svg>'

def tile(name):
    return f'<span class="sk-tile">{ico(name)}</span>'

def head(icon, label, meta=""):
    m = f'<span class="sk-meta">{meta}</span>' if meta else ""
    return f'<div class="sk-head">{tile(icon)}<span class="sk-src">{label}</span>{m}</div>'

def av(initials, dark=False):
    return f'<span class="sk-av{" sk-av--dark" if dark else ""}"><b>{initials}</b></span>'

def tick(d):
    return f'<span class="sk-tick" style="--d:{d}s">{ico("tick")}</span>'

def roll(values, times):
    out = []
    for i, v in enumerate(values):
        st = f"--a:{times[i]}s" + (f";--b:{times[i+1]}s" if i + 1 < len(values) else "")
        out.append(f'<b style="{st}">{v}</b>')
    return f'<span class="sk-roll">{"".join(out)}</span>'

def track(n):
    segs = "".join('<i class="is-done"></i>' if i < n else ('<i class="is-now"></i>' if i == n else "<i></i>") for i in range(4))
    return f'<span class="sk-track" aria-hidden="true">{segs}</span>'

def tree(px, xs, d):
    """Connector from a parent at px% down to children at xs% (percent of the row width)."""
    lo, hi = min(xs + [px]), max(xs + [px])
    parts = [f'<i class="t-stem" style="left:{px}%"></i>']
    if px > lo: parts.append(f'<i class="t-bar t-bar--l" style="left:{lo}%;width:{px - lo:.2f}%"></i>')
    if hi > px: parts.append(f'<i class="t-bar t-bar--r" style="left:{px}%;width:{hi - px:.2f}%"></i>')
    parts += [f'<i class="t-drop" style="left:{x}%"></i>' for x in xs]
    return f'<span class="sk-tree" style="--d:{d}s" aria-hidden="true">{"".join(parts)}</span>'

POINTER = '<span class="sk-pointer"><svg viewBox="0 0 24 24"><use href="#k-pointer"/></svg></span>'

# ------------------------------------------------------------------ emblems (inline, cyan element draws, H5)
EMBLEMS = {
    "vision": '''<rect x="3" y="3" width="18" height="18" rx="1.5"/>
      <path class="emb-cyan" pathLength="1" d="M8 18V9h6v9"/>
      <path class="emb-cyan" pathLength="1" d="M17 18V9M16 9h2M16 18h2" stroke-width="1.5"/>''',
    "structure": '''<path d="M5 21V4M12 21V4M19 21V4M5 4h14M5 9.5h14M5 15h14"/>
      <path class="emb-cyan" pathLength="1" d="M12 15 19 9.5"/>''',
    "operations": '''<rect x="5" y="3" width="14" height="18" rx="1"/>
      <path d="M8.5 7h2M8.5 17h2M13.5 12h2M13.5 17h2"/>
      <path class="emb-cyan" pathLength="1" d="M13.5 7h2M8.5 12h2" stroke-width="2.5"/>''',
    "presence": '''<path d="M8 9.5V12M16 9.5V12"/>
      <rect x="5" y="12" width="14" height="9" rx="1"/>
      <path d="M10.5 21v-4h3v4"/>
      <rect class="emb-cyan emb-fill" pathLength="1" x="4" y="4" width="16" height="5.5" rx="1"/>''',
}
def emblem_lg(key):
    return (f'<svg class="emblem emblem--lg area-card__emblem" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
            f'stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">\n      {EMBLEMS[key]}\n    </svg>')

# ------------------------------------------------------------------ Scene: Vision, the cascade (about 10.5 s)
weeks = "".join(
    f'<span class="av__b av__b--w{" sk-lit av__b--on" if n == 3 else ""}" style="--d:{5.2 + n * 0.09:.2f}s;--dl:6.0s">W{n}</span>' for n in range(1, 5))
months = "".join(
    f'<span class="av__b av__b--m{" sk-lit av__b--on" if m == "May" else ""}" style="--d:{3.4 + i * 0.09:.2f}s;--dl:4.4s">{m}</span>' for i, m in enumerate(["Apr", "May", "Jun"]))
quarters = "".join(
    f'<span class="av__b av__b--q{" sk-lit av__b--on" if q == "Q2" else ""}" style="--d:{1.6 + i * 0.09:.2f}s;--dl:2.6s">{q}</span>' for i, q in enumerate(["Q1", "Q2", "Q3", "Q4"]))
teams = [("Sales", "SA", 78, '<span class="sk-chip sk-chip--icon">' + ico("tick") + 'On track</span>', 7.4),
         ("Production", "PR", 64, '<span class="sk-chip sk-chip--icon">' + ico("tick") + 'On track</span>', 7.6),
         ("Accounts", "AC", 46, '<span class="sk-chip sk-chip--neutral">Behind by 1 day</span>', 7.8)]
team_rows = "".join(
    f'<div class="av__team">{av(i, dark=(n == 1))}<span class="av__tname">{t}</span>'
    f'<span class="sk-meter"><i style="--w:{w}%;--d:{d}s"></i></span><span class="av__chip" style="--d:{d + 0.6:.1f}s">{chip}</span></div>'
    for n, (t, i, w, chip, d) in enumerate(teams))
vision = f'''
            <div class="av">
              <div class="sk-card av__year sk-in" style="--d:0s">
                {head("target", "This year", "Annual target")}
                <div class="av__yrow"><b class="sk-title">Yearly target</b><span class="sk-small av__pct">{roll(["40% reached", "42% reached"], [0, 9.0])}</span></div>
                <span class="sk-meter av__ybar"><i style="--w:42%;--d:0.3s"></i></span>
              </div>
              <div class="av__tier av__tier--q">
                {tree(50, [12.5, 37.5, 62.5, 87.5], 1.2)}
                <div class="av__row av__row--4">{quarters}</div>
              </div>
              <div class="av__split">
                <div class="av__cascade">
                  <div class="av__tier av__tier--m">
                    {tree(78, [16.7, 50, 83.3], 3.0)}
                    <div class="av__row av__row--3">{months}</div>
                  </div>
                  <div class="av__tier av__tier--w">
                    {tree(50, [12.5, 37.5, 62.5, 87.5], 4.8)}
                    <div class="av__row av__row--4">{weeks}</div>
                  </div>
                  <span class="av__now" style="--d:6.0s">This week</span>
                </div>
                <div class="sk-card av__score sk-in" style="--d:6.6s">
                  {head("chart", "Scorecard", "This week")}
                  {team_rows}
                </div>
              </div>
            </div>'''

# ------------------------------------------------------------------ Scene: Structure, the approval (about 10.5 s)
APPROVERS = [("MG", "Manager", 3.4), ("DH", "Department head", 4.8), ("AC", "Accounts", 7.4), ("OW", "Owner", 8.2)]
nodes = "".join(
    f'<div class="ap__node" style="--d:{2.5 + n * 0.12:.2f}s">'
    f'<span class="ap__dot">{av(i, dark=(n % 2 == 1))}{tick(t)}</span><span class="ap__role">{r}</span></div>'
    for n, (i, r, t) in enumerate(APPROVERS))
HISTORY = [("Submitted", "Stores", "Mon 10:05", 2.2), ("Approved", "Manager", "Mon 11:20", 3.6),
           ("Approved", "Department head", "Mon 14:10", 5.0), ("Reminder sent", "Accounts", "Tue 09:00", 6.8),
           ("Approved", "Accounts", "Tue 10:30", 7.6), ("Approved", "Owner", "Tue 11:05", 8.4)]
hist = "".join(
    f'<li class="sk-in" style="--d:{d}s"><span class="ap__hdot{" ap__hdot--bell" if a.startswith("Rem") else ""}"></span>'
    f'<b>{a}</b><span>{who} · {when}</span></li>' for a, who, when, d in HISTORY)
structure = f'''
            <div class="ap">
              <div class="sk-card ap__ticket sk-lit sk-in" style="--d:2.3s;--dl:9.0s">
                {tile("file")}
                <span class="ap__tt"><b class="sk-title">Purchase request</b><span class="sk-small">For Accounts · raised by Stores · Mon 10:05</span></span>
                <span class="sk-chip ap__status">{roll(["Submitted", "In review", "Approved · Tue 11:05 · 1 day"], [2.2, 2.6, 9.0])}</span>
              </div>
              <div class="sk-card ap__chain sk-in" style="--d:2.4s">
                <div class="sk-head">{tile("people")}<span class="sk-src">Approval route</span><span class="sk-meta sk-chip ap__with">{roll(["Now with: Manager", "Now with: Department head", "Now with: Accounts", "Now with: Owner", "Complete"], [2.5, 3.8, 5.2, 7.8, 8.6])}</span></div>
                <div class="ap__route">
                  <span class="ap__line" style="--d:2.5s" aria-hidden="true"><i></i></span>
                  {nodes}
                </div>
                <div class="ap__remind"><span class="sk-chip sk-chip--neutral ap__r ap__r--1">{ico("clock")}&nbsp;Pending 4 h</span><span class="sk-chip ap__r ap__r--2">{ico("bell")}&nbsp;Reminder sent</span></div>
              </div>
              <div class="sk-card ap__hist sk-in" style="--d:2.8s">
                {head("lock", "History", "Every step recorded")}
                <ol class="ap__list">{hist}</ol>
              </div>
              <div class="sk-card ap__form">
                {head("file", "New request", "Mon 10:05")}
                <div class="ap__fields">
                  <span class="ap__f" style="--d:0.2s"><i>Type</i><b>Purchase request</b></span>
                  <span class="ap__f" style="--d:0.6s"><i>For</i><b>Accounts</b></span>
                  <span class="ap__f" style="--d:1.0s"><i>Raised by</i><b>{av("ST")} Stores</b></span>
                </div>
                <span class="ap__submit">Submit {POINTER}</span>
              </div>
            </div>'''

# ------------------------------------------------------------------ Scene: Operations, one live view (two beats, about 11 s)
tiles_ = [("bank", "Cash in bank", ["183,900", "184,200"], "M1 7 L10 5.5 L20 6 L30 3.5 L40 4 L49 1.5"),
          ("people", "Receivables due", ["63,400", "62,750"], "M1 1.5 L10 3 L20 2.5 L30 4.5 L40 5 L49 6.5"),
          ("chart", "Margin this month", ["21.1%", "21.4%"], "M1 6.5 L10 5 L20 5.5 L30 4 L40 3 L49 2.5")]
tiles_html = "".join(
    f'<div class="ao__tile sk-in" style="--d:{0.2 + n * 0.09:.2f}s"><span class="ao__tl">{ico(i)} {t}</span>'
    f'<b class="ao__fig">{roll(v, [0, 1.4 + n * 0.2])}</b>'
    f'<svg class="ao__spark" viewBox="0 0 50 8" preserveAspectRatio="none" aria-hidden="true"><path class="sk-draw" pathLength="1" style="--d:{0.7 + n * 0.15:.2f}s" d="{p}"/></svg></div>'
    for n, (i, t, v, p) in enumerate(tiles_))
orders = [("4465", "NB", "In production"), ("4466", "KS", "Dispatched"), ("4467", "RS", "Invoiced"), ("4468", "AP", "In production")]
rows = "".join(
    f'<div class="ao__row{" ao__row--pick" if o == "4467" else ""}"><span>{av(c, dark=(n % 2 == 0))} Order {o}</span><span class="sk-small">{st}</span>'
    + (f'{POINTER}<div class="ao__more"><span><i>Margin</i><b>18.6%</b></span><span><i>Payment</i><b>60% received</b></span><span><i>Delivery</i><b>Thu</b></span></div>' if o == "4467" else "")
    + '</div>' for n, (o, c, st) in enumerate(orders))
copies = "".join(f'<div class="sk-card ao__copy ao__copy--{k}">{tile(i)}<span class="sk-small">{name}</span></div>'
                 for k, i, name in [("a", "mail", "Quotation_final.xlsx"), ("b", "chat", "Quotation_FINAL_new.xlsx"),
                                    ("c", "laptop", "Quotation_final_v2.xlsx"), ("d", "folder", "Quotation final (corrected).pdf")])
versions_rail = "".join(
    f'<span class="ao__v{" ao__v--now" if v == "v4" else ""}" style="--d:{7.6 + n * 0.25:.2f}s"><i></i>{v}</span>' for n, v in enumerate(["v1", "v2", "v3", "v4"]))
access = "".join(f'<span class="sk-chip sk-chip--icon" style="--d:{9.2 + n * 0.15:.2f}s">{ico("tick")}{r}</span>' for n, r in enumerate(["Sales head", "Accounts", "Owner"]))
operations = f'''
            <div class="ao">
              <div class="sk-card ao__dash">
                {head("chart", "Today", "Updated 10:42")}
                <div class="ao__tiles">{tiles_html}</div>
                <div class="ao__table">
                  <div class="ao__thead"><span>Orders</span><span>Status</span></div>
                  {rows}
                </div>
              </div>
              {copies}
              <div class="sk-card ao__doc sk-lit sk-in" style="--d:6.8s;--dl:7.4s">
                {head("file", "Quotation #2417", "One document")}
                <b class="sk-title">Quotation.xlsx</b>
                <div class="ao__rail"><span class="ao__rline"></span>{versions_rail}</div>
                <span class="sk-small ao__latest" style="--d:8.4s">{ico("tick")} Latest · sent to customer 09:15</span>
                <div class="ao__access">{ico("lock")}{access}</div>
              </div>
            </div>'''

# ------------------------------------------------------------------ Scene: Presence, found (about 10 s)
presence = f'''
            <div class="pf">
              <div class="pf__search sk-in" style="--d:0s">
                {ico("search")}
                <span class="pf__query">who offers <span class="pf__chip">your service</span><span class="pf__cover"></span></span>
              </div>
              <div class="pf__results">
                <div class="pf__skel" style="--d:1.6s"><i></i><i></i></div>
                <div class="sk-card pf__you sk-lit sk-in" style="--d:2.6s;--dl:3.6s">
                  <div class="sk-head">{tile("building")}<span><b class="sk-title">Your business</b><span class="sk-small">Company profile, reviews and contact details</span></span></div>
                  <div class="pf__acts"><span>{ico("globe")} Website</span><span>{ico("phone")} Call</span><span>{ico("pin")} Directions</span></div>
                </div>
                <div class="pf__skel pf__skel--2" style="--d:1.8s"><i></i><i></i></div>
              </div>
              <div class="pf__side">
                <div class="sk-card pf__ai sk-in" style="--d:4.6s">
                  {head("spark", "AI assistant")}
                  <span class="sk-body">For this service, these providers are worth contacting:</span>
                  <div class="pf__prov"><span class="sk-chip sk-chip--plain pf__me">Your business</span><span class="sk-chip sk-chip--plain sk-chip--neutral">Provider B</span><span class="sk-chip sk-chip--plain sk-chip--neutral">Provider C</span></div>
                </div>
                <div class="sk-card pf__site sk-in" style="--d:5.4s">
                  <div class="pf__chrome"><i></i><i></i><i></i><span>yourbusiness.com</span></div>
                  <div class="pf__page"><i class="pf__hero"></i><i></i><i></i><i class="pf__btn"></i></div>
                </div>
              </div>
              <div class="sk-card pf__note">
                {head("bell", "New enquiry")}
                <span class="sk-small">via website · 11:12</span>
              </div>
            </div>'''

# Scene captions and screen-reader labels for these scenes live in content/home.md history and
# will come from the How we work spec when that page is built.
SCENES = {"vision": vision, "structure": structure, "operations": operations, "presence": presence}
