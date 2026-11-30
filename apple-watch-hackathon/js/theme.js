/* ==========================================================================
   theme.js - light/dark toggle.

   - The first theme is chosen by a tiny inline script in <head> (so there is
     no flash). This file handles clicks after that.
   - The choice is saved; until the visitor clicks, we follow the OS setting.
   - With the View Transitions API the new theme is revealed as a circle that
     grows from the button. Browsers without it get a plain colour fade
     (class .theme-anim). Reduced-motion users get an instant switch.
   ========================================================================== */
(function () {
  'use strict';
  var KW = window.KW;
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var osDark = window.matchMedia('(prefers-color-scheme: dark)');
  var metaTheme = document.querySelector('meta[name="theme-color"]');
  var COLORS = { light: '#f6f5f2', dark: '#0b0c0e' };
  var buttons = [];
  var animTimer = null;

  function current() { return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }

  function hasChoice() {
    try { var v = localStorage.getItem('kw-theme'); return v === 'light' || v === 'dark'; }
    catch (e) { return false; }
  }

  /* Apply a theme to the DOM (no animation logic in here). */
  function apply(theme) {
    root.setAttribute('data-theme', theme);
    if (metaTheme) metaTheme.setAttribute('content', COLORS[theme]);
    for (var i = 0; i < buttons.length; i++) buttons[i].setAttribute('aria-pressed', String(theme === 'dark'));
  }

  /* Animated switch. (x, y) is where the reveal circle starts. */
  function switchTo(theme, x, y) {
    try { localStorage.setItem('kw-theme', theme); } catch (e) { /* ignore */ }

    if (reduce.matches) { apply(theme); return; }

    if (typeof document.startViewTransition === 'function') {
      var radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      var vt = document.startViewTransition(function () { apply(theme); });
      vt.ready.then(function () {
        root.animate(
          { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + radius + 'px at ' + x + 'px ' + y + 'px)'] },
          { duration: 650, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
        );
      }).catch(function () { /* transition skipped: theme is already applied */ });
      return;
    }

    root.classList.add('theme-anim');
    apply(theme);
    clearTimeout(animTimer);
    animTimer = setTimeout(function () { root.classList.remove('theme-anim'); }, 520);
  }

  /* Sun that morphs into a crescent. Mask ids are unique per button. */
  function iconSVG(n) {
    var rays = '';
    for (var a = 0; a < 8; a++) {
      rays += '<line x1="12" y1="2.2" x2="12" y2="4.6" transform="rotate(' + a * 45 + ' 12 12)"/>';
    }
    return '<svg class="theme-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<mask id="moon-mask-' + n + '"><rect width="24" height="24" fill="#fff"/>' +
      '<circle class="moon-cut" cx="24" cy="0" r="8" fill="#000"/></mask>' +
      '<circle class="sun-core" cx="12" cy="12" r="5" fill="currentColor" mask="url(#moon-mask-' + n + ')"/>' +
      '<g class="sun-rays" stroke="currentColor" stroke-width="2" stroke-linecap="round">' + rays + '</g></svg>';
  }

  KW.theme = {
    init: function () {
      var nodes = document.querySelectorAll('[data-theme-toggle]');
      for (var i = 0; i < nodes.length; i++) {
        (function (btn, n) {
          btn.innerHTML = iconSVG(n);
          buttons.push(btn);
          btn.addEventListener('click', function () {
            var r = btn.getBoundingClientRect();
            switchTo(current() === 'dark' ? 'light' : 'dark', r.left + r.width / 2, r.top + r.height / 2);
          });
        })(nodes[i], i);
      }
      apply(current());

      /* Follow the OS only while the visitor has not chosen for themselves. */
      var onOs = function (e) { if (!hasChoice()) apply(e.matches ? 'dark' : 'light'); };
      if (osDark.addEventListener) osDark.addEventListener('change', onOs);
      else if (osDark.addListener) osDark.addListener(onOs);
    }
  };
})();
