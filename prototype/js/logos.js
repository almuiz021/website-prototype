/* §2 "Trusted by" logo loop (D98).
   Endless, seamless loop that eases to a stop and back (never jerks):
   · pauses on mouse hover, on press-and-hold (touch), on keyboard focus (the row
     itself is focusable), and when off screen or the tab is hidden;
   · can be dragged with a mouse or swiped on touch, with momentum, then glides
     back to its normal speed; a drag never triggers a click;
   · reduced motion or no JS: the logos stay still in a centred, wrapping row. */
(function () {
  "use strict";
  var sec = document.querySelector("[data-logos]");
  if (!sec || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var vp = sec.querySelector(".logos__viewport");
  var track = sec.querySelector(".logos__track");
  var originals = Array.prototype.slice.call(track.children);

  var SPEED = 36;           // px per second, leftwards
  var EASE = 4;             // how quickly speed settles towards its target (per second)
  var x = 0, v = -SPEED, setW = 0, raf = 0, lastT = 0;
  var hover = false, focus = false, offscreen = true, held = false, dragging = false;

  sec.classList.add("is-looping");

  /* Copies so the row is always wider than the screen; copies are hidden from screen readers */
  function fill() {
    Array.prototype.slice.call(track.querySelectorAll(".is-clone")).forEach(function (n) { n.remove(); });
    setW = track.scrollWidth;
    var copies = Math.max(1, Math.ceil(vp.clientWidth / setW) + 1);
    for (var c = 0; c < copies; c++) {
      originals.forEach(function (li) {
        var k = li.cloneNode(true);
        k.classList.add("is-clone");
        k.setAttribute("aria-hidden", "true");
        k.querySelectorAll("img").forEach(function (im) { im.alt = ""; });
        k.querySelectorAll("a, button").forEach(function (el) { el.tabIndex = -1; });
        track.appendChild(k);
      });
    }
  }

  function paused() { return hover || focus || held || offscreen || document.hidden; }

  function frame(t) {
    var dt = lastT ? Math.min(0.05, (t - lastT) / 1000) : 0;
    lastT = t;
    if (!dragging) {
      var target = paused() ? 0 : -SPEED;
      v += (target - v) * Math.min(1, dt * EASE);
      x += v * dt;
    }
    if (setW > 0) {
      while (x <= -setW) x += setW;
      while (x > 0) x -= setW;
    }
    track.style.transform = "translate3d(" + x.toFixed(2) + "px,0,0)";
    if (!dragging && paused() && Math.abs(v) < 0.5) { v = 0; raf = 0; lastT = 0; return; }   // fully stopped: sleep
    raf = requestAnimationFrame(frame);
  }
  function wake() { if (!raf) { lastT = 0; raf = requestAnimationFrame(frame); } }

  /* ---------- pause triggers ---------- */
  vp.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { hover = true; wake(); } });
  vp.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") { hover = false; wake(); } });
  sec.addEventListener("focusin", function () { focus = true; wake(); });
  sec.addEventListener("focusout", function (e) { if (!sec.contains(e.relatedTarget)) { focus = false; wake(); } });
  document.addEventListener("visibilitychange", wake);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { offscreen = !en[0].isIntersecting; wake(); }).observe(sec);
  } else { offscreen = false; }

  /* ---------- drag and swipe, with momentum ---------- */
  var startX = 0, startPos = 0, moved = false, samples = [], pid = null;
  vp.addEventListener("pointerdown", function (e) {
    if (e.button !== 0) return;
    pid = e.pointerId; startX = e.clientX; startPos = x; moved = false; samples = [[e.timeStamp, e.clientX]];
    held = true; wake();                       // press and hold pauses (touch has no hover)
  });
  vp.addEventListener("pointermove", function (e) {
    if (e.pointerId !== pid) return;
    var dx = e.clientX - startX;
    if (!dragging && Math.abs(dx) > 6) {
      dragging = moved = true;
      sec.classList.add("is-dragging");
      try { vp.setPointerCapture(pid); } catch (err) {}
      wake();
    }
    if (dragging) {
      x = startPos + dx;
      samples.push([e.timeStamp, e.clientX]);
      if (samples.length > 6) samples.shift();
    }
  });
  function release(e) {
    if (e.pointerId !== pid) return;
    pid = null;
    held = false;
    if (!dragging) return;
    dragging = false;
    sec.classList.remove("is-dragging");
    var a = samples[0], b = samples[samples.length - 1];
    var dtS = (b[0] - a[0]) / 1000;
    v = dtS > 0 ? Math.max(-1500, Math.min(1500, (b[1] - a[1]) / dtS)) : 0;   // fling speed
    wake();
  }
  vp.addEventListener("pointerup", release);
  vp.addEventListener("pointercancel", release);
  vp.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);

  /* ---------- size changes ---------- */
  function refit() { var keep = setW ? x / setW : 0; fill(); x = keep * setW; wake(); }
  if (document.readyState === "complete") refit(); else window.addEventListener("load", refit);
  if ("ResizeObserver" in window) {
    var w = vp.clientWidth;
    new ResizeObserver(function () { if (Math.abs(vp.clientWidth - w) > 1) { w = vp.clientWidth; refit(); } }).observe(vp);
  }
  refit();
})();
