#!/usr/bin/env python3
"""Problem-side scene sources reused by Home §3 Problems and solutions (D110): the Decisions and
Versions situation scenes (grey, scene kit D105). Imported by tools/build_pairs.py."""
import pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent

def ico(name):
    return f'<svg class="sk-ico"><use href="#k-{name}"/></svg>'

def tile(name):
    return f'<span class="sk-tile">{ico(name)}</span>'

def head(icon, label, meta=""):
    m = f'<span class="sk-meta">{meta}</span>' if meta else ""
    return f'<div class="sk-head">{tile(icon)}<span class="sk-src">{label}</span>{m}</div>'

def av(initials, dark=False, lg=False):
    cls = "sk-av" + (" sk-av--dark" if dark else "") + (" sk-av--lg" if lg else "")
    return f'<span class="{cls}"><b>{initials}</b></span>'

def roll(values, times, tag="b"):
    """values arrive at times[i] and leave at times[i+1] (the last stays)."""
    out = []
    for i, v in enumerate(values):
        st = f"--a:{times[i]}s" + (f";--b:{times[i+1]}s" if i + 1 < len(values) else "")
        out.append(f'<{tag} style="{st}">{v}</{tag}>')
    return f'<span class="sk-roll">{"".join(out)}</span>'

def track(n):
    segs = "".join('<i class="is-done"></i>' if i < n else ('<i class="is-now"></i>' if i == n else "<i></i>") for i in range(4))
    return f'<span class="sk-track" aria-hidden="true">{segs}</span>'

def bar(n, caption):
    return f'<div class="sk-bar">{track(n)}<p class="sk-caption" aria-hidden="true">{caption}</p></div>'


# ---------------------------------------------------------------- Scene 2 · Decisions
decisions = f'''
            <div class="sq">
              <div class="sk-card sk-back sq__ch sq__ch--mail sk-in" style="--d:0.2s">
                {head("mail", "Email", "Mon 09:12")}
                <div class="sq__row">{av("ST")}<span><b class="sk-title">Stores</b><span class="sk-body">Approval needed: purchase request</span></span></div>
                <span class="sk-chip sq__chip">{roll(["Unread · today", "Unread · 2 days", "Unread · 3 days"], [0.2, 2.6, 5.2])}</span>
              </div>
              <div class="sk-card sk-back sq__ch sq__ch--chat sk-in" style="--d:1.0s">
                {head("chat", "Chat", "Accounts")}
                <div class="sq__bub sq__bub--1"><span class="sk-body">Please approve the vendor payment.</span><span class="sq__seen">Seen 11:02 {ico("ticks")}</span></div>
                <div class="sq__bub sq__bub--2"><span class="sk-body">Any update?</span><span class="sq__seen">Seen 16:40 {ico("ticks")}</span></div>
              </div>
              <div class="sk-card sq__desk sk-in" style="--d:0s">
                {av("OW", dark=True, lg=True)}
                <span class="sk-src">Your desk</span>
                <b class="sq__count">{roll([1, 2, 3, 4], [0.4, 1.2, 2.2, 3.2])}</b>
                <span class="sk-body">Waiting for you</span>
              </div>
              <div class="sk-card sk-back sq__ch sq__ch--call sk-in" style="--d:2.0s">
                {head("phone", "Call", "4 min")}
                <span class="sk-body">Production head · ended</span>
                <span class="sq__said sq__said--call">“Go ahead, approve it.”</span>
                <span class="sk-chip sq__gone sq__gone--call">No record</span>
              </div>
              <div class="sk-card sk-back sq__ch sq__ch--meet sk-in" style="--d:3.0s">
                {head("person", "In person", "Tue")}
                <span class="sk-body">Said in passing</span>
                <span class="sq__said sq__said--meet">“Fine, go ahead.”</span>
                <span class="sk-chip sq__gone sq__gone--meet">No record</span>
              </div>
              <div class="sk-card sq__ticket sk-in" style="--d:0.5s">
                {tile("file")}
                <span class="sq__ticket-t"><b class="sk-title">Purchase request</b><span class="sk-small">Raised by Stores · Mon</span></span>
                <span class="sq__dots">{"".join(f'<i style="--d:{d}s"></i>' for d in [0.6, 2.4, 4.0, 5.6, 6.8, 7.6])}</span>
                <span class="sk-chip sk-chip--solid sq__days">{roll([f"Pending · day {n}" for n in range(1, 7)], [0.6, 2.4, 4.0, 5.6, 6.8, 7.6])}</span>
              </div>
            </div>'''


# ---------------------------------------------------------------- Scene 4 · Versions
files = [  # position on the diamond, source icon, source label, file name, meta
    ("top", "mail", "Email", "Quotation_final.xlsx", "Edited by Sales · Mon", 1.7),
    ("right", "chat", "Chat", "Quotation_FINAL_new.xlsx", "Edited by Accounts · Tue", 2.2),
    ("bottom", "laptop", "Sales laptop", "Quotation_final_v2.xlsx", "Edited by Sales · Wed", 2.7),
    ("left", "folder", "Shared drive", "Quotation final (corrected).pdf", "Edited by Owner · Thu", 3.2),
]
f_cards = "".join(
    f'<div class="sk-card sv__f sv__f--{pos}" style="--d:{t}s">{head(i, src)}'
    f'<b class="sk-title">{name.replace("_", "_<wbr>")}</b><span class="sk-small">{meta}</span></div>'
    for pos, i, src, name, meta, t in files)
versions = f'''
            <div class="sv">
              {f_cards}
              <div class="sk-card sv__origin">{head("file", "Quotation #2417")}<b class="sk-title">Quotation.xlsx</b><span class="sk-small">Created by Sales · Mon</span></div>
              <div class="sv__ask"><span class="sv__q">?</span><span>Which one is final?</span></div>
            </div>'''

