/* ==========================================================================
   state.js - ONE piece of shared state: which watch model is selected.

   Everything that depends on the model (hero, spec highlight, gallery, buy
   section, accent colour) subscribes here instead of talking to each other.
   The choice is mirrored to <html data-model> (drives the CSS accent) and
   saved to localStorage so it survives a reload.
   ========================================================================== */
(function () {
  'use strict';
  var KW = window.KW;
  var root = document.documentElement;
  var listeners = [];
  var current = root.getAttribute('data-model');
  if (!KW.MODELS[current]) current = KW.DEFAULT_MODEL;

  KW.state = {
    get model() { return current; },

    /* Change the model. `opts` is passed through to subscribers. */
    set: function (id, opts) {
      if (!KW.MODELS[id] || id === current) return;
      var prev = current;
      current = id;
      root.setAttribute('data-model', id);
      try { localStorage.setItem('kw-model', id); } catch (e) { /* private mode: fine */ }
      for (var i = 0; i < listeners.length; i++) listeners[i](id, prev, opts || {});
    },

    subscribe: function (fn) { listeners.push(fn); }
  };

  root.setAttribute('data-model', current);
})();
