/* How we work: motion layer (GSAP 3.13; shares main.js for header, smooth scroll, headings, FAQ, CTA mark).
   Every section's finished frame is the CSS default. This script arms the motion only when motion is allowed:
   §1 the building assembles from its four parts, then explodes apart as you scroll away (spatial, scrubbed)
   §2 the pairing machine: way of working → the system that keeps it, area by area on a clock
   §3–6 sticky area bar · each sign flips to its strong state on a clock · four live scenes looping
   §8 reading list drives a sticky live panel (portal swap, time chart)                                  */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const qs = new URLSearchParams(location.search);
  const hdrH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hdr')) || 76;

  /* own anchors: land below the header and the sticky area bar */
  $$('a[data-own]').forEach((a) => a.addEventListener('click', (e) => {
    const el = $(a.getAttribute('href')); if (!el) return;
    e.preventDefault();
    const y = el.getBoundingClientRect().top + scrollY - (el.closest('.areas') ? hdrH() + 70 : hdrH());
    const lenis = window.SVT?.lenis?.();
    lenis ? lenis.scrollTo(y, { duration: 1.3, easing: (t) => 1 - Math.pow(1 - t, 4) }) : scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    history.replaceState(null, '', a.getAttribute('href'));
  }));

  if (reduce || !window.gsap) return;            // finished page, no motion
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, ScrambleTextPlugin);
  gsap.config({ nullTargetWarn: false });   // shared Home widgets probe for parts this page leaves out

  /* clock helper (D120): plays when enough of `el` is on screen, resets when it has left */
  const onClock = (el, { start, reset, enter = 0.5, leave = 0.04 }) => {
    let on = false;
    new IntersectionObserver(([en]) => {
      const r = en.intersectionRatio;
      if (!on && r >= enter) { on = true; start(); }
      else if (on && r <= leave) { on = false; reset(); }
    }, { threshold: [0, leave, 0.2, enter, 0.8, 1] }).observe(el);
  };
  const roll = (tl, el, to, dur, pos) => { const o = { v: 0 }; tl.fromTo(o, { v: 0 }, { v: to, duration: dur, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString('en-GB'); } }, pos); };
  const typeIn = (tl, el, text, per, pos) => { const o = { n: 0 }; tl.fromTo(o, { n: 0 }, { n: text.length, duration: text.length * per, ease: 'none', onUpdate: () => { el.textContent = text.slice(0, Math.round(o.n)); } }, pos); };

  // review hook for headless checks (rAF barely runs there): ?tick drives the GSAP clock from a timer
  if (qs.has('tick')) setInterval(() => gsap.ticker.tick(), 33);
  document.fonts.ready.then(() => (qs.has('tick') ? setTimeout(init, 50) : requestAnimationFrame(init)));

  function init() {
    hero();
    pair();
    abar();
    shifts();
    scenes();
    stages();
    cards();
    ScrollTrigger.refresh();
    if (qs.has('dbg')) setInterval(() => { document.documentElement.dataset.dbg = JSON.stringify({ y: Math.round(scrollY), tk: [gsap.ticker.frame, +gsap.ticker.time.toFixed(1)], off: $$('section').map((s) => (s.id || s.className.split(' ')[0]) + ':' + Math.round(s.getBoundingClientRect().top + scrollY)).join(' '), ...DBG.reduce((o, [k, f]) => (o[k] = f(), o), {}) }); }, 250);
  }
  const DBG = [];

  /* ================================================================ §1 hero */
  function hero() {
    const bp = $('[data-bp]'); if (!bp) return;
    const L = (k) => $(`[data-ly="${k}"]`, bp);
    const tag = (k) => $(`[data-tag="${k}"]`, bp);
    const lead = (k) => [$(`[data-lead="${k}"]`, bp), $(`[data-lead-dot="${k}"]`, bp)];
    const title = $('[data-hx-title]');

    // title words rise, then the rest
    const split = SplitText.create(title, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
    const tl = gsap.timeline({ delay: 0.15, defaults: { ease: 'expo.out' } });
    tl.from(split.lines, { yPercent: 110, duration: 1.2, stagger: 0.1 }, 0)
      .from('[data-hx-in]', { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 0.5)
      .from(bp, { autoAlpha: 0, y: 30, scale: 0.97, duration: 1.2 }, 0.2);

    // the drawing
    const v = L('v'), s = L('s'), o = L('o'), p = L('p');
    const ground = $('.bp__ground', bp);
    const tags = ['v', 's', 'o', 'p'];
    tags.forEach((k) => gsap.set($('a', tag(k)), { autoAlpha: 0, x: tag(k).classList.contains('bp__tag--l') ? 14 : -14 }));
    tags.forEach((k) => { gsap.set(lead(k)[0], { drawSVG: '0%' }); gsap.set(lead(k)[1], { scale: 0, transformOrigin: '50% 50%' }); });
    const showTag = (k, at) => tl.to(lead(k)[0], { drawSVG: '100%', duration: 0.5, ease: 'power2.inOut' }, at)
      .to(lead(k)[1], { scale: 1, duration: 0.3, ease: 'back.out(3)' }, at + 0.4)
      .to($('a', tag(k)), { autoAlpha: 1, x: 0, duration: 0.6 }, at + 0.25);

    const T = 0.9;   // drawing starts
    tl.from(ground, { drawSVG: '50% 50%', duration: 0.8, ease: 'power2.inOut' }, T - 0.3);
    // Vision: the pen draws the bigger outline, nodes, dimension line, then the line turns to a dashed blueprint
    tl.fromTo($('.vo', v), { drawSVG: '0%', opacity: 1 }, { drawSVG: '100%', duration: 1.1, ease: 'power2.inOut' }, T)
      .from($('.vo-dash', v), { opacity: 0, duration: 0.4 }, T + 1.0)
      .to($('.vo', v), { opacity: 0, duration: 0.4 }, T + 1.05)
      .from($$('.node', v), { scale: 0, transformOrigin: '50% 50%', duration: 0.3, stagger: 0.25, ease: 'back.out(3)' }, T)
      .from($('.dim', v), { drawSVG: '0%', duration: 0.6, ease: 'power2.inOut' }, T + 0.5)
      .from($$('.tick', v), { scaleX: 0, transformOrigin: '50% 50%', duration: 0.2, stagger: 0.05 }, T + 0.6);
    showTag('v', T + 0.9);
    // Structure: columns rise, beams set floor by floor, the brace locks in
    const S = T + 1.4;
    tl.from($$('.col', s), { scaleY: 0, transformOrigin: '50% 100%', duration: 0.7, stagger: 0.07, ease: 'power3.out' }, S)
      .from($$('.beam', s).reverse(), { drawSVG: '0%', duration: 0.35, stagger: 0.05, ease: 'power2.out' }, S + 0.35)
      .from($('.brace', s), { drawSVG: '0%', duration: 0.4, ease: 'power2.inOut' }, S + 0.95);
    showTag('s', S + 0.9);
    // Operations: floors fill bottom to top, windows light, work starts moving
    const O = S + 1.4;
    tl.from($$('.fl', o).reverse(), { opacity: 0, y: 8, duration: 0.3, stagger: 0.06 }, O)
      .from($$('.door, .door__l', o), { opacity: 0, duration: 0.3 }, O + 0.1)
      .from($$('.wn', o), { opacity: 0, duration: 0.2, stagger: { each: 0.008, from: 'end' } }, O + 0.3)
      .from($$('.flow', o), { opacity: 0, duration: 0.3 }, O + 0.8);
    showTag('o', O + 0.6);
    // Presence: the sign goes up and lights, people walk in
    const P = O + 1.3;
    tl.from($$('.post', p), { drawSVG: '0%', duration: 0.3 }, P)
      .from($('.sign', p), { scaleX: 0.2, opacity: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(1.8)' }, P + 0.2)
      .from($$('.sign__t', p), { opacity: 0, duration: 0.3 }, P + 0.55)
      .fromTo($('.sign__glow', p), { opacity: 0 }, { opacity: 1, duration: 0.25, yoyo: true, repeat: 1 }, P + 0.6)
      .to($('.sign__glow', p), { opacity: 0.55, duration: 0.4 }, P + 1.1);
    $$('.ppl', p).forEach((g, i) => tl.from(g, { x: +g.dataset.from, opacity: 0, duration: 1.4, ease: 'power2.out' }, P + 0.4 + i * 0.25));
    showTag('p', P + 0.5);
    tl.call(ambient, null, P + 1.6);

    function ambient() {
      // work moving along the floors
      $$('.flow', o).forEach((c, i) => gsap.fromTo(c, { attr: { cx: 206 } }, { attr: { cx: 434 }, duration: 3.2 + i * 0.4, ease: 'none', repeat: -1, delay: i * 0.7, repeatDelay: 0.4 }));
      // windows switch on and off now and then
      const wins = $$('.wn', o);
      gsap.to({}, { duration: 0.9, repeat: -1, onRepeat: () => { const w = gsap.utils.random(wins); w.classList.toggle('wn--on'); } });
      gsap.to($('.sign__glow', p), { opacity: 0.85, duration: 1.8, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      gsap.to($('.brace', s), { opacity: 0.6, duration: 1.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    }

    // focus one part from its tag
    tags.forEach((k) => {
      const a = $('a', tag(k));
      const on = () => bp.setAttribute('data-focus', k), off = () => bp.removeAttribute('data-focus');
      a.addEventListener('pointerenter', on); a.addEventListener('pointerleave', off);
      a.addEventListener('focus', on); a.addEventListener('blur', off);
    });

    // desktop: pointer tilt + light; the parts drift apart as the hero scrolls away (exploded view)
    gsap.matchMedia().add('(min-width: 960px)', () => {
      const vis = $('.hx__vis');
      gsap.set(vis, { transformPerspective: 1400 });
      let rx, ry;
      if (fine) {
        rx = gsap.quickTo(bp, 'rotationX', { duration: 0.8, ease: 'power3' });
        ry = gsap.quickTo(bp, 'rotationY', { duration: 0.8, ease: 'power3' });
        bp.addEventListener('pointermove', (e) => {
          const r = bp.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          bp.style.setProperty('--mx', `${x * 100}%`); bp.style.setProperty('--my', `${y * 100}%`);
          ry((x - 0.5) * 6); rx((0.5 - y) * 5);
        });
        bp.addEventListener('pointerleave', () => { rx(0); ry(0); });
      }
      const D = { v: -34, p: -70, s: -10, o: 22 };       // svg units at full explode
      const st = ScrollTrigger.create({
        trigger: '.hx', start: 'top top', end: 'bottom top', scrub: 0.6,
        onUpdate: (self) => {
          const k = self.progress, sc = bp.clientWidth / 640;
          gsap.set(v, { y: D.v * k }); gsap.set(p, { y: D.p * k }); gsap.set(s, { y: D.s * k }); gsap.set(o, { y: D.o * k });
          tags.forEach((t) => gsap.set($('a', tag(t)), { y: D[t] * k * sc }));
          gsap.set($('.bp__leads', bp), { opacity: 1 - k * 1.4 });
          gsap.set(vis, { y: -k * 60 });
        },
      });
      return () => st.kill();
    });
  }

  /* ================================================================ §2 the pairing machine */
  function pair() {
    const root = $('[data-pair]'); if (!root) return;
    root.classList.add('is-armed');
    const dz = $$('.dz', root), bz = $$('.bz', root), tabs = $$('[role="tab"]', root);
    const fill = $('[data-pl]', root), node = $('[data-pl-node]', root), use = $('[data-pl-use]', root);
    const ctl = $('[data-pair-ctl]', root);
    const ids = ['vision', 'structure', 'operations', 'presence'];
    let cur = -1, tl = null, playing = false, paused = false;

    const mini = [
      (b, t, at) => {   // Vision: the year fills, quarters tick, teams fill
        const q = $$('.bz-cas__q i', b);
        t.fromTo($('.bz-cas__row em i', b), { scaleX: 0 }, { scaleX: 0.62, duration: 1, ease: 'power2.out' }, at);
        roll(t, $('.bz-cas__row b', b), 62, 1, at); t.call(() => { $('.bz-cas__row b', b).textContent += '%'; }, null, at + 1.01);
        t.fromTo(q, { autoAlpha: 0.2, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 0.3, stagger: 0.15, ease: 'back.out(2)' }, at + 0.3);
        t.fromTo($$('.bz-cas__t em i', b), { scaleX: 0 }, { scaleX: (i, el) => +getComputedStyle(el).getPropertyValue('--v'), duration: 0.8, stagger: 0.15, ease: 'power2.out' }, at + 0.8);
      },
      (b, t, at) => {   // Structure: routed, reminded, recorded
        const n = $$('.n', b), line = $('.bz-chain__line i', b);
        t.call(() => n.forEach((x) => x.classList.remove('is-ok')), null, at)
          .fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 2, ease: 'none' }, at + 0.1)
          .fromTo([$('.bz-rem', b), $('.bz-ok', b)], { autoAlpha: 0, y: 8 }, { autoAlpha: 0, y: 8, duration: 0.01 }, at);
        n.forEach((x, i) => t.call(() => x.classList.add('is-ok'), null, at + 0.1 + i * 0.66 + (i === 3 ? 0.5 : 0)));
        t.to($('.bz-rem', b), { autoAlpha: 1, y: 0, duration: 0.4 }, at + 1.3)
          .to($('.bz-ok', b), { autoAlpha: 1, y: 0, duration: 0.45, ease: 'back.out(2)' }, at + 2.7);
      },
      (b, t, at) => {   // Operations: the order moves step by step
        const tok = $('.bz-flow__tok', b);
        t.fromTo(tok, { left: '12.5%' }, { left: '87.5%', duration: 2.2, ease: 'steps(3)' }, at + 0.1)
          .fromTo(tok, { scale: 0.6 }, { scale: 1, duration: 0.3, ease: 'back.out(3)' }, at);
        $$('.bz-kpi b', b).forEach((el) => roll(t, el, +el.dataset.c, 1.2, at + 0.2));
      },
      (b, t, at) => {   // Presence: searched, found, the enquiry arrives
        typeIn(t, $('[data-type]', b), 'your company', 0.06, at);
        t.fromTo($('.bz-res', b), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5 }, at + 0.95)
          .fromTo($('.bz-toast', b), { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, duration: 0.5, ease: 'back.out(1.8)' }, at + 1.9);
      },
    ];

    const go = (i, auto = true) => {
      tl?.kill();
      const prev = cur; cur = i;
      tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); gsap.set($('i > i', t), { scaleX: k < i && auto ? 1 : 0 }); });
      if (prev !== i) {
        if (prev >= 0) { gsap.to([dz[prev], bz[prev]], { autoAlpha: 0, y: -14, filter: 'blur(6px)', duration: 0.4, ease: 'power2.in', onComplete: function () { this.targets().forEach((el) => el.classList.remove('is-on')); } }); }
        [dz[i], bz[i]].forEach((el) => el.classList.add('is-on'));
      }
      use.setAttribute('href', `#e-${ids[i]}`);
      $$('li', dz[i]).forEach((li) => li.classList.remove('is-t'));
      const t = gsap.timeline({ paused: true });
      t.fromTo(dz[i], { autoAlpha: 0, y: 18, filter: 'blur(6px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.6, ease: 'expo.out' }, 0.15)
        .fromTo(bz[i], { autoAlpha: 0, y: 18, filter: 'blur(6px)' }, { autoAlpha: 0.35, y: 0, filter: 'blur(0px)', duration: 0.6, ease: 'expo.out' }, 0.25);
      $$('li', dz[i]).forEach((li, k) => t.call(() => li.classList.add('is-t'), null, 0.6 + k * 0.35));
      t.fromTo(fill, { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.7, ease: 'power2.inOut' }, 1.5)
        .fromTo(node, { scale: 0.8 }, { scale: 1.12, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out' }, 1.95)
        .to(bz[i], { autoAlpha: 1, duration: 0.4 }, 2.1);
      mini[i](bz[i], t, 2.2);
      t.to({}, { duration: 1.6 });
      t.eventCallback('onUpdate', () => gsap.set($('i > i', tabs[i]), { scaleX: t.progress() }));
      t.eventCallback('onComplete', () => { if (playing && !paused) go((i + 1) % 4); });
      tl = t;
      if (playing && !paused) t.play(); else t.progress(1).pause();
      DBG.pair || (DBG.pair = DBG.push(['pair', () => [cur, playing, paused, +tl.progress().toFixed(2), tl.paused()]]));
    };
    const setCtl = (s) => { ctl.dataset.s = s; ctl.setAttribute('aria-label', s === 'play' ? 'Play' : 'Pause'); };
    tabs.forEach((t, k) => t.addEventListener('click', () => { playing = true; go(k, false); }));
    ctl.addEventListener('click', () => {
      paused = !paused; setCtl(paused ? 'play' : 'pause');
      if (paused) tl?.pause(); else if (tl && tl.progress() < 1) tl.play(); else go((cur + 1) % 4);
    });
    // fresh start on arrival, back to the start once it has left the screen
    onClock(root, {
      enter: 0.45,
      start: () => { playing = true; if (!paused) go(qs.has('pair') ? +qs.get('pair') : 0); },
      reset: () => { playing = false; tl?.kill(); go(0); tl.pause(0); },
    });
    go(0); tl.pause(0); $$('li', dz[0]).forEach((li) => li.classList.remove('is-t'));
  }

  /* ================================================================ area bar */
  function abar() {
    const bar = $('[data-abar]'); if (!bar) return;
    const links = $$('a[data-a]', bar), pill = $('[data-abar-pill]', bar), inner = $('.abar__in', bar);
    let cur = -1;
    const place = (i, instant) => {
      const a = links[i]; if (!a) return;
      gsap.to(pill, { x: a.offsetLeft, width: a.offsetWidth, opacity: 1, duration: instant ? 0 : 0.6, ease: 'expo.out' });
      if (inner.scrollWidth > inner.clientWidth) inner.scrollTo({ left: a.offsetLeft - 40, behavior: 'smooth' });
    };
    const set = (i) => { if (i === cur) return; cur = i; links.forEach((a, k) => a.classList.toggle('is-on', k === i)); place(i, false); };
    $$('[data-area]').forEach((sec, i) => {
      ScrollTrigger.create({
        trigger: sec, start: 'top 50%', end: 'bottom 50%',
        onToggle: (s) => { if (s.isActive) set(i); },
        onUpdate: (s) => links[i].style.setProperty('--p', s.progress.toFixed(3)),
      });
    });
    addEventListener('resize', () => cur >= 0 && place(cur, true));
    gsap.from(bar, { autoAlpha: 0, y: -12, duration: 0.6, scrollTrigger: { trigger: '[data-areas]', start: 'top 70%', once: true } });
  }

  /* ================================================================ signs → strong states */
  function shifts() {
    $$('[data-shift]').forEach((sh) => {
      sh.classList.add('is-armed');
      const rows = $$('li', sh);
      let calls = [];
      const clear = () => { calls.forEach((c) => c.kill()); calls = []; rows.forEach((r) => r.classList.remove('is-flip')); };
      onClock(sh, {
        enter: 0.55,
        start: () => { clear(); rows.forEach((r, i) => calls.push(gsap.delayedCall(0.5 + i * 0.9, () => r.classList.add('is-flip')))); },
        reset: clear,
      });
    });
  }

  /* ================================================================ the four live scenes (endless loops) */
  function scenes() {
    const build = {
      vision(b) {
        const t = gsap.timeline({ repeat: -1, repeatDelay: 0.6 });
        const ring = $('.vs-ring .f', b), pct = $('.vs-ring b', b), q = $$('.vs-q li', b), wk = $$('.vs-wk i', b), link = $('.vs-link path', b), rows = $$('.vs-rows li', b);
        t.fromTo(ring, { strokeDashoffset: 100 }, { strokeDashoffset: 38, duration: 1.6, ease: 'power2.out' }, 0.2);
        roll(t, pct, 62, 1.6, 0.2);
        t.fromTo(q, { autoAlpha: 0.15, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.22, ease: 'back.out(2)' }, 0.5)
          .fromTo(wk, { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left', duration: 0.3, stagger: 0.15 }, 1.3)
          .fromTo(link, { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.7, ease: 'power2.inOut' }, 1.8)
          .fromTo(rows, { autoAlpha: 0, x: -16 }, { autoAlpha: 1, x: 0, duration: 0.45, stagger: 0.18, ease: 'expo.out' }, 2.3)
          .fromTo($$('em i', b), { scaleX: 0 }, { scaleX: (i, el) => +getComputedStyle(el).getPropertyValue('--v'), duration: 1, stagger: 0.18, ease: 'power2.out' }, 2.6)
          .fromTo($$('.vs-rows s', b), { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.35, stagger: 0.18, ease: 'back.out(2.4)' }, 3.4)
          .to({}, { duration: 2.6 })
          .to([rows, q, wk], { autoAlpha: 0.15, duration: 0.4 });
        return t;
      },
      structure(b) {
        const t = gsap.timeline({ repeat: -1, repeatDelay: 0.5 });
        const st = $('[data-ss-st]', b), li = $$('.ss-chain li', b), ok = $$('.ss-ok', b), line = $('.ss-line i', b), wait = $('[data-wait]', b), bell = $('.ss-bell', b), rec = $('.ss-rec', b);
        t.call(() => { st.textContent = 'Pending'; st.classList.add('is-pending'); li.forEach((l) => l.classList.remove('is-now')); wait.textContent = 'Waiting 1 h'; })
          .fromTo($('.ss-req', b), { autoAlpha: 0, y: -12 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'expo.out' }, 0)
          .fromTo(ok, { scale: 0, autoAlpha: 0 }, { scale: 0, autoAlpha: 0, duration: 0.01 }, 0)
          .fromTo(line, { scaleY: 0 }, { scaleY: 0, duration: 0.01 }, 0)
          .fromTo(li, { autoAlpha: 0.35 }, { autoAlpha: 0.35, duration: 0.01 }, 0)
          .fromTo([bell, rec], { autoAlpha: 0, x: 10 }, { autoAlpha: 0, x: 10, duration: 0.01 }, 0);
        const step = (i, at) => {
          t.call(() => { li.forEach((l) => l.classList.remove('is-now')); li[i].classList.add('is-now'); }, null, at)
            .to(li[i], { autoAlpha: 1, duration: 0.3 }, at)
            .to(line, { scaleY: (i + 0.5) / li.length, duration: 0.5, ease: 'power2.inOut' }, at);
        };
        const tick = (i, at) => t.to(ok[i], { scale: 1, autoAlpha: 1, duration: 0.35, ease: 'back.out(3)' }, at);
        step(0, 0.6); tick(0, 1.2);
        step(1, 1.5); tick(1, 2.1);
        step(2, 2.4);
        t.call(() => { wait.textContent = 'Waiting 4 h'; }, null, 3.1)
          .to(bell, { autoAlpha: 1, x: 0, duration: 0.4, ease: 'back.out(2)' }, 3.3)
          .to(bell, { autoAlpha: 0, duration: 0.3 }, 4.4)
          .call(() => { wait.textContent = 'Approved · Tue 09:20'; }, null, 4.5);
        tick(2, 4.5);
        step(3, 4.8); tick(3, 5.4);
        t.to(line, { scaleY: 1, duration: 0.3 }, 5.4)
          .call(() => { st.textContent = 'Approved'; st.classList.remove('is-pending'); li.forEach((l) => l.classList.remove('is-now')); }, null, 5.6)
          .fromTo(st, { scale: 0.7 }, { scale: 1, duration: 0.4, ease: 'back.out(2.6)' }, 5.6)
          .to(rec, { autoAlpha: 1, x: 0, duration: 0.5, ease: 'expo.out' }, 5.9)
          .to({}, { duration: 2.6 });
        return t;
      },
      operations(b) {
        const t = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });
        const names = ['Order', 'Production', 'Dispatch', 'Invoiced'];
        const chips = $$('.so-rows s', b), alert = $('.so-alert', b), v = $$('.so-v li', b);
        const show = (el, k) => { el.textContent = names[k]; el.toggleAttribute('data-on', k === 3); el.classList.toggle('st-p', k > 0 && k < 3); };
        t.call(() => chips.forEach((c) => show(c, +c.dataset.stg - 1)))
          .fromTo($$('.so-kpi span', b), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.1, ease: 'expo.out' }, 0);
        $$('[data-roll]', b).forEach((el) => roll(t, el, +el.dataset.roll, 1.4, 0.1));
        t.fromTo($$('.so-rows li', b), { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: 0.4, stagger: 0.12, ease: 'expo.out' }, 0.4)
          .fromTo(alert, { autoAlpha: 0, y: 8 }, { autoAlpha: 0, y: 8, duration: 0.01 }, 0)
          .fromTo(v, { autoAlpha: 0.3 }, { autoAlpha: 0.3, duration: 0.01 }, 0)
          .call(() => v.forEach((x) => x.classList.remove('is-cur')), null, 0);
        // each order advances one step, one after another
        chips.forEach((c, i) => {
          const at = 1.6 + i * 0.8;
          t.call(() => show(c, +c.dataset.stg), null, at).fromTo(c, { scale: 0.7 }, { scale: 1, duration: 0.35, ease: 'back.out(2.6)' }, at);
        });
        t.to(alert, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'back.out(1.8)' }, 4.2)
          .to(v, { autoAlpha: 1, duration: 0.2, stagger: 0.18 }, 4.8)
          .call(() => v[3].classList.add('is-cur'), null, 5.5)
          .fromTo(v[3], { scale: 0.7 }, { scale: 1, duration: 0.4, ease: 'back.out(2.6)' }, 5.5)
          .to({}, { duration: 2.6 });
        return t;
      },
      presence(b) {
        const t = gsap.timeline({ repeat: -1, repeatDelay: 0.5 });
        const res = $('.sx-res', b), links = $$('.sx-links li', b), enq = $$('.sx-enq li', b), bars = $$('.sx-bars i', b);
        typeIn(t, $('[data-type]', b), 'your company', 0.07, 0.2);
        t.fromTo(res, { autoAlpha: 0, y: 16, scale: 0.98 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, ease: 'expo.out' }, 1.2)
          .fromTo($('.stars', b), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.6, ease: 'power2.out' }, 1.6)
          .fromTo(links, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.1 }, 1.8)
          .fromTo(enq, { autoAlpha: 0, x: 24 }, { autoAlpha: 1, x: 0, duration: 0.45, stagger: 0.55, ease: 'back.out(1.6)' }, 2.4)
          .fromTo(bars, { scaleY: 0 }, { scaleY: 1, duration: 0.8, stagger: 0.55, ease: 'expo.out' }, 2.5)
          .to({}, { duration: 2.6 });
        return t;
      },
    };
    $$('[data-scene]').forEach((sc) => {
      const fn = build[sc.dataset.scene]; if (!fn) return;
      const t = fn(sc); t.pause(0);
      DBG.push([sc.dataset.scene, () => [+t.progress().toFixed(2), t.paused()]]);
      new IntersectionObserver(([en]) => { if (en.isIntersecting) t.play(); else t.pause(); }, { threshold: 0.25 }).observe(sc);
      gsap.from(sc, { y: 50, autoAlpha: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: sc, start: 'top 88%', once: true } });
    });
    // big outcome words drift slower than the page
    $$('.area__word').forEach((w) => gsap.fromTo(w, { yPercent: 30, autoAlpha: 0.2 }, { yPercent: -20, autoAlpha: 1, ease: 'none', scrollTrigger: { trigger: w.closest('.area'), start: 'top bottom', end: 'top 20%', scrub: true } }));
    // area labels and service chips arrive
    $$('.area').forEach((a) => {
      gsap.from($('.area__lab', a), { x: -20, autoAlpha: 0, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: a, start: 'top 75%', once: true } });
      gsap.from($$('.area__do > div', a), { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: $('.area__do', a), start: 'top 88%', once: true } });
      gsap.from($$('.area__svc li', a), { y: 12, autoAlpha: 0, duration: 0.5, stagger: 0.04, ease: 'expo.out', scrollTrigger: { trigger: $('.area__svc', a), start: 'top 92%', once: true } });
    });
  }

  /* ================================================================ §8 stages */
  function stages() {
    const sec = $('[data-stx]'); if (!sec) return;
    const loops = window.SVT?.loops || {};
    const items = $$('.st', sec), uis = $$('.sp__ui', sec);
    const num = $('[data-sp-n]', sec), dots = $$('.sp__dots li', sec), bars = $$('.sp__bars i', sec), time = $('[data-sp-time]', sec);
    const stage = $('.sp__stage', sec);
    const ring = document.createElement('span'); ring.className = 'sp__ring'; stage.appendChild(ring);

    // phone copies: each plays while on screen
    $$('.st__ui', sec).forEach((u) => {
      const fn = loops[u.dataset.loop]; if (!fn) return;
      const t = fn(u); t.pause();
      new IntersectionObserver(([en]) => (en.isIntersecting ? t.play() : t.pause()), { threshold: 0.2 }).observe(u);
    });

    const mm = gsap.matchMedia();
    mm.add('(min-width: 980px)', () => {
      sec.classList.add('is-armed');
      const tls = uis.map((u) => { const f = loops[u.dataset.loop]; const t = f ? f(u) : gsap.timeline(); t.pause(); return t; });
      let cur = -1, inView = false;
      const set = (i) => {
        if (i === cur) return;
        const prev = cur; cur = i;
        items.forEach((it, k) => it.classList.toggle('is-on', k === i));
        dots.forEach((d, k) => d.classList.toggle('is-on', k <= i));
        bars.forEach((b, k) => b.classList.toggle('is-on', k === i));
        gsap.to(time, { duration: 0.6, scrambleText: { text: uis[i].dataset.time, chars: 'lowerCase', speed: 0.6 } });
        // number rolls
        const dir = prev < i ? 1 : -1;
        gsap.timeline().to(num, { yPercent: -60 * dir, autoAlpha: 0, duration: 0.18, ease: 'power2.in' })
          .call(() => { num.textContent = String(i + 1).padStart(2, '0'); })
          .fromTo(num, { yPercent: 60 * dir, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.45, ease: 'expo.out' });
        // portal swap of the live widget (Peakime P3 spirit, our colour)
        if (prev >= 0) {
          tls[prev].pause();
          gsap.to(uis[prev], { autoAlpha: 0, scale: 0.94, filter: 'blur(8px)', duration: 0.4, ease: 'power2.in', onComplete: () => uis[prev].classList.remove('is-on') });
        }
        uis[i].classList.add('is-on');
        gsap.fromTo(uis[i], { clipPath: 'circle(0% at 50% 50%)', autoAlpha: 1, scale: 1.05, filter: 'blur(0px)' },
          { clipPath: 'circle(80% at 50% 50%)', scale: 1, duration: 0.85, delay: prev >= 0 ? 0.15 : 0, ease: 'expo.out', clearProps: 'clipPath' });
        gsap.fromTo(ring, { scale: 0.3, autoAlpha: 0.9 }, { scale: 3.2, autoAlpha: 0, duration: 0.9, ease: 'power2.out' });
        tls[i].restart(); if (!inView) tls[i].pause();
      };
      items.forEach((it, i) => ScrollTrigger.create({ trigger: it, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => { if (s.isActive) set(i); } }));
      const list = $('.stx__list', sec);
      ScrollTrigger.create({ trigger: list, start: 'top 55%', end: 'bottom 55%', onUpdate: (s) => list.style.setProperty('--p', s.progress.toFixed(3)) });
      list.style.setProperty('--p', 0);
      const io = new IntersectionObserver(([en]) => { inView = en.isIntersecting; if (cur >= 0) inView ? tls[cur].play() : tls[cur].pause(); }, { threshold: 0.15 });
      io.observe($('.sp', sec));
      set(qs.has('st') ? +qs.get('st') : 0);
      return () => { sec.classList.remove('is-armed'); io.disconnect(); tls.forEach((t) => t.kill()); };
    });
  }

  /* ================================================================ client cards */
  function cards() {
    const cs = $$('.cwc');
    cs.forEach((c) => c.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', `${e.clientX - r.left}px`); c.style.setProperty('--my', `${e.clientY - r.top}px`); }));
    gsap.from(cs, { y: 80, rotation: (i) => (i - 1) * 2.5, autoAlpha: 0, duration: 1.2, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.cw__grid', start: 'top 85%', once: true } });
    cs.forEach((c) => gsap.fromTo($$('.cwc__areas li.on', c), { scale: 0.85, opacity: 0.35 }, { scale: 1, opacity: 1, duration: 0.5, stagger: 0.12, ease: 'back.out(2)', immediateRender: false, scrollTrigger: { trigger: c, start: 'top 75%', once: true } }));
  }
})();
