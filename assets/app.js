/* Endemic Birds Dex — lightweight motion, theme and alert helpers (no dependencies). */
(function () {
  'use strict';
  window.__dex = true;
  var root = document.documentElement;
  var motion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

  /* ---------- Theme toggle ---------- */
  /* ---------- Header: hide on scroll down, show on scroll up ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var lastY = window.scrollY, ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var y = window.scrollY;
        if (y < 80) header.classList.remove('is-hidden');
        else if (y > lastY + 6) header.classList.add('is-hidden');
        else if (y < lastY - 6) header.classList.remove('is-hidden');
        if (Math.abs(y - lastY) > 6 || y < 80) lastY = y;
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- Theme toggle ---------- */
  var toggle = document.querySelector('[data-theme-toggle]');
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (toggle) {
      var dark = theme === 'dark';
      toggle.setAttribute('aria-pressed', String(dark));
      toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      toggle.title = dark ? 'Light mode' : 'Dark mode';
    }
  }
  applyTheme(root.getAttribute('data-theme') || 'light');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.classList.add('theme-switching');
      applyTheme(next);
      try { localStorage.setItem('dex-theme', next); } catch (e) {}
      window.setTimeout(function () { root.classList.remove('theme-switching'); }, 400);
    });
  }

  /* ---------- Alerts: auto-dismiss success messages ---------- */
  function dismiss(el) {
    if (!el || el.classList.contains('is-leaving')) return;
    if (!motion) { el.remove(); return; }
    el.style.height = el.offsetHeight + 'px';
    el.classList.add('is-leaving');
    el.addEventListener('transitionend', function (ev) {
      if (ev.propertyName === 'height') el.remove();
    });
    window.setTimeout(function () { el.remove(); }, 900); // fallback
  }
  document.querySelectorAll('.flash:not(.flash-error)').forEach(function (el) {
    var close = el.querySelector('.flash-close');
    if (close) close.addEventListener('click', function () { dismiss(el); });
    window.setTimeout(function () { dismiss(el); }, 4500);
  });

  /* ---------- Counting numbers ---------- */
  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (!motion || target === 0) { el.textContent = target; return; }
    var start = null, duration = 900;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) window.requestAnimationFrame(step);
    }
    el.textContent = '0';
    window.requestAnimationFrame(step);
  }

  /* ---------- Random species: swap into the featured card in place ---------- */
  var randomBtn = document.querySelector('[data-random]');
  var featured = document.querySelector('[data-featured]');
  if (randomBtn && featured && window.fetch) {
    var busy = false;
    var part = function (name) { return featured.querySelector('[data-f="' + name + '"]'); };
    randomBtn.addEventListener('click', function (ev) {
      ev.preventDefault();
      if (busy) return;
      busy = true;
      randomBtn.classList.add('is-loading');
      var base = randomBtn.getAttribute('href').split('?')[0];
      fetch(base + '?format=json&not=' + encodeURIComponent(featured.getAttribute('data-id')), { headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (s) {
          var apply = function () {
            featured.setAttribute('data-id', s.id);
            featured.href = s.url;
            part('label').textContent = 'Random species';
            part('name').textContent = s.common_name;
            part('sci').textContent = s.scientific_name;
            part('desc').textContent = s.description;
            var img = part('image');
            img.alt = s.common_name;
            img.hidden = !s.image;
            if (s.image) img.src = s.image;
            try {
              var params = new URLSearchParams(window.location.search);
              params.set('random', s.id);
              history.replaceState(null, '', '?' + params.toString() + '#featured');
            } catch (e) {}
            featured.classList.remove('is-swapping');
          };
          if (!motion) { apply(); return; }
          // Preload the image so the fade-in doesn't flash an empty frame.
          var pre = new Image();
          var go = function () { featured.classList.add('is-swapping'); window.setTimeout(apply, 220); };
          pre.onload = pre.onerror = go;
          if (s.image) pre.src = s.image; else go();
        })
        .catch(function () { window.location.href = randomBtn.href; })
        .then(function () {
          window.setTimeout(function () { busy = false; randomBtn.classList.remove('is-loading'); }, 260);
        });
    });
  }

  /* ---------- Bar stagger index ---------- */
  document.querySelectorAll('.bars').forEach(function (list) {
    Array.prototype.forEach.call(list.children, function (li, i) {
      li.style.setProperty('--j', Math.min(i, 16));
    });
  });

  /* ---------- Scroll reveals ---------- */
  var selector = [
    '.intro', '.random-row', '.today', '.filters', '.count', '.grid > li', '.empty',
    '.back', '.detail-img', '.detail-body',
    '.stat', '.panel',
    '.admin-head', '.admin-list > li', '.login', '.edit-form'
  ].join(',');
  var items = document.querySelectorAll(selector);

  function show(el, delay) {
    el.style.setProperty('--delay', delay + 'ms');
    el.classList.add('is-visible');
    el.querySelectorAll('[data-count]').forEach(countUp);
  }

  if (!motion || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    var batch = 0;
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      show(entry.target, Math.min(batch, 10) * 55);
      batch++;
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });

  var batch = 0;
  items.forEach(function (el) {
    // Already on screen: reveal immediately (staggered) instead of waiting for the observer.
    var r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) show(el, Math.min(batch++, 10) * 55);
    else observer.observe(el);
  });
})();
