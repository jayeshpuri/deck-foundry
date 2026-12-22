/* ==========================================================================
   Deck Foundry — HTML slide template
   Reveal setup + jump menu + three small live controls
   No build step. Everything runs locally.
   ========================================================================== */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ------------------------------------------------------------------ Reveal */
  if (window.Reveal) {
    Reveal.initialize({
      width: 1440,
      height: 810,
      margin: 0.02,
      minScale: 0.2,
      maxScale: 2.0,
      center: false,

      controls: true,
      controlsTutorial: false,
      progress: true,
      slideNumber: 'c / t',

      hash: true,
      respondToHashChanges: true,
      history: true,
      keyboard: true,
      overview: true,
      touch: true,
      fragments: false,

      transition: 'fade',
      transitionSpeed: 'default',
      backgroundTransition: 'fade',
      autoSlide: 0
    });
  }

  /* ------------------------------------------------------------------ Cover: decision chooser */
  const DECISIONS = {
    cook: 'A five-line design plan: palette, type, layout, colour meaning, motion. Then I build without asking again.',
    pick: 'Four quick choices, one at a time: occasion and light/dark, palette, type pairing, then density and motion. Then I build.',
    compare: 'Three named art directions for the same brief: palette hexes, type, layout, motion. Pick one or remix two.'
  };

  function initDecision() {
    const buttons = $$('.decision');
    const readout = $('#decision-readout');
    if (!buttons.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.choice;
        buttons.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-selected', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        if (readout && DECISIONS[key]) readout.textContent = DECISIONS[key];
      });
    });
  }

  /* ------------------------------------------------------------------ Tokens: accent switcher */
  const ACCENTS = {
    cobalt: { blue: '#2438FF', blue2: '#1729C9', blueBright: '#7B8CFF', blueSoft: 'rgba(36,56,255,.09)' },
    violet: { blue: '#5B3DF5', blue2: '#4128C7', blueBright: '#A797FF', blueSoft: 'rgba(91,61,245,.09)' },
    rose: { blue: '#D83A6A', blue2: '#AE2A53', blueBright: '#FF8AA8', blueSoft: 'rgba(216,58,106,.09)' }
  };

  function initAccents() {
    const buttons = $$('[data-accent]');
    const hex = $('#accent-hex');
    if (!buttons.length) return;

    function apply(key) {
      const accent = ACCENTS[key];
      if (!accent) return;
      const root = document.documentElement.style;
      root.setProperty('--blue', accent.blue);
      root.setProperty('--blue-2', accent.blue2);
      root.setProperty('--blue-bright', accent.blueBright);
      root.setProperty('--blue-soft', accent.blueSoft);
      if (hex) hex.textContent = accent.blue;
      buttons.forEach((b) => b.classList.toggle('active', b.dataset.accent === key));
    }

    buttons.forEach((btn) => btn.addEventListener('click', () => apply(btn.dataset.accent)));
  }

  /* ------------------------------------------------------------------ Pace planner */
  function initPace() {
    const slider = $('#pace-min-slider');
    if (!slider) return;

    const out = $('#pace-min-out');
    const hero = $('#pace-slides');
    const sub = $('#pace-sub');
    const range = $('#pace-range');
    const contentTime = $('#pace-content-time');
    const qaTime = $('#pace-qa-time');
    const contentLabel = $('#pace-content-label');
    const qaLabel = $('#pace-qa-label');
    const contentBar = $('#pace-content-bar');
    const qaBar = $('#pace-qa-bar');

    function syncRange() {
      const min = Number(slider.min || 0);
      const max = Number(slider.max || 100);
      const pct = max === min ? 0 : ((Number(slider.value) - min) / (max - min)) * 100;
      slider.style.setProperty('--pct', `${Math.max(0, Math.min(100, pct)).toFixed(1)}%`);
    }

    function update() {
      syncRange();
      const minutes = Number(slider.value);
      const qa = Math.max(1, Math.round(minutes * 0.2));
      const content = Math.max(1, minutes - qa);
      const slides = Math.max(2, Math.round(content / 2));
      const low = Math.max(2, Math.round(content / 2.4));
      const high = Math.max(low + 1, Math.round(content / 1.6));
      const contentShare = (content / minutes) * 100;
      const qaShare = (qa / minutes) * 100;

      if (out) out.textContent = `${minutes} min`;
      if (hero) hero.textContent = String(slides);
      if (sub) sub.textContent = `for a ${minutes}-minute slot, leaving ${qa} min for questions.`;
      if (range) range.textContent = `${low}–${high}`;
      if (contentTime) contentTime.textContent = `${content} min`;
      if (qaTime) qaTime.textContent = `${qa} min`;
      if (contentLabel) contentLabel.textContent = `content · ${content} min`;
      if (qaLabel) qaLabel.textContent = `questions · ${qa} min`;
      if (contentBar) contentBar.style.width = `${contentShare.toFixed(1)}%`;
      if (qaBar) qaBar.style.width = `${qaShare.toFixed(1)}%`;
    }

    slider.addEventListener('input', update);
    update();
  }

  /* ------------------------------------------------------------------ Slide jump menu */
  function initJumpMenu() {
    const slideNumEl = $('.reveal .slide-number');
    if (!slideNumEl || !window.Reveal) return;
    slideNumEl.title = 'Click to switch slides';

    const menu = document.createElement('div');
    menu.id = 'slideJumpMenu';
    menu.className = 'slide-jump-menu';
    menu.setAttribute('role', 'dialog');
    menu.setAttribute('aria-label', 'Switch to any slide');

    const allSlides = Reveal.getHorizontalSlides();
    const head = document.createElement('div');
    head.className = 'sjm-head';
    const headText = document.createElement('span');
    headText.textContent = `Jump to slide (${allSlides.length})`;
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'sjm-close';
    closeBtn.textContent = 'Esc';
    head.appendChild(headText);
    head.appendChild(closeBtn);
    menu.appendChild(head);

    const grid = document.createElement('div');
    grid.className = 'sjm-grid';
    const itemBtns = allSlides.map((sec, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sjm-item';
      b.dataset.slideIdx = String(idx);
      const num = document.createElement('span');
      num.className = 'sjm-num';
      num.textContent = String(idx + 1).padStart(2, '0');
      const title = document.createElement('span');
      title.className = 'sjm-title';
      title.textContent = sec.dataset.title || `Slide ${idx + 1}`;
      b.appendChild(num);
      b.appendChild(title);
      b.addEventListener('click', () => {
        Reveal.slide(idx);
        menu.classList.remove('open');
      });
      grid.appendChild(b);
      return b;
    });
    menu.appendChild(grid);
    document.body.appendChild(menu);

    const syncActive = () => {
      const cur = Reveal.getIndices().h;
      itemBtns.forEach((b) => b.classList.toggle('active', Number(b.dataset.slideIdx) === cur));
    };

    const toggleMenu = (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      syncActive();
      menu.classList.toggle('open');
    };

    slideNumEl.addEventListener('click', toggleMenu, true);
    closeBtn.addEventListener('click', () => menu.classList.remove('open'));
    Reveal.on('slidechanged', syncActive);

    document.addEventListener('click', (ev) => {
      if (menu.classList.contains('open') && !menu.contains(ev.target) && !slideNumEl.contains(ev.target)) {
        menu.classList.remove('open');
      }
    });

    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && menu.classList.contains('open')) {
        ev.preventDefault();
        ev.stopImmediatePropagation();
        menu.classList.remove('open');
      }
    }, true);
  }

  /* ------------------------------------------------------------------ Keyboard guard for controls */
  document.addEventListener('keydown', (ev) => {
    if (ev.key !== ' ') return;
    const target = ev.target;
    if (target && target.closest && target.closest('button, input, [role="button"], a, select, textarea')) {
      ev.stopPropagation();
    }
  }, true);

  /* ------------------------------------------------------------------ Boot */
  initDecision();
  initAccents();
  initPace();

  if (window.Reveal) {
    Reveal.on('ready', initJumpMenu);
  }
})();
