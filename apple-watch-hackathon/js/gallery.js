/* ==========================================================================
   gallery.js - the photo lightbox.

   Uses the native <dialog> element, so focus is trapped, Esc closes it and
   focus returns to the tile that opened it, all handled by the browser.
   We add: previous/next buttons, arrow keys, swipe, click-outside-to-close.
   ========================================================================== */
(function () {
  'use strict';
  var KW = window.KW;
  var dlg, img, cap, items = [], index = 0, startX = null;

  function show(i) {
    if (!items.length) return;
    index = (i + items.length) % items.length;      // wrap around
    var it = items[index];
    img.src = it.src;
    img.alt = it.alt;
    img.width = it.w;
    img.height = it.h;
    cap.textContent = it.caption + '  (' + (index + 1) + ' / ' + items.length + ')';
  }

  function open(i) {
    show(i);
    if (typeof dlg.showModal === 'function') dlg.showModal();
    document.documentElement.classList.add('lb-open');
  }

  function close() { if (dlg.open) dlg.close(); }

  KW.gallery = {
    setItems: function (list) { items = list; },
    init: function () {
      dlg = document.getElementById('lightbox');
      img = document.getElementById('lb-img');
      cap = document.getElementById('lb-caption');

      document.getElementById('gallery-grid').addEventListener('click', function (e) {
        var tile = e.target.closest('.tile');
        if (tile) open(parseInt(tile.getAttribute('data-i'), 10) || 0);
      });

      document.getElementById('lb-close').addEventListener('click', close);
      document.getElementById('lb-prev').addEventListener('click', function () { show(index - 1); });
      document.getElementById('lb-next').addEventListener('click', function () { show(index + 1); });

      /* Click on the dark area (the dialog itself, not the photo) closes. */
      dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
      dlg.addEventListener('close', function () { document.documentElement.classList.remove('lb-open'); });

      dlg.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
      });

      /* Swipe left/right on touch screens. */
      var fig = document.getElementById('lb-figure');
      fig.addEventListener('pointerdown', function (e) { startX = e.clientX; });
      fig.addEventListener('pointerup', function (e) {
        if (startX === null) return;
        var dx = e.clientX - startX;
        startX = null;
        if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
      });
      fig.addEventListener('pointercancel', function () { startX = null; });
    }
  };
})();
