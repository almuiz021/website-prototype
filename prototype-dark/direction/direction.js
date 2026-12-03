/* Direction comparison: review toggles, the building drawing, the purchase-request story, the plan cascade. */
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- review bar ---------- */
  var btns = document.querySelectorAll('[data-set]');
  function syncBar() {
    btns.forEach(function (b) { b.setAttribute('aria-pressed', root.dataset[b.dataset.set] === b.dataset.val ? 'true' : 'false'); });
  }
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      root.dataset[b.dataset.set] = b.dataset.val;
      syncBar();
      var q = new URLSearchParams(location.search);
      q.set(b.dataset.set, b.dataset.val);
      history.replaceState(null, '', '?' + q.toString() + location.hash);
    });
  });
  syncBar();

  /* ---------- draw-on sequence (building, plan rows) ---------- */
  function sequence(el, gap) {
    var parts = el.querySelectorAll('.d');
    el.classList.add('noanim');
    parts.forEach(function (p) { p.classList.remove('on'); });
    void el.getBoundingClientRect();
    el.classList.remove('noanim');
    if (reduce) { parts.forEach(function (p) { p.classList.add('on'); }); return; }
    parts.forEach(function (p, i) { setTimeout(function () { p.classList.add('on'); }, 250 + i * gap); });
  }
  var bldg = document.getElementById('bldg');
  var doc = document.getElementById('doc');
  bldg.classList.add('pre');
  doc.classList.add('pre');
  var seen = new WeakSet();
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting || seen.has(e.target)) return;
      seen.add(e.target);
      sequence(e.target, e.target === bldg ? 170 : 260);
    });
  }, { threshold: 0.35 });
  io.observe(bldg); io.observe(doc);
  document.querySelectorAll('[data-replay]').forEach(function (b) {
    b.addEventListener('click', function () { sequence(document.getElementById(b.dataset.replay), 170); });
  });

  /* ---------- the purchase-request story (plays on a clock, restarts on return) ---------- */
  var story = document.getElementById('story');
  var beats = Array.prototype.slice.call(story.querySelectorAll('.beat'));
  var app = document.getElementById('app');
  var panel = document.getElementById('panel');
  var route = Array.prototype.slice.call(panel.querySelectorAll('.route li'));
  var toggle = story.querySelector('[data-toggle-story]');
  var step = 0, timer = null, routeTimers = [], playing = false, inView = false, paused = false;

  function clearRoute() { routeTimers.forEach(clearTimeout); routeTimers = []; }
  function setStep(i) {
    step = i;
    beats.forEach(function (b, k) {
      b.classList.remove('is-on');
      b.classList.toggle('is-done', k < i);
    });
    void story.offsetWidth;
    beats[i].classList.add(paused || reduce ? 'is-done' : 'is-on');
    beats[i].classList.toggle('is-current', true);
    app.classList.toggle('is-sys', i >= 1);
    clearRoute();
    if (i === 2) {
      route.forEach(function (li) { li.classList.add('pre'); });
      panel.classList.add('is-open');
      route.forEach(function (li, k) { routeTimers.push(setTimeout(function () { li.classList.remove('pre'); }, reduce ? 0 : 450 + k * 520)); });
    } else {
      panel.classList.remove('is-open');
    }
  }
  function schedule() {
    clearTimeout(timer);
    if (paused || reduce || !inView) return;
    var dur = parseFloat(getComputedStyle(beats[step]).getPropertyValue('--dur')) * 1000 || 4600;
    timer = setTimeout(function () { setStep((step + 1) % beats.length); schedule(); }, dur);
  }
  beats.forEach(function (b, k) {
    b.addEventListener('click', function () { setStep(k); schedule(); });
  });
  toggle.addEventListener('click', function () {
    paused = !paused;
    toggle.textContent = paused ? 'Play' : 'Pause';
    if (paused) { clearTimeout(timer); beats[step].classList.remove('is-on'); beats[step].classList.add('is-done'); }
    else { setStep(step); schedule(); }
  });
  var qs = new URLSearchParams(location.search).get('step');
  if (qs !== null) { paused = true; reduce = true; toggle.textContent = 'Play'; setStep(+qs); }
  else if (reduce) { setStep(2); toggle.hidden = true; }
  else {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        inView = e.isIntersecting;
        if (inView) { setStep(0); schedule(); } else { clearTimeout(timer); clearRoute(); }
      });
    }, { threshold: 0.3 }).observe(story);
    setStep(0);
  }
})();
