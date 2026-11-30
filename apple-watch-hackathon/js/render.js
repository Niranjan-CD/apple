/* ==========================================================================
   render.js - builds the data-driven parts of the page from data.js and keeps
   them in step with the selected model (KW.state).

   Static HTML: hero text, features, footer.
   Rendered here: model chips, compare cards, spec table, gallery, reviews,
   hero / buy images, and the numbers in the stat bar.
   ========================================================================== */
(function () {
  'use strict';
  var KW = window.KW;
  var M = KW.MODELS;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function priceText(m) { return m.price || 'Pricing soon'; }
  KW.priceText = priceText;

  /* ---------- image swap with a short fade; ignores out-of-date requests ---------- */
  function swapImage(img, holder, src, alt, instant) {
    if (img.getAttribute('src') === src) { img.alt = alt; return; }
    img._token = (img._token || 0) + 1;
    var token = img._token;
    if (instant || reduce.matches) { img.src = src; img.alt = alt; return; }
    holder.classList.add('is-swap');
    setTimeout(function () {
      var probe = new Image();
      var done = function () {
        if (token !== img._token) return;
        img.src = src;
        img.alt = alt;
        holder.classList.remove('is-swap');
      };
      probe.onload = done;
      probe.onerror = done;
      probe.src = src;
    }, 200);
  }

  /* ---------- builders ---------- */
  function renderChips() {
    $('#hero-chips').innerHTML = KW.MODEL_ORDER.map(function (id) {
      return '<label class="chip" style="--dot:var(--m-' + id + ')">' +
        '<input type="radio" name="hero-model" value="' + id + '">' +
        '<span><i></i>' + M[id].short + '</span></label>';
    }).join('');
  }

  function renderCards() {
    var face = KW.SLOTS.face;
    $('#cards').innerHTML = KW.MODEL_ORDER.map(function (id, n) {
      var m = M[id];
      return '<label class="mcard reveal" style="--i:' + n + ';--m:var(--m-' + id + ')">' +
        '<input type="radio" name="compare-model" value="' + id + '">' +
        '<span class="mcard-body">' +
          '<span class="card-img"><img src="' + KW.img(id, 'face') + '" alt="" width="' + face.w + '" height="' + face.h + '" loading="lazy" decoding="async"></span>' +
          '<span>' +
            '<span class="card-name">' + m.name + '</span>' +
            '<span class="card-tag">' + m.tagline + '</span>' +
            '<span class="card-meta"><span><b>' + m.stats.battery + ' hrs</b> battery</span><span><b>' + m.sizes.join(' / ') + '</b></span></span>' +
            '<span class="card-state"></span>' +
          '</span>' +
        '</span></label>';
    }).join('');
  }

  function renderSpecs() {
    /* Explicit roles: on phones the CSS turns the table into stacked cards
       (display:block), which would otherwise drop table semantics in Safari. */
    var head = '<thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader"><span class="sr-only">Feature</span></th>' +
      KW.MODEL_ORDER.map(function (id) { return '<th scope="col" role="columnheader" data-m="' + id + '">' + M[id].short + '</th>'; }).join('') +
      '</tr></thead>';
    var rows = KW.SPEC_ROWS.map(function (row) {
      return '<tr role="row"><th scope="row" role="rowheader">' + row[1] + '</th>' +
        KW.MODEL_ORDER.map(function (id) {
          return '<td role="cell" data-m="' + id + '" data-label="' + M[id].short + '">' + M[id].specs[row[0]] + '</td>';
        }).join('') + '</tr>';
    }).join('');
    var table = $('#spec-table');
    table.setAttribute('role', 'table');
    table.setAttribute('aria-label', 'Specifications by model');
    table.innerHTML = head + '<tbody role="rowgroup">' + rows + '</tbody>';
  }

  function renderReviews() {
    $('#reviews-list').innerHTML = KW.REVIEWS.map(function (r, n) {
      return '<figure class="review reveal" style="--i:' + n + '"><blockquote>' + r.quote + '</blockquote><figcaption>' + r.who + '</figcaption></figure>';
    }).join('');
  }

  function renderGallery(id) {
    var m = M[id];
    var items = [];
    var html = m.slots.map(function (slot, i) {
      var s = KW.SLOTS[slot];
      var alt = m.name + ', ' + s.label.toLowerCase();
      items.push({ src: KW.img(id, slot), alt: alt, caption: m.short + ' · ' + s.label, w: s.w, h: s.h });
      return '<button type="button" class="tile" data-slot="' + slot + '" data-i="' + i + '" aria-label="Open photo: ' + alt + '">' +
        '<img src="' + KW.img(id, slot) + '" alt="' + alt + '" width="' + s.w + '" height="' + s.h + '" loading="lazy" decoding="async">' +
        '<span class="tile-cap">' + s.label + '</span></button>';
    }).join('');
    $('#gallery-grid').innerHTML = html;
    if (KW.gallery) KW.gallery.setItems(items);
  }

  /* ---------- keep radios of the three groups in sync ---------- */
  function syncRadios(id) {
    $$('input[type="radio"][name="hero-model"], input[type="radio"][name="compare-model"], input[type="radio"][name="buy-model"]')
      .forEach(function (r) { r.checked = (r.value === id); });
  }

  /* ---------- the one function that re-themes the page for a model ---------- */
  function applyModel(id, instant) {
    var m = M[id];

    $$('[data-bind]').forEach(function (el) {
      var key = el.getAttribute('data-bind');
      el.textContent = key === 'priceText' ? priceText(m) : m[key];
    });

    swapImage($('#hero-img'), $('#hero-media'), KW.img(id, 'hero'), m.name + ', front view', instant);
    var buyImg = $('#buy-img');
    swapImage(buyImg, buyImg, KW.img(id, 'hero'), m.name, instant);

    $$('#spec-table [data-m]').forEach(function (cell) { cell.classList.toggle('sel', cell.getAttribute('data-m') === id); });

    var grid = $('#gallery-grid');
    if (instant || reduce.matches) {
      renderGallery(id);
    } else {
      grid.classList.add('swapping');
      setTimeout(function () { renderGallery(id); grid.classList.remove('swapping'); }, 220);
    }

    syncRadios(id);
    if (KW.motion) KW.motion.updateCounts(id);
  }

  KW.render = {
    syncRadios: syncRadios,
    init: function () {
      renderChips();
      renderCards();
      renderSpecs();
      renderReviews();

      /* One delegated listener handles every model radio on the page. */
      document.addEventListener('change', function (e) {
        var t = e.target;
        if (t && t.matches && t.matches('input[type="radio"][name$="-model"]')) KW.state.set(t.value);
      });

      KW.state.subscribe(function (id) { applyModel(id, false); });
      applyModel(KW.state.model, true);
    }
  };
})();
