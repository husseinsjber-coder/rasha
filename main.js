/* =========================================================
   RASHA | رَشّة — main.js
   قائمة الموبايل + فلترة العطور + أنيميشن الظهور + فورم واتساب
   من غير أي مكتبات.
   ========================================================= */
(function () {
  'use strict';

  var WA_NUMBER = '201022619531';

  /* ---------- السنة في الفوتر ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- الهيدر: ظل بعد ما ننزل شوية ---------- */
  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- قائمة الموبايل ---------- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('primaryNav');

  function setMenu(open) {
    if (!toggle || !nav) return;
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 900) setMenu(false);
    });
  }

  /* ---------- فلترة العطور ---------- */
  var grid = document.getElementById('productGrid');
  var emptyMsg = document.getElementById('productsEmpty');
  var chips = document.querySelectorAll('.chip[data-filter]');
  var cards = grid ? grid.querySelectorAll('.card') : [];

  function applyFilter(filter) {
    var visible = 0;
    cards.forEach(function (card) {
      var show = filter === 'all' || card.getAttribute('data-category') === filter;
      card.classList.toggle('is-hidden', !show);
      if (show) {
        visible++;
        card.classList.add('is-visible'); // عشان ميفضلش مخفي لو لسه مظهرش بالأنيميشن
      }
    });
    chips.forEach(function (chip) {
      var active = chip.getAttribute('data-filter') === filter;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (emptyMsg) emptyMsg.hidden = visible !== 0;
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      applyFilter(chip.getAttribute('data-filter'));
    });
  });

  /* كروت الأقسام (Men / Women / Unisex): تفلتر وتنزل على العطور */
  document.querySelectorAll('.cat[data-filter]').forEach(function (cat) {
    cat.addEventListener('click', function () {
      applyFilter(cat.getAttribute('data-filter'));
      var target = document.getElementById('bestsellers');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ---------- أنيميشن الظهور ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    // متصفح قديم أو Reduce motion: اظهر كل حاجة على طول
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- اللينك النشط في القائمة ---------- */
  var navLinks = document.querySelectorAll('.nav__link[href^="#"]');
  var sections = [];
  navLinks.forEach(function (link) {
    var sec = document.querySelector(link.getAttribute('href'));
    if (sec) sections.push({ link: link, sec: sec });
  });

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        sections.forEach(function (s) {
          s.link.classList.toggle('is-active', s.sec === entry.target);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s.sec); });
  }

  /* ---------- فورم واتساب ---------- */
  var form = document.getElementById('waForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('waName').value || '').trim();
      var msg = (document.getElementById('waMessage').value || '').trim();

      var text = 'السلام عليكم، ';
      if (name) text += 'أنا ' + name + '. ';
      text += msg ? msg : 'عايز أستفسر عن عطور RASHA | رَشّة.';

      var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
      window.open(url, '_blank', 'noopener');
    });
  }
})();
