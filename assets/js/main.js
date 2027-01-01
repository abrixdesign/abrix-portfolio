/* =========================================================
   Abrix — سلوك الصفحة
   (لا يحتاج تعديل عند تبديل الأعمال؛ البيانات في works-data.js)
   ========================================================= */
(function () {
  'use strict';

  var grid = document.getElementById('works-grid');
  var sportsGrid = document.getElementById('sports-grid');
  var filters = document.getElementById('filters');
  var catMap = {};
  var SPORTS = 'sports';
  function isSports(w) { return (w.categories || []).indexOf(SPORTS) !== -1; }
  CATEGORIES.forEach(function (c) { catMap[c.id] = c.label; });

  /* ---------- الفلتر ---------- */
  function usedCategories() {
    var seen = {};
    WORKS.forEach(function (w) {
      if (isSports(w)) return; /* الرياضة ليها سكشن لوحده */
      (w.categories || []).forEach(function (c) { seen[c] = true; });
    });
    return CATEGORIES.filter(function (c) { return seen[c.id]; });
  }

  var activeCat = 'all';

  function buildFilters() {
    if (!filters) return;
    var cats = usedCategories();
    if (cats.length < 2) { filters.hidden = true; return; }

    var html = '<button class="chip" type="button" data-cat="all" aria-pressed="true">الكل</button>';
    cats.forEach(function (c) {
      html += '<button class="chip" type="button" data-cat="' + c.id + '" aria-pressed="false">' + c.label + '</button>';
    });
    filters.innerHTML = html;

    filters.addEventListener('click', function (e) {
      var btn = e.target.closest('.chip');
      if (!btn) return;
      activeCat = btn.dataset.cat;
      Array.prototype.forEach.call(filters.children, function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      render();
    });
  }

  /* ---------- كروت الأعمال ---------- */
  function visibleWorks() {
    var base = WORKS.filter(function (w) { return !isSports(w); });
    if (activeCat === 'all') return base;
    return base.filter(function (w) {
      return (w.categories || []).indexOf(activeCat) !== -1;
    });
  }

  function sportsWorks() {
    return WORKS.filter(isSports);
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function cardHTML(w, i) {
    var label = w.tag || catMap[(w.categories || [])[0]] || '';
    return '<article class="work" role="button" tabindex="0" data-slug="' + esc(w.slug) + '" ' +
      'aria-label="افتح ' + esc(w.title) + '" style="animation-delay:' + (i * 45) + 'ms">' +
        '<div class="work-media">' +
          (label ? '<span class="work-tag">' + esc(label) + '</span>' : '') +
          '<img src="' + esc(w.cover) + '" alt="' + esc(w.title) + ' — ' + esc(label) + '" ' +
               'loading="lazy" decoding="async" width="800" height="1000">' +
        '</div>' +
        '<div class="work-body">' +
          '<h3>' + esc(w.title) + '</h3>' +
          '<p>' + esc(w.line) + '</p>' +
          '<span class="work-more">شوف العمل ←</span>' +
        '</div>' +
      '</article>';
  }

  function render() {
    if (grid) grid.innerHTML = visibleWorks().map(cardHTML).join('');
    if (sportsGrid) sportsGrid.innerHTML = sportsWorks().map(cardHTML).join('');
  }

  function bindGrid(el) {
    if (!el) return;
    el.addEventListener('click', function (e) {
      var card = e.target.closest('.work');
      if (card) openLightbox(card.dataset.slug);
    });
    el.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var card = e.target.closest('.work');
      if (card) { e.preventDefault(); openLightbox(card.dataset.slug); }
    });
  }
  bindGrid(grid);
  bindGrid(sportsGrid);

  /* ---------- المعرض ---------- */
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbCap = document.getElementById('lb-cap');
  var lbCount = document.getElementById('lb-count');
  var lbPrev = document.getElementById('lb-prev');
  var lbNext = document.getElementById('lb-next');
  var lbClose = document.getElementById('lb-close');
  var current = null;
  var index = 0;
  var lastFocus = null;

  function openLightbox(slug) {
    var work = WORKS.filter(function (w) { return w.slug === slug; })[0];
    if (!work) return;
    current = work;
    index = 0;
    lastFocus = document.activeElement;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    paint();
    lbClose.focus();
  }

  function paint() {
    var imgs = current.images && current.images.length ? current.images : [current.cover];
    lbImg.src = imgs[index];
    lbImg.alt = current.title + ' — ' + (index + 1);
    lbCap.textContent = current.title + ' — ' + current.line;
    lbCount.textContent = (index + 1) + ' / ' + imgs.length;
    var single = imgs.length < 2;
    lbPrev.style.visibility = single ? 'hidden' : 'visible';
    lbNext.style.visibility = single ? 'hidden' : 'visible';
  }

  function step(dir) {
    if (!current) return;
    var imgs = current.images && current.images.length ? current.images : [current.cover];
    index = (index + dir + imgs.length) % imgs.length;
    paint();
  }

  function closeLightbox() {
    lb.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    current = null;
  }

  lbNext && lbNext.addEventListener('click', function () { step(1); });
  lbPrev && lbPrev.addEventListener('click', function () { step(-1); });
  lbClose && lbClose.addEventListener('click', closeLightbox);
  lb && lb.addEventListener('click', function (e) {
    if (e.target === lb) closeLightbox();
  });

  document.addEventListener('keydown', function (e) {
    if (!lb || lb.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') step(1);
    if (e.key === 'ArrowRight') step(-1);
  });

  /* سحب بالإصبع */
  var tx = 0;
  lb && lb.addEventListener('touchstart', function (e) {
    tx = e.changedTouches[0].clientX;
  }, { passive: true });
  lb && lb.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) < 55) return;
    step(dx > 0 ? 1 : -1);
  }, { passive: true });

  /* ---------- الهيدر ---------- */
  var header = document.getElementById('site-header');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- ظهور العناصر ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    Array.prototype.forEach.call(revealEls, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(revealEls, function (el) { el.classList.add('is-in'); });
  }

  /* ---------- السنة ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- تشغيل ---------- */
  buildFilters();
  render();

  // لو حصل تغيير في الصور بعد التحميل، نضمن إن الكروت ظاهرة
  window.addEventListener('load', function () {
    Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) el.classList.add('is-in');
    });
  });
})();

