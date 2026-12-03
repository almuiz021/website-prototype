/* Home hero video (right side). Replaces the building story (kept in index-hero-story.html).
   - Desktop intro: the frame appears with the headline move, the video starts when the intro is done.
   - Elsewhere: appears and starts at once.
   - Plays muted on loop; pauses while off screen or in a background tab; resumes on return.
   - Reduced motion: the poster stays, nothing plays.
   - The hero buttons used to wait for the story's end; they now appear just after the video starts. */
(function () {
  "use strict";
  var root = document.documentElement;
  var box = document.querySelector("[data-hero-video]");
  if (!box) return;
  var video = box.querySelector("video");
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var started = false, onScreen = true;

  function markReady() { box.classList.add("is-ready"); }
  if (video.readyState >= 3) markReady();
  else video.addEventListener("canplay", markReady, { once: true });

  function play() {
    if (reduced || !started || !onScreen || document.hidden) return;
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
  }
  function start() {
    if (started) return;
    started = true;
    play();
    setTimeout(function () { document.dispatchEvent(new CustomEvent("story:end")); }, 900);
  }

  // Appear: with the headline move on desktop, at once otherwise
  function show() { requestAnimationFrame(function () { box.classList.add("is-in"); }); }
  if (root.classList.contains("hero-intro")) {
    var mo = new MutationObserver(function () {
      if (!root.classList.contains("hero-intro")) { mo.disconnect(); show(); }
    });
    mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    document.addEventListener("hero:intro-done", start, { once: true });
  } else {
    show();
    start();
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      onScreen = entries[0].isIntersecting;
      if (onScreen) play(); else video.pause();
    }, { threshold: 0.05 }).observe(box);
  }
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) video.pause(); else play();
  });
})();
