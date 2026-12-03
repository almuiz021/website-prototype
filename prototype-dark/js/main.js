/* StraViTech dark Home: motion layer (GSAP 3.13 + ScrollTrigger + SplitText + Lenis).
   Every effect starts from the finished HTML; without JS or with reduced motion the page is complete. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  gsap.registerPlugin(ScrollTrigger, SplitText, MorphSVGPlugin, DrawSVGPlugin, MotionPathPlugin, ScrambleTextPlugin, CustomEase);
  gsap.defaults({ ease: 'power3.out' });

  /* ---------- smooth scroll (desktop mouse only) ---------- */
  let lenis = null;
  if (!reduce && fine && window.Lenis) {
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]:not([data-own])').forEach((a) => a.addEventListener('click', (e) => {
      const id = a.getAttribute('href'); if (id.length < 2) return;
      const el = $(id); if (!el) return; e.preventDefault(); lenis.scrollTo(el, { offset: -20 });
    }));
  }

  /* ---------- header, menu, mobile bar ---------- */
  const hdr = $('[data-hdr]');
  let lastY = 0;
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (self) => {
      const y = self.scroll();
      hdr.classList.toggle('is-scrolled', y > 30);
      hdr.classList.toggle('is-hidden', y > lastY && y > 500 && !hdr.classList.contains('menu-open'));
      lastY = y;
    },
  });
  const menuBtn = $('[data-menu]'), mmenu = $('#mmenu');
  menuBtn?.addEventListener('click', () => {
    const open = menuBtn.getAttribute('aria-expanded') !== 'true';
    menuBtn.setAttribute('aria-expanded', String(open));
    mmenu.hidden = !open; hdr.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  const mbar = $('[data-mbar]');
  if (mbar && $('[data-hero]')) ScrollTrigger.create({ trigger: '[data-hero]', start: 'bottom 80%', onEnter: () => mbar.classList.add('is-on'), onLeaveBack: () => mbar.classList.remove('is-on') });

  /* ---------- pointer details ---------- */
  if (fine && !reduce) {
    $$('[data-magnetic]').forEach((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        el.style.setProperty('--bx', `${x}px`); el.style.setProperty('--by', `${y}px`);
        xTo((x - r.width / 2) * 0.22); yTo((y - r.height / 2) * 0.32);
      });
      el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });
  }

  if (reduce) return; // finished page, no motion

  document.fonts.ready.then(init);

  function init() {
    /* ---------- section headings: masked line rise ---------- */
    $$('[data-split]').forEach((el) => {
      if (el.closest('.hero')) return;
      SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.09,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true } }) });
    });
    $$('[data-rise]').forEach((el) => {
      if (el.closest('.hero')) return;
      gsap.from(el, { y: 30, autoAlpha: 0, duration: 1.1, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });
    $$('.eyebrow').forEach((el) => {
      if (el.closest('.hero')) return;
      gsap.from(el, { x: -16, autoAlpha: 0, duration: 0.9, scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
    });

    marquee();
    problems();
    journey();
    cases();
    why();
    faq();
    cta();
    // review hook: ?at=.why&off=0 walks the page down to a section (headless checks)
    const at = new URLSearchParams(location.search).get('at');
    if (at) setTimeout(() => { const el = document.querySelector(at); if (!el) return; const goal = el.getBoundingClientRect().top + scrollY + (+new URLSearchParams(location.search).get('off') || 0); let y = 0;
      (function step() { y = Math.min(goal, y + 300); lenis ? lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y); ScrollTrigger.update(); if (y < goal) setTimeout(step, 30); })(); }, 900);
    ScrollTrigger.refresh();
  }

  /* ---------- 2 marquee: speeds up with scroll, follows its direction ---------- */
  function marquee() {
    const m = $('[data-marquee]'); if (!m) return;
    const track = $('.marquee__track', m);
    const base = track.innerHTML;
    while (track.scrollWidth < m.clientWidth * 2.2) track.insertAdjacentHTML('beforeend', base);
    track.insertAdjacentHTML('beforeend', track.innerHTML);
    $$('li', track).forEach((li, i) => { if (i >= 8) li.setAttribute('aria-hidden', 'true'); });
    let x = 0, dir = -1, vel = 0, hover = 1;
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => { vel = s.getVelocity(); if (Math.abs(vel) > 40) dir = vel > 0 ? -1 : 1; } });
    m.addEventListener('pointerenter', () => gsap.to({}, { duration: 0.6, onUpdate() { hover = 1 - this.progress() * 0.85; } }));
    m.addEventListener('pointerleave', () => gsap.to({}, { duration: 0.6, onUpdate() { hover = 0.15 + this.progress() * 0.85; } }));
    gsap.ticker.add(() => {
      vel *= 0.9;
      const speed = (0.55 + Math.min(Math.abs(vel) / 260, 8)) * hover;
      x += dir * speed;
      const half = track.scrollWidth / 2;
      if (x <= -half) x += half; if (x > 0) x -= half;
      track.style.transform = `translate3d(${x}px,0,0)`;
    });
  }

  /* ---------- helpers for scenes ---------- */
  const steps = (tl, el, arr, dur, pos) => {
    if (!el) return; const o = { v: 0 }; el.textContent = arr[0];
    tl.to(o, { v: arr.length - 1, duration: dur, ease: 'none', onUpdate: () => { el.textContent = arr[Math.round(o.v)]; } }, pos);
  };
  const roll = (tl, el, to, dur, pos, fmt = (n) => n.toLocaleString('en-GB')) => {
    if (!el) return; const o = { v: 0 }; el.textContent = fmt(0);
    tl.to(o, { v: to, duration: dur, ease: 'power2.out', onUpdate: () => { el.textContent = fmt(Math.round(o.v)); } }, pos);
  };
  const pop = { y: 22, autoAlpha: 0, scale: 0.96, duration: 0.5, ease: 'back.out(1.6)' };

  /* scene builders: each returns a timeline (problem, then solution) */
  const scenes = [
    { // 01 approvals
      p(ch) { const s = $('.sc-p1', ch), tl = gsap.timeline();
        tl.from($$('.mk--ch', s), { ...pop, stagger: 0.18 })
          .from($('.desk', s), { scale: 0.7, autoAlpha: 0, duration: 0.5, ease: 'back.out(1.8)' }, 0.2)
          .from($('.ticket', s), { y: 20, autoAlpha: 0, duration: 0.4 }, 0.5);
        steps(tl, $('[data-age]', s), ['Unread · today', 'Unread · 1 day', 'Unread · 2 days', 'Unread · 3 days'], 1.4, 0.6);
        steps(tl, $('.desk b', s), ['1', '2', '3', '4'], 1.4, 0.6);
        tl.from($$('.ticket .dots i', s), { opacity: 0.15, duration: 0.2, stagger: 0.22 }, 0.7);
        steps(tl, $('.ticket .chip', s), ['Pending · day 1', 'Pending · day 2', 'Pending · day 3', 'Pending · day 4', 'Pending · day 5', 'Pending · day 6'], 1.3, 0.7);
        tl.to($$('.fade', s), { autoAlpha: 0.25, filter: 'blur(4px)', duration: 0.6, stagger: 0.2 }, 1.2);
        return tl; },
      s(ch) { const s = $('.sc-s1', ch), tl = gsap.timeline();
        tl.from($('.req', s), { ...pop })
          .from($('.route', s), { ...pop }, 0.2)
          .from($('.chain__line i', s), { scaleX: 0, duration: 1.4, ease: 'none' }, 0.5)
          .from($$('.node', s), { autoAlpha: 0.25, scale: 0.85, duration: 0.3, stagger: 0.35 }, 0.5)
          .from($('.rem', s), { autoAlpha: 0, x: -14, duration: 0.4 }, 1.3)
          .from($('[data-done]', s), { autoAlpha: 0, scale: 0.8, duration: 0.4, ease: 'back.out(2)' }, 1.8);
        return tl; },
    },
    { // 02 record
      p(ch) { const s = $('.sc-p2', ch), tl = gsap.timeline();
        tl.from($('.q', s), { ...pop }).from($$('.trio .mk', s), { ...pop, stagger: 0.25 }, 0.4)
          .to($$('.trio .mk', s), { opacity: 0.45, duration: 0.5 }, 1.5);
        return tl; },
      s(ch) { const s = $('.sc-s2', ch), tl = gsap.timeline();
        tl.from($('.hist', s), { ...pop }).from($$('.hist li', s), { x: -12, autoAlpha: 0, duration: 0.3, stagger: 0.2 }, 0.2)
          .from($('.week', s), { ...pop }, 0.9);
        const dd = $$('.week dd', s);
        roll(tl, dd[0], 42, 0.8, 1.1, (n) => `${n} / 42`); roll(tl, dd[1], 42, 0.8, 1.2, (n) => `${n} / 42`); roll(tl, dd[2], 5, 0.6, 1.3, String);
        return tl; },
    },
    { // 03 versions
      p(ch) { const s = $('.sc-p3', ch), tl = gsap.timeline();
        tl.from($$('.file', s), { x: (i) => [120, -120, 120, -120][i], y: (i) => [80, 70, -80, -70][i], scale: 0.4, rotation: 0, autoAlpha: 0, duration: 0.7, stagger: 0.18, ease: 'expo.out' })
          .from($('.ask', s), { scale: 0.6, autoAlpha: 0, duration: 0.5, ease: 'back.out(2)' }, 1.0);
        return tl; },
      s(ch) { const s = $('.sc-s3', ch), tl = gsap.timeline();
        tl.from($('.hub', s), { ...pop });
        roll(tl, $('[data-roll]', s), 1284, 1, 0.2);
        tl.from($('.ver', s), { ...pop }, 0.5).from($('.rail__line i', s), { scaleX: 0, duration: 1, ease: 'none' }, 0.8)
          .from($$('.v', s), { autoAlpha: 0, y: 8, duration: 0.25, stagger: 0.25 }, 0.8)
          .from($('.ver .chip', s), { autoAlpha: 0, scale: 0.8, duration: 0.4, ease: 'back.out(2)' }, 1.8);
        return tl; },
    },
    { // 04 access
      p(ch) { const s = $('.sc-p4', ch), tl = gsap.timeline();
        tl.from($('.conf', s), { ...pop }).from($$('.eyes span', s), { autoAlpha: 0, scale: 0.6, duration: 0.3, stagger: 0.18, ease: 'back.out(2)' }, 0.4)
          .from($('.srch', s), { ...pop }, 1.0)
          .from($('.timer .t', s), { strokeDashoffset: 94.25, duration: 1, ease: 'none' }, 1.2);
        roll(tl, $('.timer b', s), 45, 1, 1.2, String);
        return tl; },
      s(ch) { const s = $('.sc-s4', ch), tl = gsap.timeline();
        tl.from($('.lockd', s), { ...pop }).from($$('.roles span', s), { autoAlpha: 0, scale: 0.7, duration: 0.25, stagger: 0.15 }, 0.3)
          .from($('.logl', s), { x: 30, autoAlpha: 0, duration: 0.4 }, 0.9)
          .from($('.srch2', s), { ...pop }, 1.2)
          .from($('.typed', s), { clipPath: 'inset(0 100% 0 0)', duration: 0.6, ease: 'steps(14)' }, 1.4)
          .from($('.res', s), { autoAlpha: 0, duration: 0.2 }, 2.0)
          .from($('.hit', s), { y: 12, autoAlpha: 0, duration: 0.4 }, 2.1);
        return tl; },
    },
  ];

  const waitCard = (ch) => {
    const pane = $('.pane--s', ch);
    const w = document.createElement('div');
    w.className = 'pane__wait'; w.setAttribute('aria-hidden', 'true');
    w.innerHTML = '<span class="pw__ring"></span><b>Solution next</b><small>Right after the problem</small>';
    pane.appendChild(w); return w;
  };

  /* Autoplay on a clock, never on scroll (founder, 2026-12-01): a reader who scrolls fast or slow
     still sees the story at the right pace. Plays when the stage is well in view, restarts from the
     beginning every time it leaves the screen, holds the final frame when finished. */
  const autoplay = (el, tl, { onTick, enter = 0.55, leave = 0.12, btn } = {}) => {
    let state = 'idle';                       // idle → playing ⇄ paused → done
    const setBtn = (s) => { if (!btn) return; btn.dataset.s = s; btn.setAttribute('aria-label', { pause: 'Pause', play: 'Play', replay: 'Replay' }[s]); };
    tl.eventCallback('onUpdate', () => onTick && onTick(tl.time()));
    tl.eventCallback('onComplete', () => { state = 'done'; setBtn('replay'); });
    const reset = () => { tl.pause(0); state = 'idle'; setBtn('pause'); onTick && onTick(0); };
    const play = (from = 0) => { tl.play(from); state = 'playing'; setBtn('pause'); };
    const io = new IntersectionObserver(([en]) => {
      const r = en.intersectionRatio;
      if (r >= enter && state === 'idle') play(0);
      else if (r < leave && state !== 'idle') reset();
    }, { threshold: [0, leave, 0.3, enter, 0.8, 1] });
    io.observe(el);
    btn?.addEventListener('click', () => {
      if (state === 'playing') { tl.pause(); state = 'paused'; setBtn('play'); }
      else if (state === 'paused') { tl.play(); state = 'playing'; setBtn('pause'); }
      else play(0);
    });
    document.addEventListener('visibilitychange', () => { if (state !== 'playing') return; document.hidden ? tl.pause() : tl.play(); });
    reset();
    return { seek: (t) => play(t), kill: () => { io.disconnect(); reset(); } };
  };

  /* ---------- 4 problems and solutions ---------- */
  function problems() {
    const sec = $('.ps'); if (!sec) return; const chs = $$('[data-ch]', sec);
    const mm = gsap.matchMedia();
    const PACE = 0.5;                                // scene timelines were written at 2x; play them at half speed

    mm.add('(min-width: 980px)', () => {
      sec.classList.add('is-pinned');
      const strip = $$('.ps__strip li', sec), bar = $('.ps__bar', sec), phase = $$('[data-phase]', sec);
      const tl = gsap.timeline({ paused: true });
      const marks = [];
      chs.forEach((ch, i) => {
        const start = tl.duration();
        if (i > 0) tl.fromTo(ch, { clipPath: 'circle(0% at 50% 58%)' }, { clipPath: 'circle(150% at 50% 58%)', duration: 0.55, ease: 'power2.inOut' }, start);
        else gsap.set(ch, { clipPath: 'circle(150% at 50% 58%)' });
        gsap.set(ch, { zIndex: i + 1 });
        const sP = $('.pane--s .sc', ch), capS = $('.pane--s .pane__cap', ch);
        gsap.set([sP, capS], { autoAlpha: 0.14, filter: 'blur(4px)' });
        const wait = waitCard(ch);
        const pAt = start + (i > 0 ? 0.45 : 0.15);
        tl.add(scenes[i].p(ch), pAt);
        const hand = tl.duration() + 0.6;             // let the problem sink in
        tl.fromTo([sP, capS], { autoAlpha: 0.14, filter: 'blur(4px)' }, { autoAlpha: 1, filter: 'blur(0px)', duration: 0.5, immediateRender: false }, hand);
        tl.to(wait, { autoAlpha: 0, scale: 0.94, duration: 0.35 }, hand);
        tl.add(scenes[i].s(ch), hand + 0.25);
        tl.to({}, { duration: 1.6 });                 // hold both final frames side by side
        marks.push({ start, hand, end: tl.duration() });
      });
      tl.timeScale(PACE);
      const total = tl.duration();
      const tick = (t) => {
        let cur = 0; marks.forEach((m, i) => { if (t >= m.start) cur = i; });
        strip.forEach((li, i) => { li.classList.toggle('is-on', i === cur); li.style.setProperty('--f', i < cur ? 1 : i > cur ? 0 : Math.min(1, (t - marks[i].start) / (marks[i].end - marks[i].start))); });
        phase.forEach((p, i) => { p.textContent = i === cur && t >= marks[i].hand ? 'Solution' : 'Problem'; });
        chs.forEach((ch, i) => $('.seam', ch).classList.toggle('is-on', i === cur && t >= marks[i].hand));
        bar.style.setProperty('--p', t / total);
      };
      const hook = new URLSearchParams(location.search).get('ps');   // review hook: ?ps=2@3.5 freezes chapter 2 at 3.5 s
      if (hook) { const [n, s2] = hook.split('@').map(Number); tl.pause(marks[n - 1].start + (s2 || 0)); tick(tl.time()); return; }
      const ap = autoplay($('.ps__frame', sec), tl, { onTick: tick, btn: $('.ps__ctl', sec) });
      strip.forEach((li, i) => li.addEventListener('click', () => ap.seek(marks[i].start + (i ? 0.56 : 0))));
      return () => { ap.kill(); sec.classList.remove('is-pinned'); gsap.set(chs, { clearProps: 'clipPath,zIndex' }); };
    });

    mm.add('(max-width: 979px)', () => {
      const aps = chs.map((ch, i) => {
        const tl = gsap.timeline({ paused: true });
        const sP = $('.pane--s .sc', ch);
        const wait = waitCard(ch);
        tl.add(scenes[i].p(ch)).to({}, { duration: 0.6 }).to(wait, { autoAlpha: 0, duration: 0.3 }).fromTo(sP, { autoAlpha: 0.15 }, { autoAlpha: 1, duration: 0.4 }, '<').add(scenes[i].s(ch));
        tl.timeScale(PACE);
        return autoplay($('.ch__panels', ch), tl, { enter: 0.35, leave: 0.02 });
      });
      return () => aps.forEach((a) => a.kill());
    });
  }

  /* ---------- 5 how we work: horizontal journey; every card runs its own endless live loop ---------- */
  const loops = {
    book(u) {   // the cursor looks for a free slot, lands on Thu 11:00, the booking confirms
      const cal = $('.cal', u), cells = $$('i', cal), cur = $('[data-cur]', u), pick = $('[data-pick]', u), ok = $('[data-ok]', u), slot = $('[data-slot]', u);
      const at = (el) => ({ x: el.offsetLeft, y: el.offsetTop, width: el.offsetWidth });
      const path = [0, 6, 7, 12, 8, 13, 9].map((k) => cells[k]).concat(pick);
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });
      tl.set(cur, { ...at(cells[0]), autoAlpha: 1 }).set(ok, { autoAlpha: 0, scale: 0.7 }).set(slot, { autoAlpha: 0.25 })
        .call(() => pick.classList.remove('is-pick'));
      path.forEach((c) => tl.to(cur, { ...at(c), duration: 0.32, ease: 'power2.inOut' }, '+=0.14'));
      tl.to(cur, { scale: 0.9, duration: 0.1, yoyo: true, repeat: 1, transformOrigin: '50% 50%' })
        .call(() => pick.classList.add('is-pick'))
        .to(cur, { autoAlpha: 0, duration: 0.3 })
        .to(slot, { autoAlpha: 1, duration: 0.3 }, '<')
        .to(ok, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'back.out(2.2)' }, '-=0.1')
        .to({}, { duration: 2.2 });
      return tl;
    },
    gaps(u) {   // a piece of work travels the flow and stalls at each gap
      const dot = $('[data-dot]', u), run = $('[data-run]', u), fns = $$('.fn', u), n = $('[data-gapn]', u), notes = $$('[data-note]', u);
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.3 });
      tl.set(dot, { left: '0%', autoAlpha: 1 }).set(run, { scaleX: 0 }).set(notes, { autoAlpha: 0, x: -8 })
        .call(() => { fns.forEach((f) => f.classList.remove('is-gap', 'is-pass')); n.textContent = '0'; });
      let g = 0;
      fns.forEach((f, i) => {
        const x = i * 25;
        if (i) tl.to(dot, { left: `${x}%`, duration: 0.7, ease: 'power1.inOut' }).to(run, { scaleX: x / 100, duration: 0.7, ease: 'power1.inOut' }, '<');
        if (f.classList.contains('g')) {
          const k = g++;
          tl.to(dot, { x: 3, duration: 0.06, repeat: 5, yoyo: true })
            .call(() => { f.classList.add('is-gap'); n.textContent = String(k + 1); })
            .to(notes[k], { autoAlpha: 1, x: 0, duration: 0.35 }, '<')
            .to({}, { duration: 0.45 });
        } else tl.call(() => f.classList.add('is-pass')).to({}, { duration: 0.15 });
      });
      tl.to(dot, { autoAlpha: 0, duration: 0.3 }).to({}, { duration: 1.8 });
      return tl;
    },
    plan(u) {   // impact scores change, the list re-sorts itself: what to fix first rises to the top
      const rows = $$('.rank li', u), H = 37;
      const rounds = [[62, 48, 90, 35], [70, 84, 66, 40], [92, 58, 74, 50], [62, 48, 90, 35]];
      const tl = gsap.timeline({ repeat: -1 });
      const place = (vals, dur) => {
        const order = vals.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]).map((p) => p[1]);
        const lab = `s${tl.duration().toFixed(3)}`; tl.addLabel(lab);
        order.forEach((ri, pos) => tl.to(rows[ri], { y: pos * H, duration: dur, ease: 'expo.inOut' }, lab));
        tl.call(() => order.forEach((ri, pos) => { $('b', rows[ri]).textContent = pos + 1; rows[ri].classList.toggle('is-top', pos === 0); }), null, `${lab}+=${dur / 2}`);
      };
      rows.forEach((r, i) => gsap.set(r, { y: i * H }));
      rounds.forEach((vals) => {
        tl.addLabel('r');
        rows.forEach((r, i) => tl.to($('em i', r), { scaleX: vals[i] / 100, duration: 0.9, ease: 'power2.inOut' }, 'r'));
        tl.to({}, { duration: 0.2 });
        place(vals, 0.8);
        tl.to({}, { duration: 1.6 });
      });
      return tl;
    },
    live(u) {   // each system builds, then switches to Live; then the team is trained
      const rows = $$('.golive li', u), avs = $$('.avs i', u), tk = $('[data-tk]', u);
      const tl = gsap.timeline({ repeat: -1 });
      tl.set($$('.golive em i', u), { scaleX: 0 }).set(avs, { autoAlpha: 0, scale: 0.5 }).set(tk, { autoAlpha: 0, scale: 0.4 })
        .call(() => $$('[data-st]', u).forEach((s) => { s.textContent = 'Building'; s.classList.remove('is-live'); }));
      rows.forEach((r) => {
        const st = $('[data-st]', r);
        tl.to($('em i', r), { scaleX: 1, duration: 1.1, ease: 'power1.inOut' })
          .call(() => { st.textContent = 'Live'; st.classList.add('is-live'); })
          .fromTo(st, { scale: 0.7 }, { scale: 1, duration: 0.4, ease: 'back.out(2.5)' });
      });
      tl.to(avs, { autoAlpha: 1, scale: 1, duration: 0.3, stagger: 0.12, ease: 'back.out(2)' }, '+=0.2')
        .to(tk, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(2.5)' })
        .to({}, { duration: 2.2 });
      return tl;
    },
    measure(u) {  // the progress line draws towards the goal, the figure rolls, weekly reviews tick off
      const prog = $('.prog', u), area = $('.area', u), pt = $('.pt', u), pct = $('[data-pct]', u), wk = $$('.weeks i', u);
      const L = prog.getTotalLength(); gsap.set(prog, { strokeDasharray: L });
      const o = { p: 0 };
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.2 });
      tl.set(prog, { strokeDashoffset: L }).set(area, { autoAlpha: 0 }).set(o, { p: 0 })
        .call(() => wk.forEach((w) => w.classList.remove('is-on')))
        .to(o, { p: 1, duration: 3.2, ease: 'power1.inOut', onUpdate: () => {
          gsap.set(prog, { strokeDashoffset: L * (1 - o.p) });
          const q = prog.getPointAtLength(L * o.p); gsap.set(pt, { attr: { cx: q.x, cy: q.y } });
          pct.textContent = Math.round(o.p * 86);
          const k = Math.floor(o.p * 12); wk.forEach((w, i) => w.classList.toggle('is-on', i < k));
        } })
        .to(area, { autoAlpha: 1, duration: 0.6 }, '-=0.8')
        .to(pt, { scale: 1.6, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 3 })
        .to({}, { duration: 1.6 })
        .to([prog, area, pt], { autoAlpha: 0, duration: 0.4 })
        .set([prog, pt], { autoAlpha: 1 });
      return tl;
    },
  };
  const runLoops = (root) => {
    $$('[data-loop]', root).forEach((card) => {
      const fn = loops[card.dataset.loop]; if (!fn) return;
      const tl = fn($('.stage__ui', card)); tl.pause();
      new IntersectionObserver(([en]) => (en.isIntersecting ? tl.play() : tl.pause()), { threshold: 0.2 }).observe(card);
    });
  };

  function journey() {
    const sec = $('[data-hww]'); if (!sec) return; const track = $('[data-hww-track]'), now = $('[data-hww-now]'), bar = $('[data-hww-bar]');
    runLoops(track);
    const mm = gsap.matchMedia();
    mm.add('(min-width: 980px)', () => {
      sec.classList.add('is-pinned');
      const dist = () => track.scrollWidth - innerWidth;
      gsap.to(track, { x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: sec, pin: '.hww__pin', start: 'top top', end: () => `+=${dist()}`, scrub: 0.8, invalidateOnRefresh: true,
          onUpdate: (s) => { bar.style.transform = `scaleX(${s.progress})`; now.textContent = String(Math.min(5, Math.floor(s.progress * 5.2) + 1)).padStart(2, '0'); } } });
      return () => sec.classList.remove('is-pinned');
    });
    mm.add('(max-width: 979px)', () => {
      gsap.utils.toArray('.stage').forEach((s) => gsap.from(s, { y: 50, autoAlpha: 0, duration: 0.9, scrollTrigger: { trigger: s, start: 'top 90%', once: true } }));
    });
  }

  /* ---------- 6 client work: stacking project cards, each screen alive in an endless loop ---------- */
  const fmtIN = (n) => n.toLocaleString('en-IN');
  const shots = {
    tix(w) {   // new service tickets arrive at the top, statuses move on, the counters follow
      const list = $('[data-list]', w), open = $('[data-k="open"]', w), closed = $('[data-k="closed"]', w);
      const jobs = [['Spindle alignment', 'RK'], ['Hydraulic leak', 'PD'], ['Sensor replacement', 'AS'], ['Annual maintenance', 'MN'], ['Coolant pump check', 'RK']];
      let id = 1043, k = 0, nOpen = 12, nClosed = 38;
      return gsap.timeline({ repeat: -1 }).to({}, { duration: 2.6 }).call(() => {
        const [job, who] = jobs[k++ % jobs.length];
        const li = document.createElement('li');
        li.innerHTML = `<b>#${id++}</b><span>${job}</span><em class="av2">${who}</em><s>New</s>`;
        list.prepend(li);
        const rows = $$('li', list);
        gsap.from(li, { height: 0, paddingTop: 0, paddingBottom: 0, autoAlpha: 0, duration: 0.6, ease: 'power3.out' });
        gsap.fromTo(li, { backgroundColor: 'rgba(18,165,201,.14)' }, { backgroundColor: 'rgba(18,165,201,0)', duration: 1.6, delay: 0.4 });
        gsap.delayedCall(1.1, () => { const s = $('s', li); s.textContent = 'Assigned'; s.className = 'st-a'; gsap.fromTo(s, { scale: 0.7 }, { scale: 1, duration: 0.35, ease: 'back.out(2.4)' }); });
        if (rows[2]) { const s = $('s', rows[2]); if (s.textContent === 'Assigned') { s.textContent = 'On site'; s.className = 'st-o'; } else if (s.textContent === 'On site') { s.textContent = 'Closed'; s.className = ''; nClosed++; } }
        const last = rows[rows.length - 1];
        if (rows.length > 4) gsap.to(last, { autoAlpha: 0, height: 0, paddingTop: 0, paddingBottom: 0, duration: 0.5, onComplete: () => last.remove() });
        nOpen = 11 + (k % 3); open.textContent = nOpen; closed.textContent = nClosed;
      });
    },
    ledger(w) {   // invoices post one after another, marked paid, the day's total rolls up
      const list = $('[data-list]', w), tot = $('[data-k="total"]', w), bars = $$('.spark i', w);
      const items = [['Frames and lenses', 5200], ['Eye test', 900], ['Progressive lenses', 7800], ['Contact lenses', 2200], ['Blue-light lenses', 3600]];
      let inv = 3382, k = 0, total = 48250;
      const heights = bars.map(() => 20 + Math.random() * 70);
      bars.forEach((b, i) => gsap.set(b, { height: `${heights[i]}%` }));
      return gsap.timeline({ repeat: -1 }).to({}, { duration: 2.4 }).call(() => {
        const [what, amt] = items[k++ % items.length];
        const li = document.createElement('li');
        li.innerHTML = `<b>INV ${inv++}</b><span>${what}</span><em>₹${fmtIN(amt)}</em><s>Posting</s>`;
        list.prepend(li);
        gsap.from(li, { height: 0, paddingTop: 0, paddingBottom: 0, autoAlpha: 0, duration: 0.6 });
        gsap.delayedCall(0.9, () => { const s = $('s', li); s.textContent = 'Paid'; s.className = 'st-a'; gsap.fromTo(s, { scale: 0.7 }, { scale: 1, duration: 0.35, ease: 'back.out(2.4)' }); });
        const o = { v: total }; total += amt;
        gsap.to(o, { v: total, duration: 1, delay: 0.9, ease: 'power2.out', onUpdate: () => { tot.textContent = fmtIN(Math.round(o.v)); } });
        heights.shift(); heights.push(30 + Math.random() * 70);
        bars.forEach((b, i) => gsap.to(b, { height: `${heights[i]}%`, duration: 0.6, ease: 'power2.out' }));
        const rows = $$('li', list), last = rows[rows.length - 1];
        if (rows.length > 4) gsap.to(last, { autoAlpha: 0, height: 0, paddingTop: 0, paddingBottom: 0, duration: 0.5, onComplete: () => last.remove() });
        if (total > 90000) total = 41250;
      });
    },
    props(w) {   // a buyer searches, a listing lights up, an enquiry arrives
      const type = $('[data-type]', w), cards = $$('.pc', w), toast = $('[data-toast]', w);
      const qs = ['3 bed, near metro', 'office floor, 2,000 sq ft', '2 bed with garden'];
      const counts = cards.map((c) => $('em', c));
      const tl = gsap.timeline({ repeat: -1 });
      qs.forEach((q, i) => {
        const o = { n: 0 };
        tl.call(() => { type.textContent = ''; cards.forEach((c) => c.classList.remove('is-hot')); })
          .to(o, { n: q.length, duration: q.length * 0.05, ease: 'none', onUpdate: () => { type.textContent = q.slice(0, Math.round(o.n)); } })
          .call(() => cards[i].classList.add('is-hot'))
          .fromTo(cards[i], { scale: 1 }, { scale: 1.04, duration: 0.25, yoyo: true, repeat: 1 })
          .call(() => { counts[i].textContent = String(+counts[i].textContent + 1); $('small', toast).textContent = `${$('b', cards[i]).textContent} · from the app`; })
          .fromTo(toast, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'back.out(1.8)' }, '<')
          .to(toast, { autoAlpha: 0, y: 10, duration: 0.35 }, '+=1.6')
          .to({}, { duration: 0.4 });
      });
      return tl;
    },
    inv(w) {   // a long invoice scrolls past without a break: no line limit
      const ul = $('[data-roll]', w); ul.insertAdjacentHTML('beforeend', ul.innerHTML);
      const half = () => ul.scrollHeight / 2;
      return gsap.to(ul, { y: () => -half(), duration: 14, ease: 'none', repeat: -1 });
    },
  };

  function cases() {
    const cards = $$('[data-case]');
    cards.forEach((card) => {
      const fn = shots[card.dataset.shot]; if (!fn) return;
      const tl = fn($('.win', card)); tl.pause();
      new IntersectionObserver(([en]) => (en.isIntersecting ? tl.play() : tl.pause()), { threshold: 0.15 }).observe(card);
    });
    if (!$('.work__stack')) return;   // other pages reuse the live windows without the stacking deck
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const nav = $('[data-worknav]'), btns = $$('button', nav), marks2 = $$('.case-mark');
      const st = ScrollTrigger.create({ trigger: '.work__stack', start: 'top 55%', end: 'bottom 45%', onToggle: (s) => nav.classList.toggle('is-on', s.isActive) });
      const settle = (i) => marks2[i].getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hdr')) || 76) - 20 - 14 * i;
      const track = () => {
        const y = scrollY; let cur = 0;
        btns.forEach((b, i) => { if (y >= settle(i) - innerHeight * 0.2) cur = i; });
        btns.forEach((b, i) => {
          b.classList.toggle('is-on', i === cur);
          const a = settle(i), z = i + 1 < btns.length ? settle(i + 1) : a + innerHeight;
          $('i', b).style.setProperty('--f', i < cur ? 1 : i > cur ? 0 : gsap.utils.clamp(0, 1, (y - a + innerHeight * 0.2) / (z - a)));
        });
      };
      const tk = ScrollTrigger.create({ trigger: '.work', start: 'top bottom', end: 'bottom top', onUpdate: track });
      btns.forEach((b, i) => b.addEventListener('click', () => {
        const y = settle(i) + 2;
        lenis ? lenis.scrollTo(y, { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) }) : scrollTo({ top: y, behavior: 'smooth' });
      }));
      track();
      return () => { st.kill(); tk.kill(); nav.classList.remove('is-on'); };
    });
    mm.add('(min-width: 900px)', () => {
      const marks = $$('.case-mark');
      cards.forEach((card, i) => {
        gsap.fromTo(card, { rotation: i % 2 ? -3 : 3, y: 120 }, { rotation: 0, y: 0, ease: 'none', scrollTrigger: { trigger: marks[i], start: 'top bottom', end: 'top 35%', scrub: true } });
        gsap.fromTo($('.win', card), { y: 70 }, { y: -20, ease: 'none', scrollTrigger: { trigger: marks[i], start: 'top bottom', end: '+=1400', scrub: true } });
        if (marks[i + 1]) gsap.to(card, { scale: 0.93, filter: 'brightness(.4)', ease: 'none', scrollTrigger: { trigger: marks[i + 1], start: 'top 85%', end: 'top 25%', scrub: true } });
      });
    });
    mm.add('(max-width: 899px)', () => {
      cards.forEach((c) => gsap.from(c, { y: 60, autoAlpha: 0, duration: 1, scrollTrigger: { trigger: c, start: 'top 88%', once: true } }));
    });
  }

  /* ---------- 7 why (D133): pinned stage, scroll steps between the four reasons, each step plays on its own clock ----------
     One emblem carries the whole story and morphs (MorphSVG): target → one line → shield → rising chart.
     1 business first: goals, numbers, operations orbit in and lock on; recommendations land on the outcome.
     2 strategy + execution: a plan line and a build line converge into one programme; a pulse lights each part.
     3 ownership: the line closes into a shield, the commitment ticks in, a seal turns around it.
     4 measurable: the shield opens into a chart that climbs past each review to the goal.
     Phones / reduced motion: the bento cards with their own signatures. */
  function why() {
    const sec = $('[data-why]'); if (!sec) return;
    const cards = $$('[data-bc]');
    cards.forEach((c) => c.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', `${e.clientX - r.left}px`); c.style.setProperty('--my', `${e.clientY - r.top}px`); }));
    const mm = gsap.matchMedia();
    mm.add('(max-width: 979px)', () => {
      gsap.from(cards, { y: 40, autoAlpha: 0, duration: 1, stagger: 0.12, scrollTrigger: { trigger: '[data-bento]', start: 'top 82%', once: true } });
    });
    mm.add('(min-width: 980px)', () => {
      sec.classList.add('is-stage');
      const wq = $('[data-wq]'), emb = $('[data-emb]', wq), scs = $$('[data-sc]', wq), its = $$('.wq__it', wq), nav = $$('.wq__nav li', wq), num = $('[data-wq-n]', wq);
      const circle = emb.getAttribute('d');
      const shapes = [circle, '#m-line', '#m-shield', '#m-chart'];
      const splits = its.map((it) => SplitText.create($('h3', it), { type: 'lines', mask: 'lines' }));
      gsap.set(scs, { autoAlpha: 0 }); gsap.set(its, { autoAlpha: 0 });
      let amb = [];
      const keep = (t) => (amb.push(t), t);
      const scenes = [
        (g) => {
          const pills = $$('[data-pill]', g), arrows = $$('.t-arrows path', g), ends = [0.875, 0.125, 0.62], starts = [0.6, 0.4, 0.95];
          const tl = gsap.timeline();
          tl.fromTo($$('.t-ring', g), { scale: 0.4, autoAlpha: 0, svgOrigin: '280 260' }, { scale: 1, autoAlpha: 1, svgOrigin: '280 260', duration: 0.9, stagger: 0.12, ease: 'expo.out' })
            .fromTo($('.t-tick', g), { drawSVG: '50% 50%' }, { drawSVG: '0% 100%', duration: 0.6 }, '<0.2');
          pills.forEach((p, k) => tl.fromTo(p, { autoAlpha: 0, motionPath: { path: '#wq-orbit', start: starts[k], end: starts[k] } }, { autoAlpha: 1, motionPath: { path: '#wq-orbit', start: starts[k], end: ends[k] }, duration: 1.6, ease: 'power3.inOut' }, 0.3 + k * 0.15));
          tl.fromTo(arrows, { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.7, stagger: 0.18, ease: 'power2.in' }, 1.4)
            .fromTo($('.t-eye', g), { scale: 0, svgOrigin: '280 260' }, { scale: 1, svgOrigin: '280 260', duration: 0.5, ease: 'back.out(3)' }, 2)
            .fromTo($('[data-tag]', g), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 2.3)
            .call(() => {
              keep(gsap.fromTo($('.t-rip', g), { scale: 0.6, autoAlpha: 0.9, svgOrigin: '280 260' }, { scale: 3, autoAlpha: 0, svgOrigin: '280 260', duration: 1.8, repeat: -1, ease: 'power1.out' }));
              keep(gsap.to(pills, { y: '-=6', duration: 2.4, yoyo: true, repeat: -1, stagger: 0.5, ease: 'sine.inOut' }));
              keep(gsap.to(arrows, { strokeDashoffset: -16, duration: 1.2, repeat: -1, ease: 'none' }));
            });
          return tl;
        },
        (g) => {
          const nodes = $$('[data-node]', g), pulse = $('[data-pulse]', g);
          nodes.forEach((n) => n.classList.remove('is-on')); gsap.set(pulse, { autoAlpha: 0 });
          const tl = gsap.timeline();
          tl.fromTo([$('.s-plan', g), $('.s-build', g)], { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.1, stagger: 0.2, ease: 'power2.inOut' })
            .fromTo($$('.s-lab', g), { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.1 }, '<')
            .fromTo(nodes, { scale: 0, autoAlpha: 0, transformOrigin: '50% 50%' }, { scale: 1, autoAlpha: 1, duration: 0.4, stagger: 0.12, ease: 'back.out(2.5)' }, '-=0.3')
            .fromTo($('[data-tag]', g), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5 })
            .call(() => {
              const xs = [340, 395, 450, 505];
              keep(gsap.fromTo(pulse, { autoAlpha: 1, motionPath: { path: '#m-line', end: 0 } }, { motionPath: { path: '#m-line' }, duration: 2.2, ease: 'power1.inOut', repeat: -1, repeatDelay: 0.5,
                onUpdate() { const x = gsap.getProperty(pulse, 'x'); nodes.forEach((n, k) => { if (x >= xs[k] - 4) n.classList.add('is-on'); }); },
                onRepeat() { nodes.forEach((n) => n.classList.remove('is-on')); } }));
            });
          return tl;
        },
        (g) => {
          const tl = gsap.timeline();
          tl.fromTo($('.o-inner', g), { drawSVG: '0%', fillOpacity: 0 }, { drawSVG: '100%', fillOpacity: 1, duration: 1, ease: 'power2.inOut' })
            .fromTo($('.o-tick', g), { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.6, ease: 'power3.out' }, '-=0.2')
            .fromTo($('[data-seal]', g), { autoAlpha: 0, scale: 0.85, svgOrigin: '280 260' }, { autoAlpha: 1, scale: 1, svgOrigin: '280 260', duration: 0.8 }, '-=0.3')
            .call(() => {
              keep(gsap.to($('[data-seal]', g), { rotation: '+=360', svgOrigin: '280 260', duration: 36, repeat: -1, ease: 'none' }));
              keep(gsap.to(emb, { strokeWidth: 4.5, duration: 1.6, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
            });
          return tl;
        },
        (g) => {
          const pts = $$('[data-pt]', g);
          const tl = gsap.timeline();
          tl.fromTo($('.m-grid', g), { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.9, ease: 'power2.inOut' })
            .fromTo([$('.m-goal', g), $('.m-glab', g)], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, '-=0.3')
            .fromTo(pts, { scale: 0, autoAlpha: 0, transformOrigin: '50% 50%' }, { scale: 1, autoAlpha: 1, duration: 0.45, stagger: 0.35, ease: 'back.out(2.5)' })
            .call(() => keep(gsap.fromTo($('.m-rip', g), { scale: 0.6, autoAlpha: 0.9, svgOrigin: '500 150' }, { scale: 3, autoAlpha: 0, svgOrigin: '500 150', duration: 1.8, repeat: -1 })));
          return tl;
        },
      ];
      let cur = -1, tl = null;
      const go = (i) => {
        if (i === cur) return;
        const prev = cur; cur = i;
        tl?.kill(); amb.forEach((a) => a.kill()); amb = [];
        nav.forEach((n, k) => n.classList.toggle('is-on', k === i));
        const dir = prev < 0 || i > prev ? 1 : -1, label = String(i + 1).padStart(2, '0');
        gsap.timeline().to(num, { yPercent: -70 * dir, autoAlpha: 0, duration: 0.18, ease: 'power2.in', overwrite: true })
          .call(() => { num.textContent = label; })
          .fromTo(num, { yPercent: 70 * dir, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.42, ease: 'expo.out' });
        tl = gsap.timeline();
        scs.forEach((s, k) => { if (k !== i) tl.to(s, { autoAlpha: 0, duration: 0.25, overwrite: 'auto' }, 0); });
        its.forEach((it, k) => { if (k !== i) tl.to(it, { autoAlpha: 0, y: i > prev ? -18 : 18, duration: 0.25, overwrite: 'auto' }, 0); });
        tl.to(emb, { morphSVG: shapes[i], strokeWidth: i === 2 ? 3.5 : 3, duration: 0.85, ease: 'expo.inOut' }, prev < 0 ? 0 : 0.05)
          .set(its[i], { autoAlpha: 1, y: 0 }, 0.22)
          .fromTo(splits[i].lines, { yPercent: 110 }, { yPercent: 0, duration: 0.75, stagger: 0.06, ease: 'expo.out' }, 0.22)
          .fromTo($('p', its[i]), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.55 }, 0.38)
          .set(scs[i], { autoAlpha: 1 }, 0.55)
          .add(scenes[i](scs[i]), 0.6);
      };
      /* Step mechanism (D134): the section locks when its top reaches the top of the screen.
         One wheel flick / swipe / arrow key = one reason (Observer, with a cooldown), never a long scrub.
         Past the last reason (or before the first) the page is released and scrolls on as normal. */
      const COOL = 850;                         // ms between steps: long enough to read the change, short enough to feel snappy
      let locked = false, busy = false, noLockUntil = 0;
      let gesture = 0, used = -1, lastEvt = 0;
      addEventListener('wheel', () => { const t = performance.now(); if (t - lastEvt > 180) gesture++; lastEvt = t; }, { passive: true, capture: true });
      addEventListener('touchstart', () => { gesture++; }, { passive: true, capture: true });
      const fresh = () => gesture !== used;          // a new flick/swipe, not the momentum of the last one
      const stepTo = (i) => { if (i === cur) return; busy = true; go(i); setTimeout(() => { busy = false; }, COOL); };
      const release = (dir) => {
        locked = false; obs.disable(); removeEventListener('keydown', onKey); noLockUntil = performance.now() + 1200;
        const y = dir > 0 ? st.start + sec.offsetHeight : st.start - innerHeight * 0.35;
        if (lenis) { lenis.start(); lenis.scrollTo(y, { duration: 1, easing: (t) => 1 - Math.pow(1 - t, 3) }); } else scrollTo({ top: y, behavior: 'smooth' });
      };
      const next = (key) => { if (busy || (!key && !fresh())) return; used = gesture; cur < 3 ? stepTo(cur + 1) : release(1); };
      const prev = (key) => { if (busy || (!key && !fresh())) return; used = gesture; cur > 0 ? stepTo(cur - 1) : release(-1); };
      const onKey = (e) => {
        if (['ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); next(true); }
        else if (['ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(true); }
      };
      const obs = ScrollTrigger.observe({ target: window, type: 'wheel,touch', wheelSpeed: -1, tolerance: 12, preventDefault: true,
        onDown: () => prev(false), onUp: () => next(false) });   // wheelSpeed -1: wheel down reads as "up" movement, so onUp = forward
      obs.disable();
      const lock = (i) => {
        if (locked || performance.now() < noLockUntil) return; locked = true; busy = true; used = gesture;
        obs.enable();
        if (lenis) { lenis.scrollTo(st.start, { immediate: true, force: true }); lenis.stop(); }
        scrollTo(0, st.start);                      // land exactly on the lock point (also when smooth scroll is off)
        cur = -1; go(i); addEventListener('keydown', onKey);
        setTimeout(() => { busy = false; }, COOL);
      };
      const st = ScrollTrigger.create({ trigger: sec, start: 'top top', end: '+=2',
        onEnter: () => lock(0), onEnterBack: () => lock(3) });
      nav.forEach((n, k) => n.addEventListener('click', () => { if (locked) { busy = false; stepTo(k); } else { lenis ? lenis.scrollTo(st.start) : scrollTo({ top: st.start, behavior: 'smooth' }); } }));
      const hk = new URLSearchParams(location.search).get('why');      // review hook: ?why=3 shows reason 3, finished
      if (hk) { go(+hk - 1); tl.progress(1); }
      return () => { st.kill(); obs.kill(); removeEventListener('keydown', onKey); lenis?.start(); sec.classList.remove('is-stage'); amb.forEach((a) => a.kill()); };
    });
  }

  /* ---------- 8 faq: smooth open and close ---------- */
  function faq() {
    $$('.qa').forEach((d) => {
      const s = $('summary', d), a = $('.qa__a', d);
      s.addEventListener('click', (e) => {
        e.preventDefault();
        if (d.open) {
          gsap.to(a, { height: 0, duration: 0.5, ease: 'power3.inOut', onComplete: () => { d.open = false; gsap.set(a, { clearProps: 'height' }); ScrollTrigger.refresh(); } });
        } else {
          d.open = true;
          gsap.from(a, { height: 0, duration: 0.6, ease: 'power3.out', onComplete: () => ScrollTrigger.refresh() });
          gsap.from($('p', a), { y: 12, autoAlpha: 0, duration: 0.5, delay: 0.1 });
        }
      });
    });
    if ($('.faq__list')) gsap.from('.qa', { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.07, scrollTrigger: { trigger: '.faq__list', start: 'top 85%', once: true } });
  }

  /* ---------- 9 cta: the StraViTech mark builds itself as you scroll in, then keeps working ----------
     Built only from the logo's own parts (circles, squares, the gear, the arrow, the bars).
     Scroll assembles it like an engineering drawing; once whole, the gear rocks a tooth back and
     forth, signals run along the circuit, the target glows. Scrolling also turns the gear. */
  function cta() {
    const box = $('[data-mark]'); if (!box) return;
    const m = $('.mark', box), q = (s) => $(s, m), qa = (s) => $$(s, m);
    const O = { svgOrigin: '602 512' };
    const traces = qa('.m-trace'), nodes = qa('.m-node'), pixels = qa('.m-pixels rect'), bars = qa('.m-bar');
    gsap.set(traces, { strokeDasharray: '1 1' });
    gsap.set(qa('.m-gear, .m-gear-in, .m-gear-osc, .m-eye, .m-tring, .m-ticks line, .m-bp__c, .m-bp__l'), O);

    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
    tl.fromTo(q('.m-bp'), { autoAlpha: 0 }, { autoAlpha: 0.5, duration: 0.6 }, 0)
      .from(qa('.m-bp__c'), { scale: 0.2, ...O, duration: 1, stagger: 0.05, ease: 'expo.out' }, 0)
      .from(qa('.m-bp__l'), { scale: 0, ...O, duration: 0.9, stagger: 0.06 }, 0.1)
      .fromTo(q('.m-ring__sweep'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' }, 0.5)
      .from(pixels, { x: () => gsap.utils.random(-380, -120), y: () => gsap.utils.random(-220, 220), rotation: () => gsap.utils.random(-90, 90), scale: 0.3, autoAlpha: 0, transformOrigin: '50% 50%', duration: 1.2, stagger: { each: 0.04, from: 'random' }, ease: 'expo.out' }, 0.6)
      .from(q('.m-gearwrap'), { x: 220, autoAlpha: 0, duration: 1.3, ease: 'expo.out' }, 0.7)
      /*in*/.from(q('.m-gear-in'), { rotation: -120, ...O, duration: 1.5, ease: 'power3.out' }, 0.7)
      .fromTo(traces, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, stagger: 0.08, ease: 'power1.inOut' }, 1.4)
      .from(nodes, { scale: 0, transformOrigin: '50% 50%', duration: 0.35, stagger: 0.05, ease: 'back.out(3)' }, 1.8)
      .from(qa('.m-tring'), { scale: 0.3, autoAlpha: 0, ...O, duration: 0.9, stagger: 0.12, ease: 'expo.out' }, 1.2)
      .from(qa('.m-ticks line'), { scale: 0, ...O, autoAlpha: 0, duration: 0.6, stagger: 0.08 }, 1.6)
      .from(bars, { scaleY: 0, transformOrigin: '50% 100%', duration: 0.7, stagger: 0.1, ease: 'expo.out' }, 1.7)
      .from(q('.m-arrow'), { x: -160, y: 150, autoAlpha: 0, duration: 0.9, ease: 'expo.out' }, 2.2)
      .from(q('.m-eye'), { scale: 0, ...O, duration: 0.6, ease: 'back.out(2.5)' }, 2.6)
      .from(q('.m-split'), { autoAlpha: 0, duration: 0.3 }, 0.9)
      .to(q('.m-bp'), { autoAlpha: 0.12, duration: 0.8 }, 2.4);

    /* ---- quiet cyan dot-wave behind the CTA (canvas): slow swell, wakes a little with the engine ---- */
    const field = (() => {
      const c = $('[data-cta-field]'); if (!c) return null;
      const ctx = c.getContext('2d');
      let W = 0, H = 0, raf = 0, on = false, en = 0, t = 0, lt = 0;
      const COLS = innerWidth < 700 ? 34 : 64, ROWS = innerWidth < 700 ? 14 : 22;
      const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = c.clientWidth; H = c.clientHeight; c.width = W * d; c.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
      const draw = () => {
        ctx.clearRect(0, 0, W, H);
        const horizon = H * 0.18, cx = W / 2, k = H * 0.9;
        for (let r = 0; r < ROWS; r++) {
          const d = 1 + (1 - r / (ROWS - 1)) * 6;
          const fade = Math.pow(1 - (d - 1) / 6, 1.5);
          for (let i = 0; i < COLS; i++) {
            const xw = (i / (COLS - 1) - 0.5) * 18;
            const h = Math.sin(xw * 0.5 + t * 0.5 + d * 0.8) * 0.26 + Math.sin(xw * 0.19 - t * 0.33 + d * 0.3) * 0.2;
            const sx = cx + (xw / d) * W * 0.12, sy = horizon + ((1.2 - h) / d) * k;
            if (sx < -8 || sx > W + 8 || sy > H + 8) continue;
            const crest = Math.max(0, h + 0.12);
            ctx.fillStyle = `rgba(${crest > 0.4 ? '140,226,246' : '18,165,201'},${Math.min(1, fade * (0.32 + crest * 1.4) * (1 + en * 0.6))})`;
            const s = (2.2 / Math.sqrt(d)) * (0.8 + crest);
            ctx.fillRect(sx - s / 2, sy - s / 2, s, s);
          }
        }
      };
      const loop = (now) => { t += Math.min(0.05, (now - lt) / 1000 || 0) * (0.9 + en * 2.4); lt = now; draw(); raf = requestAnimationFrame(loop); };
      size(); draw();
      addEventListener('resize', () => { size(); draw(); });
      new IntersectionObserver(([e]) => { if (e.isIntersecting && !on) { on = true; lt = performance.now(); raf = requestAnimationFrame(loop); } else if (!e.isIntersecting && on) { on = false; cancelAnimationFrame(raf); } }).observe(c);
      return { setEnergy: (v) => { en = v; } };
    })();
    /* ---- the engine: gear locked to the scroll, energy rises as the cursor nears the CTA button ----
       Scroll down = clockwise, scroll up = anticlockwise, always in step with the page.
       Near / on "Schedule a free consultation" the whole mark works harder; it settles as you move away. */
    const twinkle = gsap.to(pixels, { opacity: () => gsap.utils.random(0.35, 1), duration: () => gsap.utils.random(0.6, 1.4), repeat: -1, yoyo: true, stagger: { each: 0.12, from: 'random' }, ease: 'sine.inOut', paused: true });
    const pulses = qa('.m-pulses circle');
    const route = [traces[0], traces[3], traces[5], traces[6]];
    const lens = route.map((p) => p.getTotalLength());
    const gearEl = q('.m-gear'), eyeEl = q('.m-eye');
    const btn = $('.cta .btn--cyan');
    const sec = $('.cta');
    let alive = false, inView = false, energy = 0, target = 0, spin = 0, clock = 0, last = gsap.ticker.time;
    const near = (e) => {
      const r = btn.getBoundingClientRect();
      const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right), dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
      target = Math.max(0, 1 - Math.hypot(dx, dy) / 340) ** 1.6;      // 0 far away … 1 on the button
    };
    sec.addEventListener('pointermove', near);
    sec.addEventListener('pointerleave', () => { target = 0; });
    btn.addEventListener('pointerenter', () => { target = 1; });
    btn.addEventListener('focus', () => { target = 1; });
    btn.addEventListener('blur', () => { target = 0; });
    const engine = (time) => {
      const dt = Math.min(0.05, time - last); last = time;
      if (!inView) return;
      energy += (target - energy) * (target > energy ? 0.08 : 0.035);  // spin up quickly, wind down slowly
      sec.style.setProperty('--e', energy.toFixed(3));
      field && field.setEnergy(energy);
      spin += dt * (5 + energy * 31);                                  // idle: a slow 3°/s; near the button up to ~22°/s, so each tooth stays readable
      gsap.set(gearEl, { rotation: window.scrollY * 0.08 + spin, ...O });
      if (!alive) return;
      clock += dt * (0.7 + energy * 1.4);                            // signals and bars: slowest when idle, about 3x on the button
      pulses.forEach((c, i) => {
        const k = (clock / 2.4 + i * 0.37) % 1.25;
        if (k > 1) { c.style.opacity = 0; return; }
        const p = route[i].getPointAtLength(lens[i] * (1 - k));
        c.setAttribute('cx', p.x); c.setAttribute('cy', p.y);
        c.style.opacity = (Math.sin(Math.PI * k) * (0.8 + energy * 0.2)).toFixed(2);
      });
      gsap.set(eyeEl, { scale: 1 + 0.07 * Math.sin(clock * 2) + energy * 0.12, ...O });
      bars.forEach((b, i) => gsap.set(b, { scaleY: 1 - (0.06 + energy * 0.1) * (0.5 + 0.5 * Math.sin(clock * 2.4 + i * 0.9)), transformOrigin: '50% 100%' }));
      twinkle.timeScale(0.9 + energy * 1.8);
    };
    gsap.ticker.add(engine);
    const live = (on) => {
      if (on === alive) return; alive = on;
      on ? twinkle.play() : twinkle.pause();
      if (!on) pulses.forEach((c) => { c.style.opacity = 0; });
    };
    ScrollTrigger.create({ trigger: '.cta', start: 'top 80%', end: 'center 52%', scrub: 1, animation: tl,
      onUpdate: (s) => live(s.progress > 0.985), onLeaveBack: () => live(false) });
    new IntersectionObserver(([en]) => { inView = en.isIntersecting; if (!inView) live(false); else if (tl.progress() > 0.985) live(true); }).observe(sec);

    gsap.to('.cta .outline', { '--w': '100%', ease: 'none', scrollTrigger: { trigger: '.cta__t', start: 'top 80%', end: 'bottom 45%', scrub: true } });
    gsap.from('.cta .lede, .cta .cta-row, .cta .cta-micro', { y: 30, autoAlpha: 0, duration: 1, stagger: 0.1, scrollTrigger: { trigger: '.cta__t', start: 'top 75%', once: true } });
    // review hook: ?mark=0.6 freezes the build at 60 %; ?mark=1 shows it whole
    const hook = new URLSearchParams(location.search).get('mark');
    if (hook !== null) { ScrollTrigger.getAll().forEach((s) => { if (s.animation === tl) s.kill(); }); tl.progress(+hook).pause(); }
  }
  window.SVT = { loops, shots, lenis: () => lenis };
})();
