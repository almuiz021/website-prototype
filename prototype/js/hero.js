/* Home hero sequence (D89, D93), desktop with motion allowed:
   1. the headline holds large and centred for 1.5 s;
   2. it moves and scales into the left column (FLIP);
   3. the eyebrow fades in, the subline slides in from the left, the story panel fades in;
   4. the building story plays (released via "hero:intro-done");
   5. when the story ends, the two buttons grow from their centres.
   The buttons appear earlier the moment the visitor moves on: scrolls, pauses the
   story, or reaches them with the keyboard. Only runs when the head script set
   html.hero-intro; otherwise the final layout is already showing. */
(function () {
  "use strict";
  var root = document.documentElement;
  var hero = document.querySelector("[data-hero]");
  if (!hero || !root.classList.contains("hero-intro")) {
    root.classList.remove("hero-cta-wait");
    document.dispatchEvent(new CustomEvent("hero:intro-done"));
    return;
  }
  root.setAttribute("data-hero-ready", "");

  var HOLD = 1500;          // centred headline stays still after first paint
  var MOVE = 1000;          // move into the column
  var RELEASE = 2100;       // story starts this long after the move begins (panel has faded in)
  var REVEAL_END = 2600;    // reveal animations finished
  var groups = Array.prototype.slice.call(hero.querySelectorAll(".hero__g"));

  /* ---------- buttons ---------- */
  var ctaShown = false;
  function showCta() {
    if (ctaShown) return;
    ctaShown = true;
    root.classList.remove("hero-cta-wait");
    root.classList.add("hero-cta-in");
    window.removeEventListener("scroll", onScroll);
    setTimeout(function () { root.classList.remove("hero-cta-in"); }, 1000);
  }
  function onScroll() { if (window.scrollY > 80) showCta(); }
  window.addEventListener("scroll", onScroll, { passive: true });
  hero.addEventListener("focusin", function (e) { if (e.target.closest(".hero__foot")) showCta(); });
  document.addEventListener("story:end", showCta);
  var control = hero.querySelector(".story__control");
  if (control) control.addEventListener("click", showCta);

  /* ---------- the move ---------- */
  function paintTime() {
    var p = performance.getEntriesByName && performance.getEntriesByName("first-contentful-paint")[0];
    return p ? p.startTime : performance.now();
  }

  function move() {
    var first = groups.map(function (el) { return el.getBoundingClientRect(); });   // centred
    root.classList.remove("hero-intro");
    root.classList.add("hero-reveal");
    var last = groups.map(function (el) { return el.getBoundingClientRect(); });    // in the column
    groups.forEach(function (el, i) {
      var f = first[i], l = last[i];
      el.style.transformOrigin = "0 0";
      el.style.transition = "none";
      el.style.transform = "translate(" + (f.left - l.left) + "px," + (f.top - l.top) + "px) scale(" + (f.height / l.height) + ")";
    });
    void hero.offsetWidth;   // commit the inverted positions
    groups.forEach(function (el) {
      el.style.transition = "transform " + MOVE + "ms cubic-bezier(0.65, 0, 0.35, 1)";
      el.style.transform = "";
    });
    setTimeout(function () {
      groups.forEach(function (el) { el.style.transition = el.style.transform = el.style.transformOrigin = ""; });
    }, MOVE + 50);
    setTimeout(function () { document.dispatchEvent(new CustomEvent("hero:intro-done")); }, RELEASE);
    setTimeout(function () { root.classList.remove("hero-reveal"); }, REVEAL_END);
  }

  var fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  fontsReady.then(function () {
    setTimeout(move, Math.max(300, paintTime() + HOLD - performance.now()));
  });

  // Dropping below desktop width mid-sequence: go straight to the final layout
  window.matchMedia("(min-width: 960px)").addEventListener("change", function (e) {
    if (e.matches) return;
    if (root.classList.contains("hero-intro")) {
      root.classList.remove("hero-intro");
      document.dispatchEvent(new CustomEvent("hero:intro-done"));
    }
    showCta();
  });
})();
