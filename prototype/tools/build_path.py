#!/usr/bin/env python3
"""Generates Home §4 How we work, short (filling path, D115, D116) and injects it after §3.
Copy: content/home.md §4. Cards: scene kit, fix theme (white + cyan). Each card plays once (about
3.5 s) when its stage dot lights (js/path.js). Edit here, then run:  python3 tools/build_path.py"""
import pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from scenes_fix import ico, tile, head, tick

def roll(values, times):
    out = []
    for i, v in enumerate(values):
        st = f"--a:{times[i] if times[i] > 0 else -99}s" + (f";--b:{times[i + 1]}s" if i + 1 < len(values) else "")
        out.append(f'<b style="{st}">{v}</b>')
    return f'<span class="sk-roll">{"".join(out)}</span>'

# ---------- the five cards
c1 = f'''<div class="sk-card wp1">
            {head("calendar", "Free consultation", "45 min")}
            <div class="wp1__row"><span class="wp1__k">{ico("clock")} Time</span><b class="wp1__v">Thu · 11:00<span class="wp1__cover"></span></b></div>
            <div class="wp1__row"><span class="wp1__k">{ico("person")} With</span><b class="wp1__v wp1__v2">Your leadership team</b></div>
            <div class="wp1__ok">{tick(2.2)}<span class="sk-chip sk-chip--plain wp1__chip">Confirmed within 24 hours</span></div>
          </div>'''

NODES = ["Enquiry", "Quote", "Approval", "Delivery", "Invoice"]
GAPS = {1, 2, 3}          # links after Quote, Approval, Delivery
links = "".join(
    f'<i class="wp2__link" style="--d:{0.4 + k * 0.35:.2f}s;left:{10 + k * 20}%"></i>'
    + (f'<span class="wp2__gap" style="--d:{1.9 + n * 0.35:.2f}s;left:{20 + k * 20}%"><b>Gap</b><i></i></span>' if k in GAPS else "")
    for n, k in enumerate(range(4)))
nodes = "".join(f'<span class="wp2__node" style="--d:{0.2 + k * 0.35:.2f}s;left:{10 + k * 20}%"><i></i><b>{n}</b></span>' for k, n in enumerate(NODES))
c2 = f'''<div class="sk-card wp2">
            {head("chart", "How work flows today", "3 gaps noted")}
            <div class="wp2__map">{links}{nodes}</div>
          </div>'''

PRI = [("Approvals routed in one system", "Weekly", 2), ("One place for every document", "Monthly", 0),
       ("Weekly scorecard for each team", "Weekly", 3), ("Live view of orders and payments", "Monthly", 1)]
rows = "".join(
    f'<div class="wp3__row" style="--r:{i};--r0:{r0};--d:{0.2 + i * 0.12:.2f}s"><span class="wp3__n">{i + 1}</span>'
    f'<span class="wp3__t">{t}</span><span class="sk-chip sk-chip--plain wp3__m" style="--d:{2.4 + i * 0.15:.2f}s">{m}</span></div>'
    for i, (t, m, r0) in enumerate(PRI))
c3 = f'''<div class="sk-card wp3">
            {head("file", "Growth plan", "Priorities")}
            <div class="wp3__list">{rows}</div>
          </div>'''

SYS = [("Approvals", 0.8), ("Documents", 1.4), ("Dashboard", 2.0)]
srows = "".join(
    f'<div class="wp4__row">{tile(i)}<span class="wp4__t">{n}</span>'
    f'<span class="wp4__st"><span class="sk-chip sk-chip--neutral wp4__a" style="--t:{t}s">In build</span><span class="sk-chip wp4__b" style="--t:{t}s">Live</span></span></div>'
    for (n, t), i in zip(SYS, ["inbox", "folder", "chart"]))
c4 = f'''<div class="sk-card wp4">
            {head("building", "Systems", "Go-live")}
            {srows}
            <div class="wp4__row wp4__team">{tile("people")}<span class="wp4__t">Team trained</span>{tick(2.8)}</div>
          </div>'''

c5 = f'''<div class="sk-card wp5">
            {head("target", "Progress against the plan", "This quarter")}
            <svg class="wp5__chart" viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true">
              <path class="wp5__grid" d="M0 79.5H200"/>
              <path class="wp5__goal" d="M0 14H200"/>
              <path class="wp5__line" pathLength="1" d="M4 72 C 30 70, 45 62, 64 58 S 100 48, 120 40 S 160 26, 196 20"/>
              <circle class="wp5__dot" cx="196" cy="20" r="4"/>
            </svg>
            <div class="wp5__foot"><span class="sk-small wp5__goaltag">Goal</span><span class="wp5__ok">{tick(2.6)}<span class="sk-chip sk-chip--plain">Weekly review · done</span></span></div>
          </div>'''

STAGES = [
    ("Understand the business", "Free", "A first conversation about where the business is going and what is holding it back.", c1,
     "A consultation card shows a free first conversation booked, with a time confirmed."),
    ("Identify the gaps", None, "Time inside the business, seeing how work really happens, including the systems you already use.", c2,
     "A map of how work flows through the business, with three gaps marked."),
    ("Build the growth plan", None, "A plan made for your business: what to fix first, and how progress will be measured.", c3,
     "A growth plan document whose priorities sort into order, each with a measure."),
    ("Put the plan into action", None, "We build the systems and ways of working, and train your team to use them.", c4,
     "Three systems switch to live and the team is marked as trained."),
    ("Measure and improve", None, "Progress tracked against the goals in the plan, with support after go-live.", c5,
     "A progress line rises towards its goal, with a weekly review marked done."),
]

items = []
for i, (name, tag, line, card, label) in enumerate(STAGES):
    chip = f' <span class="sk-chip sk-chip--plain wp-free">{tag}</span>' if tag else ""
    items.append(f'''
      <li class="wp-stage{" wp-stage--flip" if i % 2 else ""}" data-stage="{i + 1}">
        <span class="wp-dot" aria-hidden="true">{i + 1:02d}</span>
        <div class="wp-text">
          <h3><span class="wp-num">{i + 1:02d}</span> {name}{chip}</h3>
          <p>{line}</p>
        </div>
        <div class="wp-card sk-panel sk-fix" role="img" aria-label="Illustrative example. {label}" data-nosnippet>
          <div class="sk-art" aria-hidden="true">
          {card}
          </div>
        </div>
      </li>''')

SECTION = f'''<section class="how" aria-labelledby="how-title" data-path>
    <div class="container">
      <header class="how__head">
        <h2 id="how-title">It starts with a <span class="accent-word">free</span> conversation.</h2>
        <p class="lede">Then a plan made for your business, and only then the build.</p>
      </header>
      <div class="wp">
        <span class="wp-line" aria-hidden="true"><i class="wp-fill"></i></span>
        <ol class="wp-list" role="list">{"".join(items)}
        </ol>
      </div>
      <p class="how__link"><a class="text-link" href="/how-we-work/">See how we work <span class="arrow" aria-hidden="true">→</span></a></p>
    </div>
  </section>'''

if __name__ == "__main__":
    page = ROOT / "index.html"
    html = page.read_text()
    if "data-path" in html:
        html, n = re.subn(r'<section class="how".*?</section>', lambda m: SECTION, html, count=1, flags=re.S)
    else:
        html, n = re.subn(r'(<section class="pairs surface-tint".*?</section>)', lambda m: m.group(1) + "\n\n  " + SECTION, html, count=1, flags=re.S)
    assert n == 1
    page.write_text(html)
    print("§4 injected:", len(SECTION), "bytes")
