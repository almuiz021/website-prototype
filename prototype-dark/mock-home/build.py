"""Assemble mock-home/index.html from template.html + the hero story and CTA mark of the current Home."""
import pathlib, re
here = pathlib.Path(__file__).parent
src = (here.parent / "index.html").read_text().split("\n")
def block(start_pat, end_pat):
    s = next(i for i, l in enumerate(src) if start_pat in l)
    e = next(i for i in range(s, len(src)) if end_pat in src[i])
    return "\n".join(src[s:e + 1])
story = block('<div class="story hero-story"', '</button>') + "\n          </div>"
mark = block('<svg class="mark"', '</svg>\n') if False else None
s = next(i for i, l in enumerate(src) if '<svg class="mark"' in l)
e = next(i for i in range(s, len(src)) if src[i].strip() == '</svg>')
mark = "\n".join(src[s:e + 1])
t = (here / "template.html").read_text()
t = t.replace("<!--HERO_STORY-->", story).replace("<!--CTA_MARK-->", mark)
(here / "index.html").write_text(t)
print("ok", len(t))
