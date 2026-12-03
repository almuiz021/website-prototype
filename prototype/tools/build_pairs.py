#!/usr/bin/env python3
"""Generates Home §3 Problems and solutions (D110, D111) and injects it into index.html,
replacing the previous §3. Four pairs from the team videos (research/team-animations, v1-v4).

Timing: one stage clock per pair (about 13 s, js/pairs.js). The problem panel plays from 0.4 s and
the solution panel from 6.4 s; each panel has a speed factor (data-speed) so reused scenes fit
their window. Scene CSS delays below are in each panel's own seconds.
Edit here, then run:  python3 tools/build_pairs.py"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from scenes_problem import decisions, versions                       # §3 situation scenes (grey)
from scenes_fix import ico, tile, head, av, tick, structure          # §4 fix scenes (white + cyan)

def roll(values, times, cls="sk-roll"):
    out = []
    for i, v in enumerate(values):
        a = times[i]
        st = f"--a:{a if a > 0 else -99}s" + (f";--b:{times[i + 1]}s" if i + 1 < len(values) else "")
        out.append(f'<b style="{st}">{v}</b>')
    return f'<span class="{cls}">{"".join(out)}</span>'

def bar(caps, end, before=None):
    """Caption bar: one track segment per caption, filling over its beat; captions roll."""
    times = [t for t, _ in caps]
    segs = "".join(f'<i class="is-done" style="--st:{t}s;--len:{(times[i + 1] if i + 1 < len(times) else end) - t:.2f}s"></i>'
                   for i, t in enumerate(times))
    vals, ts = [c for _, c in caps], times[:]
    if before:
        vals, ts = [before] + vals, [-99] + ts
        ts[1] = 0.0001
    return (f'<div class="sk-bar"><span class="sk-track pp-track" aria-hidden="true">{segs}</span>'
            f'<p class="sk-caption" aria-hidden="true">{roll(vals, ts, "sk-roll pp-caps")}</p></div>')

# ------------------------------------------------------------------ pair 02 · no record (problem) / every decision leaves a record (solution)
q2 = f'''
            <div class="q2">
              <div class="sk-card q2__ask sk-in" style="--d:0.2s">
                {head("search", "Audit question", "Today")}
                <b class="q2__q">Who approved the vendor payment in January?</b>
              </div>
              <div class="q2__row">
                <div class="sk-card q2__c" style="--d:1.3s">
                  {head("file", "Approval log")}
                  <b class="sk-title">No record</b>
                  <span class="q2__blank"><i></i><i></i><i></i></span>
                </div>
                <div class="sk-card q2__c" style="--d:2.1s">
                  {head("calendar", "Reminders")}
                  <b class="sk-title">No reminder</b>
                  <span class="q2__zero"><b>0</b><span class="sk-small">reminders sent</span></span>
                </div>
                <div class="sk-card q2__c" style="--d:2.9s">
                  {head("chart", "Status")}
                  <b class="sk-title">No view</b>
                  <span class="q2__frost"><span class="q2__fake"><i></i><i></i><i></i></span></span>
                </div>
              </div>
            </div>'''

HIST = [("Submitted", "Stores", "Mon 10:05"), ("Approved", "Manager", "Mon 11:20"), ("Approved", "Department head", "Mon 14:10"),
        ("Reminder sent", "Accounts", "Tue 09:00"), ("Approved", "Accounts", "Tue 10:30"), ("Approved", "Owner", "Tue 11:05")]
hist = "".join(
    f'<li class="sk-in" style="--d:{0.3 + i * 0.42:.2f}s"><span class="ap__hdot{" ap__hdot--bell" if a.startswith("Rem") else ""}"></span>'
    f'<b>{a}</b><span>{w} · {t}</span></li>' for i, (a, w, t) in enumerate(HIST))
STATS = [("Requests tracked", "42 / 42"), ("Decisions logged", "42 / 42"), ("Reminders sent", "5")]
stats = "".join(f'<div class="q2s__stat sk-in" style="--d:{3.7 + i * 0.3:.1f}s"><span class="sk-small">{k}</span><b>{v}</b></div>' for i, (k, v) in enumerate(STATS))
q2s = f'''
            <div class="q2s">
              <div class="sk-card ap__hist q2s__hist sk-in" style="--d:0s">
                {head("lock", "History", "Purchase request")}
                <ol class="ap__list q2s__list">{hist}</ol>
              </div>
              <div class="sk-card q2s__dash sk-in sk-lit" style="--d:3.2s;--dl:5.2s">
                {head("chart", "This week, in the system", "Illustrative")}
                {stats}
                <div class="q2s__stat sk-in" style="--d:4.6s"><span class="sk-small">Status</span><b class="q2s__live"><i></i>Live</b></div>
              </div>
            </div>'''

# ------------------------------------------------------------------ pair 03 solution · one place, one version
copies = "".join(f'<div class="sk-card q3s__copy q3s__copy--{k}" style="--d:{d}s">{tile(i)}<span class="sk-small">{n}</span></div>'
                 for k, i, n, d in [("a", "mail", "Quotation_final.xlsx", 0.3), ("b", "chat", "Quotation_FINAL_new.xlsx", 0.55),
                                    ("c", "laptop", "Quotation_final_v2.xlsx", 0.8), ("d", "folder", "Quotation final (corrected).pdf", 1.05)])
rail = "".join(f'<span class="ao__v{" ao__v--now" if v == "v4" else ""}" style="--d:{3.0 + n * 0.25:.2f}s"><i></i>{v}</span>' for n, v in enumerate(["v1", "v2", "v3", "v4"]))
q3s = f'''
            <div class="q3s">
              {copies}
              <div class="sk-card q3s__hub sk-in sk-lit" style="--d:0s;--dl:1.9s">
                {head("folder", "All documents", "One system")}
                <div class="q3s__count"><b>{roll(["1,280", "1,281", "1,282", "1,283", "1,284"], [0, 1.0, 1.25, 1.5, 1.75])}</b><span class="sk-small">documents · quotations, drawings, contracts</span></div>
              </div>
              <div class="sk-card q3s__doc sk-in sk-lit" style="--d:2.5s;--dl:4.2s">
                {head("file", "Quotation #2417", "Version history")}
                <b class="sk-title">Quotation.xlsx</b>
                <div class="ao__rail"><span class="ao__rline"></span>{rail}</div>
                <span class="sk-small ao__latest" style="--d:4.1s">{ico("tick")} Latest version</span>
              </div>
            </div>'''

# ------------------------------------------------------------------ pair 04 · access and search
people = "".join(f'<span class="q4__who" style="--d:{1.0 + i * 0.4:.1f}s">{ico("eye")}{w}</span>'
                 for i, w in enumerate(["Intern", "Vendor", "Former employee", "Anyone with the link"]))
q4 = f'''
            <div class="q4">
              <div class="q4__top">
                <div class="sk-card q4__folder sk-in" style="--d:0.2s">
                  <div class="sk-head">{tile("folder")}<span class="sk-src">Confidential</span><span class="sk-chip sk-chip--solid sk-meta">Open to all</span></div>
                  <ul class="q4__files"><li>{ico("file")} Salaries.xlsx</li><li>{ico("file")} Pricing 2025.xlsx</li><li>{ico("file")} Drawings · Project 18.pdf</li></ul>
                </div>
                <div class="q4__people">{people}</div>
              </div>
              <div class="sk-card q4__search sk-in" style="--d:3.0s">
                <div class="q4__bar">{ico("search")}<span>quotation 2417</span>
                  <span class="q4__timer"><svg viewBox="0 0 36 36" aria-hidden="true"><circle class="q4__ring-bg" cx="18" cy="18" r="15"/><circle class="q4__ring" pathLength="1" cx="18" cy="18" r="15"/></svg>
                  <b>{roll(["0", "15", "30", "45"], [3.2, 3.8, 4.4, 5.0])}<small> min</small></b></span></div>
                <div class="q4__empty"><i></i><i></i><span class="sk-small">Still searching…</span></div>
              </div>
            </div>'''

roles = "".join(
    f'<span class="sk-chip sk-chip--icon{" sk-chip--neutral" if not ok else ""}" style="--d:{0.9 + i * 0.2:.1f}s">{ico("tick" if ok else "x")}{r}</span>'
    for i, (r, ok) in enumerate([("Sales head", True), ("Accounts", True), ("Production", False), ("Owner", True)]))
LOCK = ('<svg class="sk-ico q4s__lock" viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="11" width="15" height="10" rx="2"/>'
        '<path class="q4s__shackle" d="M8 11V7.5a4 4 0 0 1 8 0V11"/></svg>')
q4s = f'''
            <div class="q4s">
              <div class="sk-card q4s__folder sk-in" style="--d:0s">
                <div class="sk-head"><span class="sk-tile">{LOCK}</span><span class="sk-src">Confidential</span><span class="sk-chip sk-meta">Access by role</span></div>
                <div class="q4s__roles">{roles}</div>
              </div>
              <div class="sk-card q4s__log sk-in" style="--d:2.2s">{tile("eye")}<span><b class="sk-title">Accounts opened Quotation #2417</b><span class="sk-small">Logged · 10:42</span></span></div>
              <div class="sk-card q4s__search sk-in" style="--d:2.9s">
                <div class="q4__bar">{ico("search")}<span class="q4s__q">quotation 2417<span class="q4s__cover"></span></span><span class="q4s__res">1 result · 0.4 s</span></div>
                <div class="q4s__hit sk-lit" style="--dl:4.4s">{tile("file")}<span><b class="sk-title">Quotation #2417 · v4</b><span class="sk-small">Sales · Latest version</span></span></div>
              </div>
            </div>'''

# ------------------------------------------------------------------ the four pairs
PAIRS = [
    dict(n="01", short="Approvals",
         p_title="Approvals wait in four places.",
         p_line="Requests arrive by email, chat, call and in person, and sit until someone chases them.",
         s_title="Every approval is routed and reminded.",
         s_line="Raised once, sent to the right person in order, with an automatic reminder when it stalls.",
         p_scene=decisions, p_speed=1.43, p_end=8.0,
         p_caps=[(0, "Unread for three days."), (1.2, "Seen, no reply."), (2.2, "Agreed on a call, then gone."), (6.0, "Pending, day six.")],
         s_scene=structure, s_speed=1.53, s_end=9.5, s_cls="pp-s1",
         s_caps=[(0, "Raised once."), (2.4, "Routed in order."), (6.0, "Reminder sent automatically."), (9.0, "Approved in one day.")],
         label="A purchase request arrives by email, chat, call and in person and stays pending for six days; then the same request is raised once, routed through four approvers with an automatic reminder, and approved in a day."),
    dict(n="02", short="Approval record",
         p_title="No one can say who approved what.",
         p_line="Decisions made on calls and in passing leave no trace to check later.",
         s_title="Every decision leaves a record.",
         s_line="Each step is logged with a name and a time, and the week's approvals are visible to management.",
         p_scene=q2, p_speed=1.0, p_end=5.6,
         p_caps=[(0, "Who approved the vendor payment in January?"), (2.6, "No record, no reminder, no view.")],
         s_scene=q2s, s_speed=1.0, s_end=6.2,
         s_caps=[(0, "Every step logged."), (3.2, "Visible to management, every week.")],
         label="Someone asks who approved a vendor payment in January, and there is no record, no reminder and no view to check; then every step of a request is logged with a name and a time, and a weekly view shows every request tracked and every decision logged."),
    dict(n="03", short="Versions",
         p_title="Every file has four versions.",
         p_line="Documents live in email, chats, laptops and shared drives, and no one is sure which copy is final.",
         s_title="One place, one version.",
         s_line="Every document in one system, with its history and the latest version marked.",
         p_scene=versions, p_speed=1.05, p_end=5.9,
         p_caps=[(0, "One file, six places."), (4.6, "Four copies. Which one is final?")],
         s_scene=q3s, s_speed=1.0, s_end=6.2,
         s_caps=[(0, "Everything in one place."), (2.8, "One version, always the latest.")],
         label="One quotation splits into four copies across email, chat, a laptop and a shared drive, and no one knows which is final; then the copies move into one document system, and the quotation shows its version history with the latest version marked."),
    dict(n="04", short="Access",
         p_title="Sensitive files are open to anyone, and slow to find.",
         p_line="Pricing and drawings reach people who should not see them, and a search takes minutes.",
         s_title="Access by role, found in seconds.",
         s_line="Each role sees what it should, every opening is logged, and search finds the file at once.",
         p_scene=q4, p_speed=1.0, p_end=5.6,
         p_caps=[(0, "Open to anyone with the link."), (3.0, "Minutes lost on every search.")],
         s_scene=q4s, s_speed=1.0, s_end=6.2,
         s_caps=[(0, "Access by role."), (2.2, "Every opening logged."), (3.6, "Found in seconds.")],
         label="A confidential folder is open to an intern, a vendor, a former employee and anyone with the link, and a search runs for 45 minutes without a result; then the folder is locked by role, every opening is logged, and a search finds the quotation in under a second."),
]

SKEL = '<div class="pp-skel" aria-hidden="true"><i></i><i></i><i></i></div>'

def pair_html(i, p):
    return f'''
        <article class="pair" id="pair-{i + 1}" data-pair="{i + 1}" aria-labelledby="pair-{i + 1}-p">
          <div class="pair__titles">
            <div class="pair__t pair__t--p"><h3 id="pair-{i + 1}-p"><span class="pair__n">{p["n"]}</span>{p["p_title"]}</h3><p>{p["p_line"]}</p></div>
            <span class="pair__arrow" aria-hidden="true">{ico("arrow")}</span>
            <div class="pair__t pair__t--s"><h3>{p["s_title"]}</h3><p>{p["s_line"]}</p></div>
          </div>
          <div class="pair__panels" role="img" aria-label="Illustrative example. {p["label"]}" data-nosnippet>
            <div class="sk-panel pp pp--p" data-speed="{p["p_speed"]}" data-offset="0.4" aria-hidden="true">
              <span class="pp-label">The problem</span>
              <div class="sk-canvas"><div class="sk-art">{p["p_scene"]}
              </div></div>
              {bar(p["p_caps"], p["p_end"])}
            </div>
            <span class="pp-seam" aria-hidden="true"><span class="pp-seam__line"></span><span class="pp-seam__node">{ico("arrow")}</span></span>
            <div class="sk-panel sk-fix pp pp--s {p.get("s_cls", "")}" data-speed="{p["s_speed"]}" data-offset="6.4">
              <span class="pp-label" aria-hidden="true">The solution</span>
              <div class="sk-canvas" aria-hidden="true"><div class="sk-art">{p["s_scene"]}
              </div>{SKEL}</div>
              {bar(p["s_caps"], p["s_end"], before="Solution next")}
            </div>
          </div>
        </article>'''

strip = "".join(f'<a class="pairs__tab" href="#pair-{i + 1}" data-to="{i}"><b>{p["n"]}</b> {p["short"]}<i></i></a>' for i, p in enumerate(PAIRS))
SECTION = f'''<section class="pairs surface-tint" aria-labelledby="pairs-title" data-pairs>
    <div class="container">
      <header class="split-head">
        <h2 id="pairs-title">Problems you may be facing, and how they get solved.</h2>
        <p class="lede">Each one as it happens today, then as it works once the system is in place.</p>
      </header>
    </div>
    <div class="pairs__run">
      <div class="pairs__stage container">
        <nav class="pairs__strip" aria-label="The four problems">{strip}</nav>
        <div class="pairs__deck">{"".join(pair_html(i, p) for i, p in enumerate(PAIRS))}
        </div>
        <button class="story__control pairs__control" type="button" aria-label="Pause scene" data-control="pause">
          <svg data-icon="pause" aria-hidden="true"><use href="#i-pause"/></svg>
          <svg data-icon="play" aria-hidden="true"><use href="#i-play"/></svg>
          <svg data-icon="replay" aria-hidden="true"><use href="#i-replay"/></svg>
        </button>
      </div>
    </div>
  </section>'''

if __name__ == "__main__":
    page = ROOT / "index.html"
    html = page.read_text()
    html, count = re.subn(r'<section class="(?:signs|pairs) surface-tint".*?</section>', lambda m: SECTION, html, count=1, flags=re.S)
    assert count == 1
    page.write_text(html)
    print("§3 injected:", len(SECTION), "bytes")
