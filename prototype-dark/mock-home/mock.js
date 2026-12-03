/* StraViTech mock home: stories that play inside real-looking screens.
   Every section plays on a clock while it is on screen, restarts when the reader comes back,
   can be paused, and lets the reader pick a chapter. No scroll capture, no smooth scrolling.
   Review hooks: ?final=1 shows every story's end state; ?ps=2&hww=3&work=1&why=2 pick the chapter. */
(function () {
  "use strict";
  var root = document.documentElement;
  var Q = new URLSearchParams(location.search);
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FINAL = Q.has("final");
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  gsap.registerPlugin(ScrollTrigger, MorphSVGPlugin);

  /* ---------- review settings: ground (navy / paper) and hero layout (left / center) ---------- */
  var sbtns = $$(".gswitch [data-set]");
  function syncSet() { sbtns.forEach(function (b) { b.setAttribute("aria-pressed", String(root.dataset[b.dataset.set] === b.dataset.val)); }); }
  sbtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var k = b.dataset.set, v = b.dataset.val;
      root.dataset[k] = v; syncSet();
      try { localStorage.setItem("svt-" + k, v); } catch (e) {}
      var q = new URLSearchParams(location.search); q.set(k, v); history.replaceState(null, "", "?" + q);
    });
  });
  syncSet();

  /* ---------- hero background video ----------
     The poster shows at once; the video fades up over it when it can play.
     Reduced motion or data saver: the poster stays. A pause button stops it (loop over 5 s). */
  (function () {
    var hero = $("[data-hero]"), v = $(".hero__video"), btn = $("[data-vctl]"); if (!v) return;
    var saver = navigator.connection && navigator.connection.saveData;
    // buttons appear once the headline has settled (they used to wait for the building story)
    document.addEventListener("hero:intro-done", function () { setTimeout(function () { document.dispatchEvent(new CustomEvent("story:end")); }, 650); });
    if (reduce || saver || Q.has("still")) { hero.classList.add("is-still"); btn.hidden = true; return; }
    v.src = innerWidth <= 800 ? v.dataset.srcSm : v.dataset.srcLg;
    v.addEventListener("playing", function () { hero.classList.add("is-playing"); }, { once: true });
    var userPaused = false;
    function play() { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    play();
    btn.addEventListener("click", function () {
      userPaused = !v.paused;
      userPaused ? v.pause() : play();
      hero.classList.toggle("is-paused", userPaused);
      btn.setAttribute("aria-label", userPaused ? "Play background video" : "Pause background video");
    });
    // save the battery: pause when the hero is off screen or the tab is hidden
    var on = true;
    new IntersectionObserver(function (es) { on = es[0].isIntersecting; if (!on) v.pause(); else if (!userPaused) play(); }).observe(hero);
    document.addEventListener("visibilitychange", function () { if (document.hidden) v.pause(); else if (on && !userPaused) play(); });
  })();

  /* ---------- header ---------- */
  var hdr = $("[data-hdr]");
  function onScroll() { hdr.classList.toggle("is-scrolled", scrollY > 8); }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- small helpers ---------- */
  function typeText(el, text, dur) {
    var o = { n: 0 };
    return gsap.to(o, { n: text.length, duration: dur, ease: "none", onStart: function () { el.textContent = ""; }, onUpdate: function () { el.textContent = text.slice(0, Math.round(o.n)); } });
  }
  function count(el, from, to, dur, fmt) {
    var o = { v: from };
    fmt = fmt || function (v) { return Math.round(v).toLocaleString("en-IN"); };
    return gsap.fromTo(o, { v: from }, { v: to, duration: dur, ease: "power1.out", onUpdate: function () { el.textContent = fmt(o.v); } });
  }
  function makeCursor(host) {
    var c = $("[data-cursor]", host);
    if (!c) { c = $("[data-cursor]").cloneNode(true); host.appendChild(c); }
    return c;
  }
  // position of the centre of el, relative to host (for the pointer)
  function at(el, host, dx, dy) {
    var a = el.getBoundingClientRect(), b = host.getBoundingClientRect();
    return { x: a.left - b.left + a.width * (dx == null ? .5 : dx), y: a.top - b.top + a.height * (dy == null ? .55 : dy) };
  }
  function pointTo(tl, cur, el, host, pos, dur) {
    tl.to(cur, { x: function () { return at(el, host).x; }, y: function () { return at(el, host).y; }, duration: dur || .8, ease: "power2.inOut" }, pos);
  }
  function click(tl, cur, pos) { tl.to(cur, { scale: .82, duration: .09, yoyo: true, repeat: 1, transformOrigin: "0 0" }, pos); }

  /* ---------- the autoplay controller ----------
     items: the panels; tabs: the controls with an <i> progress line; build(i, panel) returns a timeline. */
  function autoplay(sec, opts) {
    var items = opts.items, tabs = opts.tabs, ctl = $("[data-ctl]", sec);
    var snap = items.map(function (it) { return opts.snapshot ? opts.snapshot(it).innerHTML : null; });
    var cur = -1, tl = null, bar = null, paused = false, inView = false, started = false;

    function set(i) {
      items.forEach(function (it, k) { it.classList.toggle("is-on", k === i); });
      tabs.forEach(function (t, k) {
        t.classList.toggle("is-on", k === i); t.classList.toggle("is-done", k < i);
        t.setAttribute("aria-selected", String(k === i));
        var line = $("i", t); if (line) gsap.set(line, { scaleX: k < i ? 1 : 0 });
      });
    }
    function go(i, keepPause) {
      if (tl) tl.kill(); if (bar) bar.kill();
      cur = (i + items.length) % items.length;
      if (opts.snapshot) opts.snapshot(items[cur]).innerHTML = snap[cur];
      set(cur);
      tl = opts.build(cur, items[cur]);
      var hold = opts.hold || 2.4;
      var total = tl.duration() + hold;
      var line = $("i", tabs[cur]);
      if (FINAL || reduce) { tl.progress(1).pause(); if (line) gsap.set(line, { scaleX: 1 }); return; }
      if (Q.has(opts.key + "t")) { tl.seek(+Q.get(opts.key + "t")).pause(); return; }   // review hook: ?pst=3
      bar = gsap.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: total, ease: "none", onComplete: function () { if (inView) go(cur + 1); } });
      if (paused && !keepPause) { paused = false; sec.classList.remove("is-paused"); }
      if (paused) { tl.pause(); bar.pause(); }
    }
    tabs.forEach(function (t, k) {
      t.addEventListener("click", function () { go(k); });
      t.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(k); } });
    });
    if (ctl) ctl.addEventListener("click", function () {
      paused = !paused; sec.classList.toggle("is-paused", paused);
      ctl.setAttribute("aria-label", paused ? "Play" : "Pause");
      if (tl) paused ? tl.pause() : tl.resume();
      if (bar) paused ? bar.pause() : bar.resume();
    });
    var start = +(Q.get(opts.key) || 0);
    if (FINAL || reduce || Q.has(opts.key + "t")) { go(start); return; }
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var was = inView; inView = e.isIntersecting;
        if (inView && !was) { go(started ? 0 : start); started = true; }            // restart on return
        else if (!inView && was) { if (tl) tl.pause(); if (bar) bar.pause(); }
      });
    }, { threshold: .25 }).observe(opts.observe || sec);
    set(start);
  }

  /* ================= 3 problems and solutions ================= */
  (function () {
    var sec = $('[data-auto="ps"]'); if (!sec) return;
    var host = $(".ps__body", sec), chs = $$("[data-ch]", sec);
    var cursor = $("[data-cursor]", host);
    function swap(tl, ch, pos) {
      var today = $(".today", ch), sys = $(".sys", ch);
      tl.add(function () { ch.classList.add("is-sys"); }, pos);
      tl.to(today, { autoAlpha: 0, y: -8, duration: .45, ease: "power2.in" }, "<");
      tl.fromTo(sys, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: .6, ease: "power3.out" }, "<.25");
    }
    var build = [
      function (ch) {             // 1 approvals
        var tl = gsap.timeline(), st = $(".stage", ch);
        tl.from($$(".today .nt", ch), { autoAlpha: 0, y: 14, duration: .5, stagger: .3, ease: "power2.out" })
          .from($(".pend", ch), { autoAlpha: 0, y: 10, duration: .5 }, "-=.1")
          .add(count($("[data-day]", ch), 1, 6, 2, function (v) { return Math.round(v); }))
          .to({}, { duration: .5 });
        swap(tl, ch);
        var rows = $$("[data-r]", ch);
        tl.from(rows, { autoAlpha: 0, x: -10, duration: .4, stagger: .35 }, "+=.15");
        rows.slice(0, 3).forEach(function (r, k) { tl.add(function () { r.classList.add("is-ok"); }, "<+" + (k ? .35 : .2)); });
        tl.set(cursor, { autoAlpha: 1, x: function () { return at(st, host, .92).x; }, y: function () { return at(st, host, .1, .95).y; }, scale: 1 }, "+=.2");
        pointTo(tl, cursor, $("[data-approve]", ch), host, ">", .9);
        click(tl, cursor, ">");
        tl.add(function () {
          var own = $(".own", ch); own.classList.add("is-ok");
          $("[data-own]", ch).textContent = "Approved · Tue 11:05";
          $("[data-st]", ch).innerHTML = '<i class="dot dot--ok"></i><span>Approved</span>';
          $("[data-res]", ch).textContent = "1 day";
        });
        tl.from($("[data-res]", ch), { autoAlpha: 0, duration: .3 }, ">");
        tl.to(cursor, { autoAlpha: 0, duration: .4 }, "+=.8");
        return tl;
      },
      function (ch) {             // 2 record
        var tl = gsap.timeline();
        tl.from($(".srchbox", ch), { autoAlpha: 0, y: 10, duration: .4 })
          .add(typeText($("[data-type2]", ch), "who approved vendor payment january", 1.3))
          .from($(".empty", ch), { autoAlpha: 0, duration: .45 }, "+=.25")
          .from($$(".trio .nt", ch), { autoAlpha: 0, y: 10, duration: .4, stagger: .2 }, "+=.2")
          .to({}, { duration: 1.1 });
        swap(tl, ch);
        tl.from($$("[data-h]", ch), { autoAlpha: 0, x: -10, duration: .35, stagger: .28 }, "+=.1")
          .add(count($("[data-roll]", ch), 0, 42, 1.2), "<")
          .from($$("[data-bars] i", ch), { scaleY: 0, duration: .6, stagger: .1, ease: "power3.out" }, "<.3");
        return tl;
      },
      function (ch) {             // 3 versions
        var tl = gsap.timeline();
        tl.from($$(".today .fl", ch), { autoAlpha: 0, y: 14, duration: .5, stagger: .3 })
          .from($(".ask", ch), { autoAlpha: 0, y: 8, duration: .5 }, "+=.2")
          .to({}, { duration: 1.2 });
        swap(tl, ch);
        var vs = $$("[data-v]", ch).reverse();
        tl.from($$(".docv tbody tr", ch), { autoAlpha: 0, duration: .3, stagger: .12 }, "+=.1")
          .from(vs, { autoAlpha: 0, y: 10, duration: .35, stagger: .3 }, "<")
          .from($(".v4 em", ch), { autoAlpha: 0, x: -6, duration: .35 }, ">")
          .add(count($(".side [data-roll]", ch), 1240, 1284, 1.2), "<-.8");
        return tl;
      },
      function (ch) {             // 4 access
        var tl = gsap.timeline(), host4 = host;
        tl.from($(".share", ch), { autoAlpha: 0, y: 12, duration: .5 })
          .from($$(".share__who li", ch), { autoAlpha: 0, x: -8, duration: .35, stagger: .25 }, "+=.1")
          .from($(".srchbox--slow", ch), { autoAlpha: 0, y: 10, duration: .4 }, "+=.1")
          .add(count($("[data-min]", ch), 12, 45, 1.8, function (v) { return Math.round(v); }))
          .to({}, { duration: .4 });
        swap(tl, ch);
        var cmdk = $("[data-cmdk]", ch);
        tl.from($$("[data-a]", ch), { autoAlpha: 0, duration: .3, stagger: .18 }, "+=.1")
          .fromTo(cmdk, { autoAlpha: 0, y: -8, scale: .98 }, { autoAlpha: 1, y: 0, scale: 1, duration: .35 }, "+=.3")
          .set([$("[data-res4]", ch), $("[data-hit]", ch)], { autoAlpha: 0 }, "<")
          .add(typeText($("[data-typed]", ch), "quotation 2417", 1), ">")
          .to([$("[data-res4]", ch), $("[data-hit]", ch)], { autoAlpha: 1, duration: .3 }, ">");
        tl.set(cursor, { autoAlpha: 1, scale: 1, x: function () { return at(ch, host4, .95).x; }, y: function () { return at(ch, host4, .5, .98).y; } }, ">");
        pointTo(tl, cursor, $("[data-hit]", ch), host4, ">", .8);
        click(tl, cursor, ">");
        tl.to(cmdk, { autoAlpha: 0, y: -6, duration: .3 }, ">.1")
          .from($("[data-log]", ch), { autoAlpha: 0, y: 8, duration: .4 }, ">")
          .to(cursor, { autoAlpha: 0, duration: .4 }, "+=.6");
        return tl;
      }
    ];
    autoplay(sec, {
      key: "ps", items: chs, tabs: $$(".tab", sec), hold: 2.6,
      snapshot: function (it) { return $(".stage", it); },
      build: function (i, ch) {
        ch.classList.remove("is-sys"); gsap.set(cursor, { autoAlpha: 0 });
        return build[i](ch);
      }
    });
  })();

  /* ================= 4 how we work ================= */
  (function () {
    var sec = $('[data-auto="hww"]'); if (!sec) return;
    var stage = $(".hww__stage", sec), ws = $$("[data-w]", sec);
    var cursor = makeCursor(stage);
    var build = [
      function (w) {              // book a time
        var tl = gsap.timeline(), pick = $("[data-pick]", w);
        tl.from($$(".wk__r", w), { autoAlpha: 0, y: 6, duration: .3, stagger: .08 })
          .set(cursor, { autoAlpha: 1, scale: 1, x: function () { return at(w, stage, .2).x; }, y: function () { return at(w, stage, .5, .92).y; } });
        pointTo(tl, cursor, pick, stage, ">.2", 1);
        tl.add(function () { pick.classList.add("is-hov"); }, ">-.1");
        click(tl, cursor, ">.2");
        tl.add(function () { pick.classList.add("is-pick"); $("[data-slot]", w).textContent = "Thu 17 · 11:00"; })
          .fromTo($("[data-conf]", w), { autoAlpha: 0, scale: .92 }, { autoAlpha: 1, scale: 1, duration: .35, ease: "back.out(2)" }, ">.2")
          .to(cursor, { autoAlpha: 0, duration: .4 }, "+=.6");
        gsap.set($("[data-conf]", w), { autoAlpha: 0 });
        return tl;
      },
      function (w) {              // gaps
        var tl = gsap.timeline(), fns = $$(".fn", w), notes = $$("[data-note]", w), n = 0, gn = $("[data-gapn]", w);
        gsap.set(notes, { autoAlpha: 0 });
        tl.to($("[data-run]", w), { scaleX: 1, duration: 4, ease: "none" });
        fns.forEach(function (f, k) {
          tl.add(function () { f.classList.add("is-on"); if (f.classList.contains("g")) { f.classList.add("is-gap"); gsap.to(notes[n], { autoAlpha: 1, x: 0, duration: .35 }); n++; gn.textContent = n; } }, k);
        });
        gsap.set(notes, { x: -8 });
        return tl;
      },
      function (w) {              // plan, sorted by impact
        var tl = gsap.timeline(), ol = $("[data-rank]", w), lis = $$("li", ol), lab = $("[data-sortlab]", w);
        lis.forEach(function (li) { li.style.setProperty("--imp", 0); });
        lis.forEach(function (li, k) {
          tl.to(li, { "--imp": +li.dataset.imp, duration: .7, ease: "power2.out" }, k * .25);
        });
        tl.add(function () { lab.textContent = "Sorting by impact"; }, "+=.4");
        tl.add(function () {
          var first = lis.map(function (li) { return li.getBoundingClientRect().top; });
          lis.slice().sort(function (a, b) { return b.dataset.imp - a.dataset.imp; }).forEach(function (li) { ol.appendChild(li); });
          lis.forEach(function (li, k) { gsap.from(li, { y: first[k] - li.getBoundingClientRect().top, duration: .8, ease: "power3.inOut" }); });
          $$("li", ol).forEach(function (li, k) { $(".rk", li).textContent = k + 1; });
        }, "+=.5");
        tl.add(function () { lab.textContent = "Sorted by impact"; }, "+=.9");
        return tl;
      },
      function (w) {              // go live
        var tl = gsap.timeline(), lis = $$(".golive li", w);
        lis.forEach(function (li, k) {
          tl.to($("em i", li), { scaleX: 1, duration: 1.4 + k * .4, ease: "power1.inOut" }, k * .3)
            .add(function () { var s = $("s", li); s.textContent = "Live"; s.classList.add("is-live"); }, ">");
        });
        tl.from($$(".avs i", w), { autoAlpha: 0, scale: .6, duration: .3, stagger: .12, ease: "back.out(2)" }, ">-.4")
          .fromTo($("[data-tr]", w), { autoAlpha: 0 }, { autoAlpha: 1, duration: .3 }, ">");
        gsap.set($("[data-tr]", w), { autoAlpha: 0 });
        return tl;
      },
      function (w) {              // measure
        var tl = gsap.timeline(), p = $(".prog", w), len = p.getTotalLength(), pt = $(".pt", w);
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(p, { strokeDashoffset: 0, duration: 2.2, ease: "power1.inOut" })
          .add(count($("[data-pct]", w), 0, 78, 2.2), 0)
          .from(pt, { scale: 0, transformOrigin: "50% 50%", duration: .3, ease: "back.out(3)" }, ">-.1");
        return tl;
      }
    ];
    autoplay(sec, {
      key: "hww", items: ws, tabs: $$(".step", sec), hold: 2.8,
      snapshot: function (it) { return it; },
      build: function (i, w) { gsap.set(cursor, { autoAlpha: 0 }); return build[i](w); }
    });
  })();

  /* ================= 5 client work ================= */
  (function () {
    var sec = $('[data-auto="work"]'); if (!sec) return;
    var cases = $$("[data-ch]", sec);
    var build = [
      function (c) {
        var tl = gsap.timeline(), row = $("[data-new]", c);
        tl.from($$("td", row), { autoAlpha: 0, duration: .4 }, 1)
          .add(function () { $("[data-k=open]", c).textContent = 13; $("[data-k=open2]", c).textContent = 13; }, 1)
          .add(function () { $("[data-eng]", c).textContent = "RK"; $("[data-tst]", c).innerHTML = '<i class="dot dot--int"></i>Assigned'; }, 2.6)
          .from($("[data-eng]", c), { scale: .5, duration: .3, ease: "back.out(3)" }, 2.6)
          .add(function () { $("[data-tst]", c).innerHTML = '<i class="dot dot--int"></i>On site'; }, 4.6)
          .to({}, { duration: 1 });
        return tl;
      },
      function (c) {
        var tl = gsap.timeline();
        tl.from($$("[data-new] td", c), { autoAlpha: 0, duration: .4 }, 1.2)
          .add(count($("[data-k=total]", c), 48250, 51150, 1.2), 1.2)
          .from($("[data-spark] i:last-child", c), { scaleY: .6, transformOrigin: "50% 100%", duration: .8 }, 1.2)
          .to({}, { duration: 2 });
        return tl;
      },
      function (c) {
        var tl = gsap.timeline();
        tl.add(typeText($("[data-type]", c), "3 bed, near metro", 1.4), .4)
          .add(function () { $("[data-k=e1]", c).textContent = 7; }, 3)
          .from($("[data-k=e1]", c), { scale: 1.6, duration: .4 }, 3)
          .to($("[data-toast]", c), { autoAlpha: 1, y: 0, duration: .4, ease: "power3.out" }, 3)
          .to({}, { duration: 2.4 });
        return tl;
      },
      function (c) {
        var tl = gsap.timeline(), t = $("[data-scroll]", c), box = t.parentNode;
        tl.to(t, { y: function () { return -(t.offsetHeight - box.offsetHeight + 20); }, duration: 5, ease: "none" }, .6)
          .to({}, { duration: 1 });
        return tl;
      }
    ];
    autoplay(sec, {
      key: "work", items: cases, tabs: $$(".tab", sec), hold: 2,
      snapshot: function (it) { return $(".shot", it); },
      build: function (i, c) {
        gsap.set(cases, { clearProps: "opacity,visibility" });
        gsap.fromTo(c, { autoAlpha: 0 }, { autoAlpha: 1, duration: .5 });
        return build[i](c);
      }
    });
  })();

  /* ================= 6 why: one drawn emblem that changes shape with the reason ================= */
  (function () {
    var sec = $('[data-auto="why"]'); if (!sec) return;
    var emb = $("[data-emb]", sec), groups = $$("[data-eg]", sec);
    var shapes = ["#e-target", "#e-merge", "#e-shield", "#e-chart"];
    autoplay(sec, {
      key: "why", items: groups, tabs: $$(".reason", sec), hold: 4.2,
      build: function (i, g) {
        gsap.set(groups, { autoAlpha: 0 });
        var tl = gsap.timeline();
        tl.to(emb, { morphSVG: shapes[i], duration: 1, ease: "power3.inOut" })
          .fromTo(g, { autoAlpha: 0 }, { autoAlpha: 1, duration: .5 }, .5)
          .from($$("text, circle, path", g), { autoAlpha: 0, duration: .4, stagger: .06 }, .6);
        return tl;
      }
    });
  })();

  /* ================= 8 cta: the StraViTech mark builds itself, then keeps working ================= */
  (function () {
    var box = $("[data-mark]"); if (!box) return;
    var m = $(".mark", box), q = function (s) { return $(s, m); }, qa = function (s) { return $$(s, m); };
    var O = { svgOrigin: "602 512" };
    var traces = qa(".m-trace"), nodes = qa(".m-node"), pixels = qa(".m-pixels rect"), bars = qa(".m-bar");
    gsap.set(traces, { strokeDasharray: "1 1" });
    gsap.set(qa(".m-gear, .m-gear-in, .m-gear-osc, .m-eye, .m-tring, .m-ticks line, .m-bp__c, .m-bp__l"), O);
    var tl = gsap.timeline({ defaults: { ease: "power2.out" }, paused: true });
    tl.fromTo(q(".m-bp"), { autoAlpha: 0 }, { autoAlpha: .5, duration: .6 }, 0)
      .from(qa(".m-bp__c"), Object.assign({ scale: .2, duration: 1, stagger: .05, ease: "expo.out" }, O), 0)
      .from(qa(".m-bp__l"), Object.assign({ scale: 0, duration: .9, stagger: .06 }, O), .1)
      .fromTo(q(".m-ring__sweep"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" }, .5)
      .from(pixels, { x: function () { return gsap.utils.random(-380, -120); }, y: function () { return gsap.utils.random(-220, 220); }, scale: .3, autoAlpha: 0, transformOrigin: "50% 50%", duration: 1.2, stagger: { each: .04, from: "random" }, ease: "expo.out" }, .6)
      .from(q(".m-gearwrap"), { x: 220, autoAlpha: 0, duration: 1.3, ease: "expo.out" }, .7)
      .from(q(".m-gear-in"), Object.assign({ rotation: -120, duration: 1.5, ease: "power3.out" }, O), .7)
      .fromTo(traces, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .9, stagger: .08, ease: "power1.inOut" }, 1.4)
      .from(nodes, { scale: 0, transformOrigin: "50% 50%", duration: .35, stagger: .05, ease: "back.out(3)" }, 1.8)
      .from(qa(".m-tring"), Object.assign({ scale: .3, autoAlpha: 0, duration: .9, stagger: .12, ease: "expo.out" }, O), 1.2)
      .from(qa(".m-ticks line"), Object.assign({ scale: 0, autoAlpha: 0, duration: .6, stagger: .08 }, O), 1.6)
      .from(bars, { scaleY: 0, transformOrigin: "50% 100%", duration: .7, stagger: .1, ease: "expo.out" }, 1.7)
      .from(q(".m-arrow"), { x: -160, y: 150, autoAlpha: 0, duration: .9, ease: "expo.out" }, 2.2)
      .from(q(".m-eye"), Object.assign({ scale: 0, duration: .6, ease: "back.out(2.5)" }, O), 2.6)
      .from(q(".m-split"), { autoAlpha: 0, duration: .3 }, .9)
      .to(q(".m-bp"), { autoAlpha: .1, duration: .8 }, 2.4);
    if (FINAL || reduce) { tl.progress(1); return; }

    var pulses = qa(".m-pulses circle"), route = [traces[0], traces[3], traces[5], traces[6]];
    var lens = route.map(function (p) { return p.getTotalLength(); });
    var gearEl = q(".m-gear"), eyeEl = q(".m-eye"), btn = $("[data-cta-btn]"), sec = $(".cta");
    var alive = false, inView = false, energy = 0, target = 0, spin = 0, clock = 0, last = gsap.ticker.time;
    sec.addEventListener("pointermove", function (e) {
      var r = btn.getBoundingClientRect();
      var dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right), dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
      target = Math.pow(Math.max(0, 1 - Math.hypot(dx, dy) / 340), 1.6);
    });
    sec.addEventListener("pointerleave", function () { target = 0; });
    btn.addEventListener("focus", function () { target = 1; });
    btn.addEventListener("blur", function () { target = 0; });
    gsap.ticker.add(function (time) {
      var dt = Math.min(.05, time - last); last = time;
      if (!inView) return;
      energy += (target - energy) * (target > energy ? .08 : .035);
      spin += dt * (5 + energy * 31);
      gsap.set(gearEl, Object.assign({ rotation: scrollY * .08 + spin }, O));
      if (!alive) return;
      clock += dt * (.7 + energy * 1.4);
      pulses.forEach(function (c, i) {
        var k = (clock / 2.4 + i * .37) % 1.25;
        if (k > 1) { c.style.opacity = 0; return; }
        var p = route[i].getPointAtLength(lens[i] * (1 - k));
        c.setAttribute("cx", p.x); c.setAttribute("cy", p.y);
        c.style.opacity = (Math.sin(Math.PI * k) * .85).toFixed(2);
      });
      gsap.set(eyeEl, Object.assign({ scale: 1 + .06 * Math.sin(clock * 2) + energy * .1 }, O));
    });
    // builds once when the section arrives (plays on its own clock, not tied to scroll position)
    ScrollTrigger.create({ trigger: sec, start: "top 70%", once: true, onEnter: function () { tl.play(); } });
    tl.eventCallback("onComplete", function () { alive = true; });
    new IntersectionObserver(function (es) { inView = es[0].isIntersecting; }).observe(sec);
  })();
})();
