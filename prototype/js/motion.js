/* StraViTech motion engine (motion-library.md §3, §5).
   1. The in-view switch: [data-motion] elements get [data-live] only while
      ≥35% on screen, the tab is visible, motion is allowed and the page is not printing.
   2. Story controller (M5): ready → playing → ambient | rest, with one
      Pause / Play / Replay button. The finished frame is the default CSS, so
      without this script (or with reduced motion) the reader sees the final picture. */
(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.add("js");

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var printing = false;
  var els = Array.prototype.slice.call(document.querySelectorAll("[data-motion]"));
  var inView = new WeakMap();

  function allowed(el) {
    return !reduce.matches || el.hasAttribute("data-user-play");
  }
  function update(el) {
    var live = !!inView.get(el) && !document.hidden && !printing && allowed(el);
    if (live === el.hasAttribute("data-live")) return;
    el.toggleAttribute("data-live", live);
    el.dispatchEvent(new CustomEvent("motion:live", { detail: live }));
  }
  function updateAll() { els.forEach(update); }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        inView.set(e.target, e.isIntersecting && e.intersectionRatio >= 0.35);
        if (!e.isIntersecting) e.target.dispatchEvent(new CustomEvent("motion:away"));   // fully off screen
        update(e.target);
      });
    }, { threshold: [0, 0.35, 0.6, 1] });
    els.forEach(function (el) { io.observe(el); });
  }
  document.addEventListener("visibilitychange", updateAll);
  if (reduce.addEventListener) reduce.addEventListener("change", updateAll);
  window.addEventListener("beforeprint", function () { printing = true; updateAll(); });
  window.addEventListener("afterprint", function () { printing = false; updateAll(); });

  /* ---------- Story controller ---------- */
  var LABELS = { pause: "Pause story", play: "Play story", replay: "Replay story" };

  /* Stories marked data-wait-intro start only after the hero opening has settled */
  var introDone = !root.classList.contains("hero-intro");
  document.addEventListener("hero:intro-done", function () { introDone = true; });
  setTimeout(function () { if (!introDone) document.dispatchEvent(new CustomEvent("hero:intro-done")); }, 6000);

  function initStory(story) {
    var btn = story.querySelector(".story__control");
    function mayStart() { return introDone || !story.hasAttribute("data-wait-intro"); }
    var wentAway = false;      // the story left the screen completely
    var userStopped = false;   // the reader pressed pause: never restart on their behalf
    var endName = story.getAttribute("data-end") || "k-end";

    function setControl(kind) {
      story.setAttribute("data-control", kind);
      if (btn) btn.setAttribute("aria-label", LABELS[kind]);
    }
    function setState(s) {
      if (s) story.setAttribute("data-state", s);
      else story.removeAttribute("data-state");
    }
    function start() {
      setState("rest");
      void story.offsetWidth;          // restart every CSS animation from 0
      setState("playing");
      story.setAttribute("data-played", "");
      setControl("pause");
    }

    // Review hook: ?seek=6.6 freezes the story at that second (storyboard checks)
    var seek = new URLSearchParams(location.search).get("seek");
    if (seek !== null && !isNaN(parseFloat(seek))) {
      story.style.setProperty("--seek", parseFloat(seek));
      story.setAttribute("data-seek", "");
      setState("paused");
      setControl("play");
      return;
    }

    if (reduce.matches) {
      setControl("play");               // final frame shown; the reader may choose to watch
    } else {
      setState("ready");                // first frame held until the story is in view
      setControl("pause");
    }

    story.addEventListener("motion:live", function (e) {
      if (!e.detail || !mayStart()) return;
      var state = story.getAttribute("data-state");
      if (state === "ready") start();
      // Replay on return (D96): once played, a story that went fully off screen
      // starts again from the beginning when it comes back into view.
      else if (wentAway && !userStopped && story.hasAttribute("data-replay-on-return") && story.hasAttribute("data-played")) start();
      wentAway = false;
    });
    story.addEventListener("motion:away", function () {
      if (story.hasAttribute("data-played")) wentAway = true;
    });
    document.addEventListener("hero:intro-done", function () {
      if (mayStart() && story.hasAttribute("data-live") && story.getAttribute("data-state") === "ready") start();
    });

    story.addEventListener("animationend", function (e) {
      if (e.animationName !== endName) return;
      if (story.getAttribute("data-state") !== "playing") return;
      story.dispatchEvent(new CustomEvent("story:end", { bubbles: true }));
      if (reduce.matches || story.hasAttribute("data-user-play") || !story.hasAttribute("data-ambient")) {
        setState("rest");
        setControl("replay");
      } else {
        setState("ambient");
        setControl("pause");
      }
    });

    if (btn) btn.addEventListener("click", function () {
      var state = story.getAttribute("data-state");
      if (state === "playing") { setState("paused"); setControl("play"); userStopped = true; }
      else if (state === "paused") { setState("playing"); setControl("pause"); userStopped = false; }
      else if (state === "ambient") { setState("rest"); setControl("replay"); userStopped = true; }
      else {
        userStopped = false;
        if (reduce.matches) { story.setAttribute("data-user-play", ""); inView.set(story, true); update(story); }
        start();
      }
    });

    // If the story is already live when it is initialised
    if (mayStart() && story.hasAttribute("data-live") && story.getAttribute("data-state") === "ready") start();
  }
  Array.prototype.forEach.call(document.querySelectorAll(".story[data-motion]"), initStory);
})();
