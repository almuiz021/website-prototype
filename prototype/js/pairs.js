/* §3 Problems and solutions: sticky split stage (content/home.md §3, D111).
   Each pair runs on one stage clock (13 s): the problem panel plays from 0.4 s, the hand-over at
   6 s, the solution from 6.4 s, then both hold. Every CSS animation in a pair is paused and set
   from that clock (panel time = (clock − offset) × speed), so Pause / Replay and the review hook
   are exact. Desktop: the pair is chosen by scroll position through the run (sticky stage, iris
   between pairs). Phones: pairs stack; the problem plays when on screen, the solution after it.
   Without JS or with reduced motion: four rows of final frames (the default CSS). */
(function () {
  "use strict";
  var sec = document.querySelector("[data-pairs]");
  if (!sec) return;
  var run = sec.querySelector(".pairs__run");
  var stage = sec.querySelector(".pairs__stage");
  var btn = sec.querySelector(".pairs__control");
  var tabs = Array.prototype.slice.call(sec.querySelectorAll(".pairs__tab"));
  var pairs = Array.prototype.slice.call(sec.querySelectorAll(".pair")).map(function (el) {
    return { el: el, prob: el.querySelector(".pp--p"), sol: el.querySelector(".pp--s"), t: 0, anims: null, state: "idle", seen: 0, solSeen: 0, away: true };
  });
  var desktop = window.matchMedia("(min-width: 960px)");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var LABELS = { pause: "Pause scene", play: "Play scene", replay: "Replay scene" };
  var END = 13000, HAND = 6000;
  var active = null, userPaused = false, frozen = false, sectionOn = false, mode = null;

  function setControl(kind) { btn.setAttribute("data-control", kind); btn.setAttribute("aria-label", LABELS[kind]); }

  function collect(p) {
    p.el.setAttribute("data-play", "");
    var list = [];
    function add(el, speed, offset) {
      el.getAnimations({ subtree: true }).forEach(function (a) { a.pause(); list.push({ a: a, s: speed, o: offset * 1000 }); });
    }
    add(p.prob, +p.prob.getAttribute("data-speed"), +p.prob.getAttribute("data-offset"));
    add(p.sol, +p.sol.getAttribute("data-speed"), +p.sol.getAttribute("data-offset"));
    add(p.el.querySelector(".pp-seam"), 1, 0);
    p.anims = list;
  }
  function apply(p) {
    // clamp at 0: a negative time puts every animation in its "before" phase, even ones already in place
    for (var i = 0; i < p.anims.length; i++) { var g = p.anims[i]; g.a.currentTime = Math.max(0, (p.t - g.o) * g.s); }
  }
  function stopPair(p) { p.el.removeAttribute("data-play"); p.anims = null; p.state = "idle"; }   // final frames
  function start(p) {
    if (active && active !== p) stopPair(active);
    active = p; p.t = 0; p.away = false; userPaused = false;
    collect(p); apply(p); p.state = "play";
    p.sol.querySelector(".sk-bar").appendChild(btn);
    setControl("pause");
  }

  // The clock
  var last = 0;
  function tick(ts) {
    var dt = last ? Math.min(64, ts - last) : 0; last = ts;
    var p = active;
    if (p && p.state === "play" && !userPaused && !frozen && !document.hidden && visible(p)) {
      var nt = p.t + dt;
      // phones: the solution starts only once it is on screen
      if (mode === "stack" && p.t <= HAND && nt > HAND && p.solSeen < 0.4) nt = HAND;
      p.t = Math.min(END, nt); apply(p);
      if (p.t >= END) { p.state = "done"; setControl("replay"); }
    }
    requestAnimationFrame(tick);
  }
  function visible(p) { return mode === "stage" ? sectionOn : (p.seen > 0 || p.solSeen > 0); }

  btn.addEventListener("click", function () {
    var kind = btn.getAttribute("data-control");
    if (kind === "pause") { userPaused = true; setControl("play"); }
    else if (kind === "play") { userPaused = false; frozen = false; setControl("pause"); }
    else if (active) start(active);
  });

  // ---------- Desktop: sticky stage, pair chosen by scroll ----------
  var ticking = false, current = -1, leaveT = null;
  function range() { return run.offsetHeight - stage.offsetHeight; }
  function onScroll() {
    ticking = false;
    if (mode !== "stage" || frozen) return;
    var top = parseFloat(getComputedStyle(stage).top) || 0;
    var q = Math.min(0.9999, Math.max(0, (top - run.getBoundingClientRect().top) / range()));
    var i = Math.floor(q * 4);
    tabs.forEach(function (t, k) { t.classList.toggle("is-active", k === i); });
    tabs[i].style.setProperty("--run", (q * 4 - i).toFixed(3));
    if (i !== current) show(i);
  }
  function show(i) {
    var prev = current; current = i;
    pairs.forEach(function (p, k) { p.el.classList.toggle("is-active", k === i); p.el.classList.remove("is-leaving"); });
    if (prev >= 0) {
      pairs[prev].el.classList.add("is-leaving");
      clearTimeout(leaveT);
      leaveT = setTimeout(function () { pairs[prev].el.classList.remove("is-leaving"); }, 650);
    }
    start(pairs[i]);                                             // a pair always replays from 0 (D96)
  }
  tabs.forEach(function (t, k) {
    t.addEventListener("click", function (e) {
      if (mode !== "stage") return;
      e.preventDefault();
      var top = parseFloat(getComputedStyle(stage).top) || 0;
      window.scrollTo({ top: run.getBoundingClientRect().top + window.scrollY - top + (k / 4) * range() + 2, behavior: "smooth" });
    });
  });

  // ---------- Phones: stacked pairs ----------
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var p = pairs.filter(function (x) { return x.prob === e.target || x.sol === e.target; })[0];
      if (e.target === p.prob) {
        p.seen = e.isIntersecting ? e.intersectionRatio : 0;
        if (mode === "stack" && !frozen && p.seen >= 0.5 && (p !== active || p.away)) start(p);
      } else {
        p.solSeen = e.isIntersecting ? e.intersectionRatio : 0;
      }
      if (!p.seen && !p.solSeen) p.away = true;
    });
  }, { threshold: [0, 0.4, 0.5, 0.75] });
  pairs.forEach(function (p) { io.observe(p.prob); io.observe(p.sol); });
  new IntersectionObserver(function (es) { sectionOn = es[0].isIntersecting; }).observe(run);

  function layout() {
    if (active) stopPair(active);
    active = null; current = -1;
    pairs.forEach(function (p) { p.el.classList.remove("is-active", "is-leaving"); });
    if (reduce.matches) { mode = null; sec.classList.remove("is-stage"); stage.appendChild(btn); return; }
    mode = desktop.matches ? "stage" : "stack";
    sec.classList.toggle("is-stage", mode === "stage");
    stage.appendChild(btn);
    if (mode === "stage") onScroll();
  }
  var hook = new URLSearchParams(location.search).get("pairs");
  if (hook) sec.classList.add("no-anim");                       // hooks show exact frames: no transitions at all
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  if (desktop.addEventListener) { desktop.addEventListener("change", layout); reduce.addEventListener("change", layout); }
  layout();
  requestAnimationFrame(tick);

  /* Review hook: ?pairs=2@9 shows pair 2 frozen at 9 s on the stage clock */
  if (hook && mode) {
    var parts = hook.split("@"), k = Math.min(4, Math.max(1, parseInt(parts[0], 10) || 1)) - 1, at = parseFloat(parts[1] || "0") * 1000;
    setTimeout(function () {
      if (mode === "stage") {
        var top = parseFloat(getComputedStyle(stage).top) || 0;
        window.scrollTo(0, run.getBoundingClientRect().top + window.scrollY - top + ((k + 0.5) / 4) * range());
        onScroll();
      } else {
        pairs[k].el.scrollIntoView({ block: "start" });
        start(pairs[k]);
      }
      frozen = true;
      var p = pairs[k]; if (active !== p) start(p);
      p.t = Math.min(END, at); apply(p);
      setControl("play");
    }, 300);
  }
})();
