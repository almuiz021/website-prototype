/* How we work: motion layer (GSAP 3.13; shares main.js for header, smooth scroll, headings, FAQ, CTA mark).
   Every section's finished frame is the CSS default. This script arms the motion only when motion is allowed:
   §1 the building assembles from its four parts, then explodes apart as you scroll away (spatial, scrubbed)
   §2 the ring story: four pieces, a blueprint for each, one ring that locks (clock)
   §3–6 sticky area bar · signs flip to strong states · one living form morphs per area (sticky)
   §8 reading list drives a panel where one line redraws itself per stage
   §10 projects filtered by area (FLIP) · §12 the building at night, the door opens on the button      */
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
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, ScrambleTextPlugin, MorphSVGPlugin, MotionPathPlugin);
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
    ringStory();
    abar();
    shifts();
    areasStage();
    stages();
    gallery();
    nightCta();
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

  /* ================================================================ §2 the ring story (clock, D120)
     0 the four pieces drift apart · 1 a dashed blueprint slot is drawn for each · 2 they fly in, light and lock,
     Growth lights at the core · 3 one area, then several, then all four                                         */
  function ringStory() {
    const root = $('[data-ring]'); if (!root) return;
    root.classList.add('is-armed');
    const rp = $$('.rp', root), rs = $$('.rs', root), rsd = $$('.rs-d', root), rg = $$('.rg', root), rl = $$('.rl', root);
    const caps = $$('[data-caps] li', root), segs = $$('[data-seg]', root), ctl = $('[data-ring-ctl]', root);
    const core = $('[data-rc]', root), ticks = $('[data-rticks]', root), halo = $('.r-halo', root), flash = $('.r-flash', root);
    const B = [0, 3.4, 7.2, 11.6], END = 16.4;
    const O = () => ({});
    rp.forEach((p) => gsap.set(p, { svgOrigin: `${p.dataset.ox} ${p.dataset.oy}` }));
    const tl = gsap.timeline({ paused: true });

    // captions: one line per beat
    caps.forEach((c, k) => {
      tl.fromTo(c, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'expo.out' }, B[k] + 0.15);
      if (k < 3) tl.to(c, { autoAlpha: 0, y: -18, duration: 0.35, ease: 'power2.in' }, B[k + 1] - 0.3);
    });
    // beat 0: the pieces, apart and adrift
    rp.forEach((p, k) => {
      const dx = +p.dataset.dx, dy = +p.dataset.dy, rot = +p.dataset.rot;
      tl.fromTo(p, { x: dx * 1.25, y: dy * 1.25, rotation: rot * 1.6, opacity: 0, ...O(p) }, { x: dx, y: dy, rotation: rot, opacity: 1, ...O(p), duration: 1.6, ease: 'expo.out' }, 0.15 + k * 0.12)
        .to(p, { x: dx * 1.04, y: dy * 1.04 + (k % 2 ? 5 : -5), rotation: rot * 0.9, ...O(p), duration: B[2] - 1.9, ease: 'sine.inOut' }, 1.8)
        .fromTo($('.rp__lit', p), { opacity: 0 }, { opacity: 0, duration: 0.01 }, 0);
      tl.fromTo(rl[k], { x: dx, y: dy, opacity: 0 }, { x: dx, y: dy, opacity: 1, duration: 0.8 }, 0.6 + k * 0.12);
    });
    tl.fromTo(rsd, { opacity: 0 }, { opacity: 0, duration: 0.01 }, 0)
      .fromTo(rs, { drawSVG: '0%', opacity: 0 }, { drawSVG: '0%', opacity: 0, duration: 0.01 }, 0)
      .fromTo(rg, { opacity: 0 }, { opacity: 0, duration: 0.01 }, 0)
      .fromTo(core, { opacity: 0, scale: 0.6, svgOrigin: '500 300' }, { opacity: 0, scale: 0.6, svgOrigin: '500 300', duration: 0.01 }, 0)
      .fromTo(halo, { opacity: 0 }, { opacity: 0, duration: 0.01 }, 0)
      .fromTo(ticks, { opacity: 0.25 }, { opacity: 0.25, duration: 0.01 }, 0);
    // beat 1: a blueprint for each piece
    tl.to(rs, { opacity: 1, duration: 0.01 }, B[1])
      .to(rs, { drawSVG: '100%', duration: 1.2, stagger: 0.22, ease: 'power2.inOut' }, B[1] + 0.2)
      .to(rsd, { opacity: 1, duration: 0.5, stagger: 0.22 }, B[1] + 1.2)
      .to(rs, { opacity: 0, duration: 0.5, stagger: 0.22 }, B[1] + 1.4)
      .to(rg, { opacity: 0.9, duration: 0.6, stagger: 0.15 }, B[1] + 1.6)
      .to(rp, { opacity: 0.85, duration: 0.6 }, B[1] + 1.6);
    // beat 2: they move in, light and lock
    rp.forEach((p, k) => {
      const at = B[2] + 0.2 + k * 0.22;
      tl.to(p, { x: 0, y: 0, rotation: 0, opacity: 1, ...O(p), duration: 1.25, ease: 'expo.inOut' }, at)
        .to($('.rp__lit', p), { opacity: 1, duration: 0.45 }, at + 1.0)
        .to(rl[k], { x: 0, y: 0, duration: 1.25, ease: 'expo.inOut' }, at);
    });
    tl.to(rg, { opacity: 0, duration: 0.4 }, B[2] + 0.4)
      .to(rsd, { opacity: 0.2, duration: 0.6 }, B[2] + 1.6)
      .fromTo(flash, { opacity: 0.9, scale: 0.95, svgOrigin: '500 300' }, { opacity: 0, scale: 1.35, svgOrigin: '500 300', duration: 1.1, ease: 'power2.out' }, B[2] + 2.25)
      .to(halo, { opacity: 0.9, duration: 0.8 }, B[2] + 2.2)
      .to(ticks, { opacity: 1, duration: 0.8 }, B[2] + 2.2)
      .to(core, { opacity: 1, scale: 1, svgOrigin: '500 300', duration: 0.9, ease: 'back.out(1.8)' }, B[2] + 2.35)
      .fromTo($('.rc__ring', core), { drawSVG: '0%' }, { drawSVG: '100%', duration: 1, ease: 'power2.inOut' }, B[2] + 2.5);
    // beat 3: one area, several, all four
    const t3 = B[3] + 0.5;
    tl.to([rp[0], rp[2], rp[3], rl[0], rl[2], rl[3]], { opacity: 0.18, duration: 0.5 }, t3)
      .to([rp[2], rl[2]], { opacity: 1, duration: 0.5 }, t3 + 1.5)
      .to([rp[0], rp[3], rl[0], rl[3]], { opacity: 1, duration: 0.5 }, t3 + 3)
      .fromTo(flash, { opacity: 0.7, scale: 0.95, svgOrigin: '500 300' }, { opacity: 0, scale: 1.3, svgOrigin: '500 300', duration: 1, immediateRender: false }, t3 + 3.1)
      .to({}, { duration: END - (t3 + 3.6) });

    gsap.to(ticks, { rotation: 360, svgOrigin: '500 300', duration: 90, repeat: -1, ease: 'none' });
    gsap.to(halo, { opacity: '-=0.25', duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });

    const D = tl.duration();
    tl.eventCallback('onUpdate', () => {
      const t = tl.time();
      segs.forEach((s, k) => { const a = B[k], b = k < 3 ? B[k + 1] : D; s.style.setProperty('--f', gsap.utils.clamp(0, 1, (t - a) / (b - a)).toFixed(3)); });
    });
    const setCtl = (s) => { ctl.dataset.s = s; ctl.setAttribute('aria-label', { pause: 'Pause', play: 'Play', replay: 'Replay' }[s]); };
    tl.eventCallback('onComplete', () => setCtl('replay'));
    ctl.addEventListener('click', () => {
      if (ctl.dataset.s === 'replay') { tl.restart(); setCtl('pause'); }
      else if (tl.paused()) { tl.play(); setCtl('pause'); }
      else { tl.pause(); setCtl('play'); }
    });
    segs.forEach((s, k) => s.addEventListener('click', () => { tl.play(B[k]); setCtl('pause'); }));
    onClock(root, { enter: 0.45, start: () => { tl.restart(); setCtl('pause'); }, reset: () => { tl.pause(0); setCtl('pause'); } });
    tl.pause(0);
    DBG.push(['ring', () => [+tl.time().toFixed(1), tl.paused()]]);
  }

  /* ================================================================ §3–6 the living form beside the areas
     One cyan form morphs per area (north star → decision hub → process loop → lit sign); each has its own quiet loop. */
  function areasStage() {
    const ast = $('[data-ast]'); if (!ast) return;
    const mo = $('[data-mo]', ast), glow = $('[data-mo-glow]', ast), dts = $$('.dt', ast), top = $('[data-dt-top]', ast);
    const word = $('[data-ast-word]', ast), tArea = $('[data-ast-area]', ast), tOut = $('[data-ast-out]', ast), dots = $$('.ast__dots li', ast);
    const shapes = ['#mo-v', '#mo-s', '#mo-o', '#mo-p'];
    const LAB = ['Vision', 'Structure', 'Operations', 'Presence'], OUT = ['Direction', 'Accountability', 'Execution', 'Visibility'];
    let cur = -1, scene = null, amb = [], inView = false;
    const keep = (t) => (amb.push(t), t);

    const scenes = [
      (g) => {   // Vision: the road from today to the year's goal, milestones light as you pass
        const road = $('.rd', g), ms = $$('.ms', g), trav = $('.trav', g), rays = $('.rays', g);
        const at = [0.21, 0.47, 0.72, 0.97];
        ms.forEach((m) => m.classList.remove('is-on'));
        const t = gsap.timeline();
        t.fromTo(road, { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.6, ease: 'power2.inOut' }, 0.2)
          .fromTo(ms, { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.4, stagger: 0.35, ease: 'back.out(3)' }, 0.5)
          .call(() => ms.forEach((m) => m.classList.add('is-on')), null, 1.9)
          .fromTo(rays, { scale: 0.6, opacity: 0, svgOrigin: '350 205' }, { scale: 1, opacity: 1, svgOrigin: '350 205', duration: 0.6, ease: 'back.out(2)' }, 1.6)
          .call(() => {
            keep(gsap.to(rays, { rotation: 45, svgOrigin: '350 205', duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' }));
            keep(gsap.fromTo(trav, { opacity: 1, motionPath: { path: road, align: road, alignOrigin: [0.5, 0.5], start: 0, end: 0 } },
              { motionPath: { path: road, align: road, alignOrigin: [0.5, 0.5], start: 0, end: 1 }, duration: 3.4, ease: 'power1.inOut', repeat: -1, repeatDelay: 0.8,
                onUpdate() { const p = this.progress(); ms.forEach((m, k) => m.classList.toggle('is-on', p >= at[k])); } }));
            keep(gsap.to(glow, { opacity: 0.9, duration: 1.6, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
          }, null, 2.1);
        return t;
      },
      (g) => {   // Structure: every branch gets an owner; a decision climbs to its owner and comes back decided
        const lines = $$('.ln-s', g), nds = $$('.nd', g), own = $$('.own', g), pulse = $('.pulse', g), ok = $('.hub-ok', g), route = $('#ast-route', g);
        const onRoute = [$('[data-nd="b3"]', g), $('[data-nd="m1"]', g)];
        nds.forEach((n) => n.classList.remove('is-on'));
        const t = gsap.timeline();
        t.fromTo(lines, { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.6, stagger: 0.06, ease: 'power2.out' }, 0.3)
          .fromTo($$('.nd__c', g), { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.4, stagger: 0.05, ease: 'back.out(2.5)' }, 0.5)
          .fromTo(own, { opacity: 0, scale: 1.4, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.45, stagger: 0.08, ease: 'expo.out' }, 1.2)
          .fromTo(ok, { scale: 0, transformOrigin: '50% 50%' }, { scale: 0, duration: 0.01 }, 0)
          .call(() => {
            const loop = gsap.timeline({ repeat: -1, repeatDelay: 0.6 });
            loop.call(() => nds.forEach((n) => n.classList.remove('is-on')))
              .set(ok, { scale: 0 })
              .fromTo(pulse, { opacity: 1, motionPath: { path: route, align: route, alignOrigin: [0.5, 0.5], end: 0 } },
                { motionPath: { path: route, align: route, alignOrigin: [0.5, 0.5], start: 0, end: 1 }, duration: 1.6, ease: 'power2.inOut',
                  onUpdate() { const p = this.progress(); onRoute[0].classList.toggle('is-on', p > 0.02); onRoute[1].classList.toggle('is-on', p > 0.42); } })
              .to(ok, { scale: 1, duration: 0.4, ease: 'back.out(3)' })
              .to(pulse, { motionPath: { path: route, align: route, alignOrigin: [0.5, 0.5], start: 1, end: 0 }, duration: 1.2, ease: 'power2.inOut' }, '+=0.5')
              .to(pulse, { opacity: 0, duration: 0.3 });
            keep(loop);
            keep(gsap.to(own, { opacity: 0.45, duration: 1.4, yoyo: true, repeat: -1, stagger: 0.2, ease: 'sine.inOut' }));
          }, null, 2);
        return t;
      },
      (g) => {   // Operations: work moves round one process at an even pace; each station lights as it passes
        const stn = $$('.stn', g), beads = $$('.bead', g), loopP = $('#ast-loop', g);
        const sAt = [0.103, 0.379, 0.655, 0.914];
        const t = gsap.timeline();
        t.fromTo(stn, { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.4, stagger: 0.12, ease: 'back.out(2.6)' }, 0.5)
          .fromTo($$('.svt--big, .dt--o > text', g), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5 }, 0.9)
          .call(() => {
            beads.forEach((b, k) => keep(gsap.fromTo(b, { opacity: 0, motionPath: { path: loopP, align: loopP, alignOrigin: [0.5, 0.5], end: 0 } },
              { opacity: 1, motionPath: { path: loopP, align: loopP, alignOrigin: [0.5, 0.5], start: 0, end: 1 }, duration: 6, ease: 'none', repeat: -1, delay: k,
                onUpdate() { const p = this.progress(); sAt.forEach((s, i) => { if (Math.abs(p - s) < 0.012) stn[i].classList.add('is-on'), gsap.delayedCall(0.35, () => stn[i].classList.remove('is-on')); }); } })));
          }, null, 1);
        return t;
      },
      (g) => {   // Presence: the sign lights, the signal goes out, enquiries arrive from every direction
        const rings = $$('.pr-ring', g), dots = $$('.pr-dot', g), srcs = $$('.pr-src', g), enq = $('.svt--c', g);
        const t = gsap.timeline();
        t.to(top, { opacity: 1, duration: 0.4 }, 0.6)
          .fromTo(srcs, { opacity: 0, scale: 0.6, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.45, stagger: 0.12 }, 0.6)
          .call(() => {
            rings.forEach((r, k) => keep(gsap.fromTo(r, { opacity: 0.7, scale: 1, svgOrigin: '280 300' }, { opacity: 0, scale: 2.1, svgOrigin: '280 300', duration: 3, repeat: -1, delay: k, ease: 'power1.out' })));
            dots.forEach((d, k) => keep(gsap.fromTo(d, { opacity: 0, attr: { cx: d.dataset.x1, cy: d.dataset.y1 } },
              { keyframes: [{ opacity: 1, duration: 0.2 }, { attr: { cx: d.dataset.x2, cy: d.dataset.y2 }, duration: 1.5, ease: 'power2.in' }, { opacity: 0, duration: 0.15 }],
                repeat: -1, repeatDelay: 2.2, delay: k * 0.9,
                onRepeat() { gsap.fromTo(glow, { opacity: 1 }, { opacity: 0.55, duration: 0.8 }); gsap.fromTo(enq, { opacity: 1 }, { opacity: 0.35, duration: 1.2 }); } })));
          }, null, 1);
        return t;
      },
    ];

    const set = (i) => {
      if (i === cur) return;
      const prev = cur; cur = i;
      scene?.kill(); amb.forEach((a) => a.kill()); amb = [];
      dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
      dts.forEach((d, k) => { if (k !== i) gsap.to(d, { opacity: 0, duration: 0.3, overwrite: 'auto' }); });
      if (i !== 3) gsap.to(top, { opacity: 0, duration: 0.2 });
      gsap.to([mo, glow], { morphSVG: shapes[i], duration: prev < 0 ? 0 : 1.15, ease: 'expo.inOut', overwrite: 'auto' });
      gsap.to(glow, { opacity: 0.6, duration: 0.4 });
      gsap.timeline().to([word, tArea, tOut], { yPercent: -40, autoAlpha: 0, duration: 0.22, ease: 'power2.in' })
        .call(() => { word.textContent = OUT[i]; word.style.setProperty('--n', OUT[i].length); tArea.textContent = LAB[i]; tOut.textContent = OUT[i]; })
        .fromTo([word, tArea, tOut], { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.5, stagger: 0.05, ease: 'expo.out' });
      gsap.set(dts[i], { opacity: 1, delay: prev < 0 ? 0 : 0.5 });
      scene = scenes[i](dts[i]);
      if (prev >= 0) scene.delay(0.5);
      if (!inView) { scene.pause(); amb.forEach((a) => a.pause()); }
    };
    $$('[data-area]').forEach((sec, i) => ScrollTrigger.create({ trigger: sec, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => { if (s.isActive) set(i); } }));
    new IntersectionObserver(([en]) => {
      inView = en.isIntersecting;
      [scene, ...amb].forEach((a) => a && (inView ? a.play() : a.pause()));
    }, { threshold: 0.1 }).observe(ast);
    gsap.set(dts, { opacity: 0 });
    set(qs.has('area') ? +qs.get('area') : 0);
    DBG.push(['area', () => cur]);
  }

  /* ================================================================ §8 stages: one line, redrawn per stage */
  const artIn = (g, k, keepFn = () => {}) => {
    const p = $('.ln__p', g), t = gsap.timeline();
    t.set(g, { opacity: 1 })
      .fromTo(p, { drawSVG: '0% 0%' }, { drawSVG: '0% 100%', duration: 1.2, ease: 'power2.inOut' }, 0);
    if (k === 0) {
      t.fromTo($('.ln__a', g), { opacity: 0 }, { opacity: 1, duration: 0.6 }, 1)
        .fromTo($('.ln__dot', g), { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.4, ease: 'back.out(3)' }, 1.2)
        .call(() => keepFn(gsap.to($('.ln__a', g), { opacity: 0.4, duration: 1.4, yoyo: true, repeat: -1, ease: 'sine.inOut' })), null, 1.7);
    } else if (k === 1) {
      t.fromTo($$('.ln__g circle:first-child', g), { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.4, stagger: 0.25, ease: 'back.out(3)' }, 1)
        .call(() => keepFn(gsap.fromTo($$('.ln__rip', g), { scale: 1, opacity: 0.9, transformOrigin: '50% 50%' }, { scale: 3.2, opacity: 0, duration: 1.6, stagger: 0.4, repeat: -1 })), null, 1.8);
    } else if (k === 2) {
      t.fromTo($$('.ln__n', g), { scale: 0, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: 0.4, stagger: 0.25, ease: 'back.out(2.6)' }, 0.8);
    } else if (k === 3) {
      t.fromTo($('.ln__ground', g), { drawSVG: '50% 50%' }, { drawSVG: '0% 100%', duration: 0.6 }, 0)
        .fromTo($$('.ln__f', g), { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.5, stagger: 0.3, ease: 'power3.out' }, 1);
    } else if (k === 4) {
      t.fromTo($('.ln__goal', g), { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.1)
        .fromTo([$('.ln__gl', g), $('.ln__end', g)], { opacity: 0 }, { opacity: 1, duration: 0.4 }, 1.1);
    }
    return t;
  };
  function stages() {
    const sec = $('[data-stx]'); if (!sec) return;
    const items = $$('.st', sec), groups = $$('.sp .ln', sec), pen = $('.sp .pen', sec);
    const num = $('[data-sp-n]', sec), dots = $$('.sp__dots li', sec), bars = $$('.sp__bars i', sec), time = $('[data-sp-time]', sec), cap = $('[data-sp-cap]', sec);

    // phones: each stage draws its own line once
    $$('.st__art', sec).forEach((a, k) => {
      const g = $('.ln', a); gsap.set($('.ln__p', g), { drawSVG: '0%' });
      ScrollTrigger.create({ trigger: a, start: 'top 85%', once: true, onEnter: () => artIn(g, k) });
    });

    gsap.matchMedia().add('(min-width: 980px)', () => {
      sec.classList.add('is-armed');
      let cur = -1, tl = null, amb = [];
      const keep = (t) => amb.push(t);
      gsap.set(groups, { opacity: 0 });
      const set = (i) => {
        if (i === cur) return;
        const prev = cur; cur = i;
        tl?.kill(); amb.forEach((a) => a.kill()); amb = [];
        items.forEach((it, k) => it.classList.toggle('is-on', k === i));
        dots.forEach((d, k) => d.classList.toggle('is-on', k <= i));
        bars.forEach((b, k) => b.classList.toggle('is-on', k === i));
        gsap.to(time, { duration: 0.6, scrambleText: { text: items[i].dataset.time, chars: 'lowerCase', speed: 0.6 } });
        const dir = prev < i ? 1 : -1;
        gsap.timeline().to([num, cap], { yPercent: -60 * dir, autoAlpha: 0, duration: 0.18, ease: 'power2.in' })
          .call(() => { num.textContent = String(i + 1).padStart(2, '0'); cap.textContent = items[i].dataset.cap; })
          .fromTo([num, cap], { yPercent: 60 * dir, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.45, stagger: 0.06, ease: 'expo.out' });
        tl = gsap.timeline();
        if (prev >= 0) {
          const pg = groups[prev];
          tl.to($('.ln__p', pg), { drawSVG: '100% 100%', duration: 0.5, ease: 'power2.in' }, 0)
            .to(pg, { opacity: 0, duration: 0.25 }, 0.3);
        }
        groups.forEach((g, k) => { if (k !== i && k !== prev) gsap.set(g, { opacity: 0 }); });
        const g = groups[i], p = $('.ln__p', g), at = prev >= 0 ? 0.45 : 0;
        tl.add(artIn(g, i, keep), at);
        // the pen rides the tip while the line draws (single-stroke drawings)
        if (i === 2 || i === 4) {
          tl.fromTo(pen, { opacity: 1, motionPath: { path: p, align: p, alignOrigin: [0.5, 0.5], end: 0 } }, { motionPath: { path: p, align: p, alignOrigin: [0.5, 0.5], start: 0, end: 1 }, duration: 1.2, ease: 'power2.inOut' }, at)
            .to(pen, { opacity: i === 4 ? 1 : 0, duration: 0.3 }, at + 1.2);
          if (i === 4) tl.call(() => keep(gsap.fromTo(pen, { motionPath: { path: p, align: p, alignOrigin: [0.5, 0.5], end: 0 } }, { motionPath: { path: p, align: p, alignOrigin: [0.5, 0.5], start: 0, end: 1 }, duration: 2.6, ease: 'power1.inOut', repeat: -1, repeatDelay: 0.6 })), null, at + 1.6);
        } else gsap.set(pen, { opacity: 0 });
      };
      items.forEach((it, i) => ScrollTrigger.create({ trigger: it, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => { if (s.isActive) set(i); } }));
      const list = $('.stx__list', sec);
      ScrollTrigger.create({ trigger: list, start: 'top 55%', end: 'bottom 55%', onUpdate: (s) => list.style.setProperty('--p', s.progress.toFixed(3)) });
      list.style.setProperty('--p', 0);
      set(qs.has('st') ? +qs.get('st') : 0);
      return () => { sec.classList.remove('is-armed'); tl?.kill(); amb.forEach((a) => a.kill()); };
    });
  }

  /* ================================================================ §10 client work: filter by area (FLIP) */
  function gallery() {
    const sec = $('[data-cw]'); if (!sec) return;
    const bar = $('[data-cwf]', sec), btns = $$('button', bar), pill = $('[data-cwf-pill]', bar), cards = $$('[data-pj]', sec);
    const place = (b, instant) => gsap.to(pill, { x: b.offsetLeft, width: b.offsetWidth, y: b.offsetTop - 6, duration: instant ? 0 : 0.55, ease: 'expo.out' });
    place(btns[0], true);
    addEventListener('resize', () => place(btns.find((b) => b.classList.contains('is-on')), true));
    let busy = false;
    const filter = (f) => {
      if (busy) return; busy = true;
      const show = cards.filter((c) => f === 'all' || c.dataset.areas.split(' ').includes(f));
      const hide = cards.filter((c) => !show.includes(c) && !c.classList.contains('is-out'));
      const first = new Map(cards.filter((c) => !c.classList.contains('is-out')).map((c) => [c, c.getBoundingClientRect()]));
      const flip = () => {
        hide.forEach((c) => c.classList.add('is-out'));
        show.forEach((c) => c.classList.remove('is-out'));
        show.forEach((c, k) => {
          const a = first.get(c), b = c.getBoundingClientRect();
          if (a) gsap.fromTo(c, { x: a.left - b.left, y: a.top - b.top }, { x: 0, y: 0, duration: 0.75, ease: 'expo.inOut' });
          else gsap.fromTo(c, { autoAlpha: 0, scale: 0.94, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, x: 0, duration: 0.6, delay: 0.15 + k * 0.05, ease: 'expo.out' });
        });
        ScrollTrigger.refresh();
        setTimeout(() => { busy = false; }, 500);
      };
      if (hide.length) gsap.to(hide, { autoAlpha: 0, scale: 0.92, duration: 0.28, ease: 'power2.in', onComplete: () => { gsap.set(hide, { clearProps: 'all' }); flip(); } });
      else flip();
    };
    btns.forEach((b) => b.addEventListener('click', () => {
      btns.forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
      place(b); filter(b.dataset.f);
    }));
    cards.forEach((c) => {
      const st = $('.pj__stage', c);
      const rx = gsap.quickTo(st, 'rotationX', { duration: 0.6 }), ry = gsap.quickTo(st, 'rotationY', { duration: 0.6 });
      c.addEventListener('pointermove', (e) => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty('--mx', `${x * 100}%`); c.style.setProperty('--my', `${y * 100}%`);
        if (fine) { ry((x - 0.5) * 8); rx((0.5 - y) * 6); }
      });
      c.addEventListener('pointerleave', () => { rx(0); ry(0); });
    });
    gsap.from(cards, { y: 70, autoAlpha: 0, duration: 1.1, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '[data-cw-grid]', start: 'top 85%', once: true } });
    gsap.from(bar, { y: 20, autoAlpha: 0, duration: 0.8, scrollTrigger: { trigger: bar, start: 'top 90%', once: true } });
  }

  /* ================================================================ §12 get started: the building at night, the door opens for you */
  function nightCta() {
    const sec = $('[data-cx]'); if (!sec) return;
    const wins = $$('.nb-win', sec), doorL = $('[data-door-l]', sec), doorR = $('[data-door-r]', sec), walkers = $$('.nb-walk', sec);
    const lines = $$('[data-cx-line]', sec), glow = $('.nb-sign__glow', sec), sign = $('.nb-sign', sec);
    const lit = wins.filter((w, k) => (k * 7) % 10 < 6);
    gsap.set(doorL, { transformOrigin: '0% 50%' }); gsap.set(doorR, { transformOrigin: '100% 50%' });
    let amb = [];
    const start = () => {
      amb.forEach((a) => a.kill()); amb = [];
      wins.forEach((w) => w.classList.remove('on', 'warm'));
      const t = gsap.timeline();
      t.fromTo(lines, { yPercent: 70, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1, stagger: 0.12, ease: 'expo.out' }, 0)
        .fromTo([sign, glow], { opacity: 0 }, { opacity: 1, duration: 0.15, repeat: 4, yoyo: true }, 0.4)
        .to(glow, { opacity: 0.55, duration: 0.4 }, 1.1);
      for (let fl = 0; fl < 7; fl++) t.call(() => lit.filter((w) => +w.dataset.fl === fl).forEach((w) => w.classList.add('on')), null, 0.6 + fl * 0.22);
      t.call(() => {
        amb.push(gsap.to({}, { duration: 1.1, repeat: -1, onRepeat: () => gsap.utils.random(wins).classList.toggle('on') }));
        walkers.forEach((w, k) => amb.push(gsap.fromTo(w, { x: +w.dataset.from, opacity: 0 }, { keyframes: [{ opacity: 1, duration: 0.4 }, { x: 260, duration: 5, ease: 'none' }, { opacity: 0, duration: 0.4 }], repeat: -1, delay: k * 2.1, repeatDelay: 1.2 })));
        amb.push(gsap.to(glow, { opacity: 0.85, duration: 1.8, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
      }, null, 2.4);
    };
    onClock(sec, { enter: 0.3, start, reset: () => { amb.forEach((a) => a.kill()); amb = []; } });
    // the door opens while the reader is on a button
    const open = (on) => {
      gsap.to(sec, { '--open': on ? 1 : 0, duration: on ? 0.9 : 0.6, ease: on ? 'expo.out' : 'power2.inOut', overwrite: 'auto' });
      gsap.to([doorL, doorR], { scaleX: on ? 0.08 : 1, duration: on ? 0.8 : 0.5, ease: on ? 'expo.out' : 'power2.inOut', overwrite: 'auto' });
      if (on) wins.forEach((w, k) => gsap.delayedCall(Math.abs((k % 5) - 2) * 0.06 + (6 - w.dataset.fl) * 0.03, () => w.classList.add('warm')));
      else wins.forEach((w) => w.classList.remove('warm'));
    };
    $$('[data-door]', sec).forEach((b) => {
      b.addEventListener('pointerenter', () => open(true)); b.addEventListener('pointerleave', () => open(false));
      b.addEventListener('focus', () => open(true)); b.addEventListener('blur', () => open(false));
    });
    gsap.fromTo('.cx__vis', { y: 60 }, { y: -10, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom bottom', scrub: true } });
    gsap.from($$('.cx__steps li, .cx .lede, .cx__row', sec), { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.08, scrollTrigger: { trigger: sec, start: 'top 70%', once: true } });
    if (qs.has('door')) open(true);
  }
})();
