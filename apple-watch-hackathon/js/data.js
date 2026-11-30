/* ==========================================================================
   data.js - the single source of truth for every fact on the page.

   >>> VERIFY BEFORE PRESENTING <<<
   Specs, sizes and model line-up below were drafted from memory (knowledge
   ends ~June 2026). Check them against apple.com and edit here only - nothing
   is hard-coded in the HTML. A `price` of null renders as "Pricing soon".

   PHOTOS: placeholders are SVGs. When your real photos are in
   assets/img/<model>/<slot>.webp change IMG_EXT below from 'svg' to 'webp'.
   ========================================================================== */
(function () {
  'use strict';
  var KW = (window.KW = window.KW || {});

  /* 'svg' = placeholders. Use 'webp' | 'jpg' | 'png' for real photos. */
  KW.IMG_EXT = 'svg';
  /* Optional per-model override, e.g. { ultra3: 'png' } */
  KW.IMG_EXT_BY_MODEL = {};

  /* Image slots and the fixed ratio the layout reserves for each. */
  KW.SLOTS = {
    hero:      { w: 800, h: 1000, label: 'Front view' },
    face:      { w: 800, h: 800,  label: 'Watch face' },
    side:      { w: 800, h: 1000, label: 'Side profile' },
    detail:    { w: 900, h: 600,  label: 'Band and case detail' },
    lifestyle: { w: 900, h: 600,  label: 'On the wrist' }
  };

  KW.MODEL_ORDER = ['series11', 'ultra3', 'se3'];
  KW.DEFAULT_MODEL = 'series11';

  KW.MODELS = {
    series11: {
      id: 'series11',
      short: 'Series 11',
      name: 'Apple Watch Series 11',
      tagline: 'The everyday all-rounder',
      pitch: 'Slim, bright and smart enough to notice what you miss. Built for every hour of the day.',
      price: null,                                   // VERIFY e.g. 'From ₹46,900'
      sizes: ['42 mm', '46 mm'],                     // VERIFY
      slots: ['hero', 'face', 'side', 'detail', 'lifestyle'],
      stats: { battery: 24, water: 50, nits: 2000 }, // VERIFY
      specs: {                                       // VERIFY every value
        display: 'Always-On LTPO OLED',
        brightness: 'Up to 2,000 nits',
        case: 'Aluminium or titanium',
        battery: 'Up to 24 hours',
        water: '50 metres',
        health: 'ECG, heart rate, sleep score, temperature sensing',
        connectivity: 'Wi-Fi, Bluetooth, optional 5G cellular',
        sizes: '42 mm and 46 mm'
      }
    },
    ultra3: {
      id: 'ultra3',
      short: 'Ultra 3',
      name: 'Apple Watch Ultra 3',
      tagline: 'Made for the edge of everything',
      pitch: 'A titanium case, the brightest display and a battery that outlasts the weekend. Built for the trail, the deep and the summit.',
      price: null,                                   // VERIFY
      sizes: ['49 mm'],                              // VERIFY
      slots: ['hero', 'face', 'side', 'detail', 'lifestyle'],
      stats: { battery: 42, water: 100, nits: 3000 }, // VERIFY
      specs: {
        display: 'Always-On wide-angle LTPO OLED',
        brightness: 'Up to 3,000 nits',
        case: 'Titanium',
        battery: 'Up to 42 hours',
        water: '100 metres, dive-rated',
        health: 'ECG, heart rate, sleep score, temperature sensing, depth gauge',
        connectivity: 'Dual-frequency GPS, 5G cellular, satellite SOS',
        sizes: '49 mm'
      }
    },
    se3: {
      id: 'se3',
      short: 'SE 3',
      name: 'Apple Watch SE 3',
      tagline: 'Everything essential, nothing extra',
      pitch: 'The core experience at the friendliest price. Fitness, safety and connection without the frills.',
      price: null,                                   // VERIFY
      sizes: ['40 mm', '44 mm'],                     // VERIFY
      slots: ['hero', 'face', 'side', 'detail', 'lifestyle'],
      stats: { battery: 18, water: 50, nits: 1000 }, // VERIFY
      specs: {
        display: 'Always-On OLED',
        brightness: 'Up to 1,000 nits',
        case: 'Aluminium',
        battery: 'Up to 18 hours',
        water: '50 metres',
        health: 'Heart rate, sleep score, temperature sensing',
        connectivity: 'Wi-Fi, Bluetooth, optional 5G cellular',
        sizes: '40 mm and 44 mm'
      }
    }
  };

  /* Row order + labels for the specification table. */
  KW.SPEC_ROWS = [
    ['display', 'Display'],
    ['brightness', 'Peak brightness'],
    ['case', 'Case'],
    ['battery', 'Battery'],
    ['water', 'Water resistance'],
    ['health', 'Health sensing'],
    ['connectivity', 'Connectivity'],
    ['sizes', 'Sizes']
  ];

  /* Placeholder testimonials - clearly labelled as samples in the UI. */
  KW.REVIEWS = [
    { quote: 'I stopped checking my phone every ten minutes. The right thing shows up on my wrist exactly when I need it.', who: 'Sample review · Commuter' },
    { quote: 'Training feels different when your pace, heart rate and recovery are one glance away.', who: 'Sample review · Marathon trainee' },
    { quote: 'It is the first gadget that is quietly thoughtful. Clean, calm and genuinely useful on a long day.', who: 'Sample review · Designer' }
  ];

  /* Path helper: assets/img/<model>/<slot>.<ext> */
  KW.img = function (model, slot) {
    var ext = KW.IMG_EXT_BY_MODEL[model] || KW.IMG_EXT;
    return 'assets/img/' + model + '/' + slot + '.' + ext;
  };
})();
