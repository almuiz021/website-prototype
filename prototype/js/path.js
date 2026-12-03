/* §4 How we work, short: filling path (content/home.md §4, D115). One progress value (0 when the
   first dot reaches 70% of the screen, 1 when the last does) fills the line and lights the dots,
   both ways. A card plays once when its dot lights; scrolling back above a dot unlights it and its
   card replays next time. Nothing sticks. No JS / reduced motion: everything finished (default CSS). */
(function () {
  "use strict";
  var sec = document.querySelector("[data-path]");
  if (!sec) return;
  var wp = sec.querySelector(".wp"), line = sec.querySelector(".wp-line");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var stages = Array.prototype.slice.call(sec.querySelectorAll(".wp-stage")).map(function (el) {
    return { el: el, dot: el.querySelector(".wp-dot"), card: el.querySelector(".wp-card"), at: 0, lit: false, onScreen: false };
  });
  var on = false, ticking = false, frozen = null, first = 0, last = 1;

  function centre(el) { var r = el.getBoundingClientRect(); return r.top + r.height / 2 + window.scrollY; }
  function measure() {
    var top = wp.getBoundingClientRect().top + window.scrollY;
    first = centre(stages[0].dot); last = centre(stages[stages.length - 1].dot);
    line.style.setProperty("--top", (first - top) + "px");
    line.style.setProperty("--len", (last - first) + "px");
    stages.forEach(function (s) { s.at = (centre(s.dot) - first) / (last - first); });
  }
  function progress() {
    var y = window.scrollY + window.innerHeight * 0.7;           // the 70% line
    return Math.min(1, Math.max(0, (y - first) / (last - first)));
  }
  function arm(s) {                                               // start frame, paused
    s.card.removeAttribute("data-play"); void s.card.offsetWidth;
    s.card.setAttribute("data-play", ""); s.card.setAttribute("data-paused", "");
  }
  function sync(s) { if (s.lit) s.card.toggleAttribute("data-paused", !s.onScreen || document.hidden); }
  function apply() {
    ticking = false;
    if (!on) return;
    var p = frozen != null ? frozen : progress();
    line.style.setProperty("--p", p.toFixed(4));
    stages.forEach(function (s) {
      var lit = p >= s.at - 0.0005;
      if (lit === s.lit) return;
      s.lit = lit; s.el.classList.toggle("is-lit", lit);
      if (lit) sync(s); else arm(s);
    });
  }
  function start() {
    on = true; sec.classList.add("is-live");
    measure();
    stages.forEach(function (s) { s.lit = false; s.el.classList.remove("is-lit"); arm(s); });
    apply();
  }
  function end() {
    on = false; sec.classList.remove("is-live");
    line.style.removeProperty("--p");
    stages.forEach(function (s) { s.el.classList.add("is-lit"); s.card.removeAttribute("data-play"); s.card.removeAttribute("data-paused"); });
  }

  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { var s = stages.filter(function (x) { return x.card === e.target; })[0]; s.onScreen = e.isIntersecting; sync(s); });
  });
  stages.forEach(function (s) { io.observe(s.card); });
  document.addEventListener("visibilitychange", function () { stages.forEach(sync); });
  window.addEventListener("scroll", function () { if (on && !ticking) { ticking = true; requestAnimationFrame(apply); } }, { passive: true });
  var rt;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { if (on) { measure(); apply(); } }, 150); });
  window.addEventListener("load", function () { if (on) { measure(); apply(); } });
  if (reduce.addEventListener) reduce.addEventListener("change", function () { reduce.matches ? end() : start(); });
  if (reduce.matches) end(); else start();

  /* Review hook: ?path=0.6 scrolls to 60% progress; lit cards show their final frame */
  var hook = new URLSearchParams(location.search).get("path");
  if (hook != null && on) {
    sec.classList.add("no-anim");
    setTimeout(function () {
      measure();
      var p = Math.min(1, Math.max(0, parseFloat(hook) || 0));
      window.scrollTo(0, first + p * (last - first) - window.innerHeight * 0.7);
      frozen = p; apply();
      stages.forEach(function (s) {
        if (!s.lit) return;
        s.card.removeAttribute("data-paused");
        s.card.getAnimations({ subtree: true }).forEach(function (a) { a.finish(); });
      });
    }, 300);
  }
})();
