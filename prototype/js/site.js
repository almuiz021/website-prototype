/* Page frame behaviour: header state (G2), Services menu (G3), mobile menu (G4),
   mobile sticky bar (G5). Every link works without this script; it only enhances. */
(function () {
  "use strict";
  var header = document.querySelector(".site-header");
  var hasIO = "IntersectionObserver" in window;

  /* ---------- G2 header compacts after 8 px of scroll ---------- */
  var sentinel = document.querySelector(".scroll-sentinel");
  if (header && sentinel && hasIO) {
    new IntersectionObserver(function (e) {
      header.classList.toggle("is-compact", !e[0].isIntersecting);
    }).observe(sentinel);
  }

  /* ---------- G3 Services menu ---------- */
  var toggle = document.querySelector(".site-nav__toggle");
  var panel = document.getElementById("services-menu");
  if (toggle && panel) {
    var openTimer, closeTimer;
    var hoverZone = [document.querySelector(".site-nav__services"), panel];
    function setOpen(open) {
      clearTimeout(openTimer); clearTimeout(closeTimer);
      toggle.setAttribute("aria-expanded", String(open));
      panel.classList.toggle("is-open", open);
    }
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    hoverZone.forEach(function (z) {
      if (!z) return;
      z.addEventListener("mouseenter", function () {
        clearTimeout(closeTimer);
        openTimer = setTimeout(function () { setOpen(true); }, 120);   // intent delay
      });
      z.addEventListener("mouseleave", function () {
        clearTimeout(openTimer);
        closeTimer = setTimeout(function () { setOpen(false); }, 200);
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && panel.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (!panel.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    });
    panel.addEventListener("focusout", function (e) {
      if (e.relatedTarget && !panel.contains(e.relatedTarget) && e.relatedTarget !== toggle) setOpen(false);
    });
  }

  /* ---------- G4 Mobile menu ---------- */
  var menuBtn = document.querySelector(".menu-button[data-open-menu]");
  var menu = document.getElementById("mobile-menu");
  if (menuBtn && menu) {
    var closeBtn = menu.querySelector("[data-close-menu]");
    menuBtn.setAttribute("role", "button");
    menuBtn.setAttribute("aria-controls", "mobile-menu");
    menuBtn.setAttribute("aria-expanded", "false");
    function openMenu() {
      menu.hidden = false;
      void menu.offsetWidth;
      menu.classList.add("is-open");
      document.body.classList.add("menu-open");
      menuBtn.setAttribute("aria-expanded", "true");
      closeBtn.focus();
    }
    function closeMenu() {
      menu.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.focus();
    }
    menuBtn.addEventListener("click", function (e) { e.preventDefault(); openMenu(); });
    closeBtn.addEventListener("click", closeMenu);
    menu.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeMenu(); return; }
      if (e.key !== "Tab") return;              // keep focus inside while open
      var f = menu.querySelectorAll("a[href], button, summary");
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* ---------- G5 Sticky bar: after the hero, hidden over the CTA band and footer ---------- */
  var bar = document.querySelector(".sticky-bar");
  var hero = document.querySelector("[data-hero]");
  var ends = document.querySelectorAll(".cta-band, .site-footer");
  if (bar && hero && hasIO) {
    var heroVisible = true, endVisible = false;
    var endSeen = new Map();
    function render() { bar.classList.toggle("is-visible", !heroVisible && !endVisible); }
    new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; render(); }).observe(hero);
    var endIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { endSeen.set(en.target, en.isIntersecting); });
      endVisible = Array.from(endSeen.values()).some(Boolean);
      render();
    });
    ends.forEach(function (el) { endIO.observe(el); });
  }
})();

/* Footer service groups: open on desktop, collapsed on phones (ia-spec.md §4) */
(function () {
  var groups = document.querySelectorAll(".footer-group");
  var mq = window.matchMedia("(min-width: 960px)");
  function sync() { groups.forEach(function (g) { g.open = mq.matches; }); }
  sync();
  if (mq.addEventListener) mq.addEventListener("change", sync);
  groups.forEach(function (g) {
    g.addEventListener("toggle", function () { if (mq.matches && !g.open) g.open = true; });
  });
})();
