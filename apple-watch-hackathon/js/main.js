/* ==========================================================================
   main.js - boots every module in order and owns the mobile menu.
   Load order (see index.html): data -> state -> theme -> render -> motion ->
   gallery -> buy -> main. Each file adds one object to the shared KW namespace.
   ========================================================================== */
(function () {
  'use strict';
  var KW = window.KW;
  var root = document.documentElement;

  function initMenu() {
    var header = document.getElementById('site-header');
    var btn = document.getElementById('menu-btn');
    var nav = document.getElementById('site-nav');

    function setOpen(open) {
      header.classList.toggle('nav-open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    }
    btn.addEventListener('click', function () { setOpen(!header.classList.contains('nav-open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('nav-open')) { setOpen(false); btn.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (header.classList.contains('nav-open') && !header.contains(e.target)) setOpen(false);
    });
    window.matchMedia('(min-width: 900px)').addEventListener('change', function (e) { if (e.matches) setOpen(false); });
  }

  function boot() {
    KW.theme.init();
    KW.render.init();
    KW.gallery.init();
    KW.buy.init();
    KW.motion.init();
    initMenu();

    /* First paint is done: from now on colour changes may animate. */
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { root.classList.remove('no-transition'); });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
