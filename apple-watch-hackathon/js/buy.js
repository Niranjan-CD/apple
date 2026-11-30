/* ==========================================================================
   buy.js - the "Make it yours" section: model + size pickers and a mock
   add-to-bag. Nothing is sent anywhere and nothing is stored.
   ========================================================================== */
(function () {
  'use strict';
  var KW = window.KW;
  var M = KW.MODELS;
  var chosenSize = {};      // model id -> size string
  var bagCount = 0;
  var toastTimer = null, btnTimer = null;

  function $(sel) { return document.querySelector(sel); }

  function sizeFor(id) {
    if (!chosenSize[id]) chosenSize[id] = M[id].sizes[0];
    return chosenSize[id];
  }

  function renderModels() {
    $('#buy-models').innerHTML = KW.MODEL_ORDER.map(function (id) {
      var m = M[id];
      return '<label class="mcard" style="--m:var(--m-' + id + ');--dot:var(--m-' + id + ')">' +
        '<input type="radio" name="buy-model" value="' + id + '">' +
        '<span class="mcard-body"><i class="dot"></i>' +
        '<span><span class="bm-name">' + m.name + '</span><br><span class="bm-tag">' + m.tagline + '</span></span>' +
        '</span></label>';
    }).join('');
  }

  function renderSizes(id) {
    var current = sizeFor(id);
    $('#buy-sizes').innerHTML = M[id].sizes.map(function (s) {
      return '<label class="seg"><input type="radio" name="buy-size" value="' + s + '"' + (s === current ? ' checked' : '') + '>' +
        '<span>' + s + '</span></label>';
    }).join('');
  }

  function renderSummary(id) {
    $('#buy-summary').textContent = M[id].name + ' · ' + sizeFor(id);
    $('#buy-price').textContent = KW.priceText(M[id]);
  }

  function refresh(id) {
    renderSizes(id);
    renderSummary(id);
    KW.render.syncRadios(id);
  }

  function toast(msg) {
    var t = $('#toast');
    t.innerHTML = '<i></i><span></span>';
    t.lastChild.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  function addToBag(e) {
    e.preventDefault();
    var id = KW.state.model;
    bagCount += 1;

    var badge = $('#bag-count');
    badge.textContent = String(bagCount);
    badge.classList.add('has');
    badge.classList.remove('bump');
    void badge.offsetWidth;                 // restart the bump animation
    badge.classList.add('bump');
    $('#bag-link').setAttribute('aria-label', 'Bag, ' + bagCount + (bagCount === 1 ? ' item' : ' items'));

    var btn = $('#add-btn');
    btn.classList.add('added');
    clearTimeout(btnTimer);
    btnTimer = setTimeout(function () { btn.classList.remove('added'); }, 1800);

    toast('Added ' + M[id].name + ' · ' + sizeFor(id) + ' to your bag');
  }

  KW.buy = {
    init: function () {
      renderModels();
      refresh(KW.state.model);

      $('#buy-sizes').addEventListener('change', function (e) {
        if (e.target.name !== 'buy-size') return;
        chosenSize[KW.state.model] = e.target.value;
        renderSummary(KW.state.model);
      });
      $('#buy-form').addEventListener('submit', addToBag);
      KW.state.subscribe(refresh);
    }
  };
})();
