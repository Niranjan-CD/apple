/* ==========================================================================
   motion.js - everything that moves, all of it transform/opacity only.

   1. scroll reveal (IntersectionObserver, staggered with --i)
   2. scroll progress bar
   3. hero pointer tilt (mouse only)
   4. magnetic primary buttons (mouse only)
   5. scroll-spy for the nav
   6. sticky feature storytelling (which step is centred)
   7. count-up numbers in the stat bar
   8. sticky buy bar visibility (phones/tablets)

   Reduced motion: reveals show instantly, counts jump, tilt/magnet are off.
   ========================================================================== */
(function () {
  'use strict';
  var KW = window.KW;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  var hasIO = 'IntersectionObserver' in window;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- 1. reveal ---------- */
  function initReveal() {
    var els = $$('.reveal');
    if (!hasIO || reduce.matches) { els.forEach(function (el) { el.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 2. progress bar (one rAF-throttled scroll listener) ---------- */
  function initProgress() {
    var bar = $('#progress-bar');
    var ticking = false;
    function update() {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      bar.style.setProperty('--p', p.toFixed(4));
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------- 3. hero tilt ---------- */
  function initTilt() {
    var stage = $('#hero-stage');
    var img = $('#hero-img');
    if (!stage || !img) return;
    stage.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse' || reduce.matches || !finePointer.matches) return;
      var r = stage.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      img.style.setProperty('--ry', (x * 16).toFixed(2) + 'deg');
      img.style.setProperty('--rx', (-y * 12).toFixed(2) + 'deg');
    });
    stage.addEventListener('pointerleave', function () {
      img.style.setProperty('--ry', '0deg');
      img.style.setProperty('--rx', '0deg');
    });
  }

  /* ---------- 4. magnetic buttons ---------- */
  function initMagnetic() {
    $$('.magnetic').forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse' || reduce.matches || !finePointer.matches) return;
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
        var dy = (e.clientY - (r.top + r.height / 2)) * 0.28;
        btn.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px)';
      });
      btn.addEventListener('pointerleave', function () { btn.style.transform = ''; });
    });
  }

  /* ---------- 5. scroll-spy ---------- */
  function initSpy() {
    if (!hasIO) return;
    var links = $$('[data-spy]');
    var live = {};                       // section id -> currently crossing the reading line
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { live[en.target.id] = en.isIntersecting; });
      links.forEach(function (a) {
        var on = !!live[a.getAttribute('data-spy')];
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) {
      var sec = document.getElementById(a.getAttribute('data-spy'));
      if (sec) io.observe(sec);
    });
  }

  /* ---------- 6. feature storytelling ---------- */
  function initSteps() {
    var stage = $('#stage');
    var steps = $$('.feature-step');
    if (!stage || !steps.length || !hasIO) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var n = en.target.getAttribute('data-step');
        stage.setAttribute('data-step', n);
        steps.forEach(function (s) { s.classList.toggle('is-active', s === en.target); });
      });
    }, { rootMargin: '-48% 0px -48% 0px' });
    steps.forEach(function (s) { io.observe(s); });
  }

  /* ---------- 7. count-up ---------- */
  var statsSeen = false;
  function animateNumber(el, to, animate) {
    var from = parseFloat(el.getAttribute('data-v')) || 0;
    el.setAttribute('data-v', String(to));
    cancelAnimationFrame(el._raf);
    if (!animate || reduce.matches) { el.textContent = to.toLocaleString('en-US'); return; }
    var t0 = null, dur = 900;
    function frame(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(from + (to - from) * e).toLocaleString('en-US');
      if (k < 1) el._raf = requestAnimationFrame(frame);
    }
    el._raf = requestAnimationFrame(frame);
  }
  function setCounts(id, animate) {
    $$('[data-count]').forEach(function (el) {
      animateNumber(el, KW.MODELS[id].stats[el.getAttribute('data-count')], animate);
    });
  }
  function initStats() {
    var bar = $('#statbar');
    if (!bar) return;
    if (!hasIO) { statsSeen = true; setCounts(KW.state.model, false); return; }
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { statsSeen = true; setCounts(KW.state.model, true); io.disconnect(); }
    }, { threshold: 0.5 });
    io.observe(bar);
  }

  /* ---------- 8. sticky buy bar ---------- */
  function initBuyBar() {
    var bar = $('#buybar');
    var hero = $('#top');
    var buy = $('#buy');
    if (!bar || !hasIO) return;
    var link = $('a', bar);
    var heroOut = false, buyIn = false;
    function update() {
      var show = heroOut && !buyIn;
      bar.classList.toggle('show', show);
      bar.setAttribute('aria-hidden', String(!show));
      link.setAttribute('tabindex', show ? '0' : '-1');
    }
    new IntersectionObserver(function (e) { heroOut = !e[0].isIntersecting; update(); }, { threshold: 0.05 }).observe(hero);
    new IntersectionObserver(function (e) { buyIn = e[0].isIntersecting; update(); }, { threshold: 0.15 }).observe(buy);
  }

  KW.motion = {
    updateCounts: function (id) { if (statsSeen) setCounts(id, true); },
    init: function () {
      initReveal();
      initProgress();
      initTilt();
      initMagnetic();
      initSpy();
      initSteps();
      initStats();
      initBuyBar();
    }
  };
})();
