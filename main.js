/* =========================================================
   RASHA | رَشّة — main.js
   جافاسكريبت بسيط: قائمة الموبايل، فلترة العطور،
   أنيميشن الظهور، وفورم واتساب.
   ========================================================= */
(function () {
  'use strict';

  var WA_NUMBER = '201022619531'; // رقم صاحب البراند بصيغة دولية بدون +

  /* ---------- 1. الهيدر: يتغير شكله مع السكرول ---------- */
  var header = document.getElementById('siteHeader');

  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 2. قائمة الموبايل ---------- */
  var nav = document.getElementById('primaryNav');
  var navToggle = document.getElementById('navToggle');

  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'فتح القائمة');
  }

  if (nav && navToggle) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
    });

    // اقفل القائمة بعد اختيار أي لينك
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeNav();
    });

    // اقفلها بـ Escape أو لما تدوس برّه
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeNav();
    });
    document.addEventListener('click', function (event) {
      if (!nav.classList.contains('is-open')) return;
      if (nav.contains(event.target) || navToggle.contains(event.target)) return;
      closeNav();
    });

    // لو الشاشة كبرت والقائمة مفتوحة، اقفلها
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 900) closeNav();
    });
  }

  /* ---------- 3. تحديد اللينك النشط في القائمة ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__link'));
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle(
            'is-active',
            link.getAttribute('href') === '#' + entry.target.id
          );
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (section) { sectionObserver.observe(section); });
  }

  /* ---------- 4. فلترة العطور (الأقسام + الشرائح) ---------- */
  var cards = Array.prototype.slice.call(document.querySelectorAll('#productGrid .card'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var catButtons = Array.prototype.slice.call(document.querySelectorAll('.cat'));
  var emptyNote = document.getElementById('productsEmpty');
  var grid = document.getElementById('productGrid');

  function applyFilter(filter) {
    var shown = 0;

    cards.forEach(function (card) {
      var match = filter === 'all' || card.getAttribute('data-category') === filter;
      card.classList.toggle('is-hidden', !match);
      if (match) shown += 1;
    });

    chips.forEach(function (chip) {
      var active = chip.getAttribute('data-filter') === filter;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', String(active));
    });

    if (emptyNote) emptyNote.hidden = shown > 0;

    // لو الكروت مخفية بالـ reveal، نضمن إنها ظاهرة بعد الفلترة
    cards.forEach(function (card) {
      if (!card.classList.contains('is-hidden')) card.classList.add('is-visible');
    });
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      applyFilter(chip.getAttribute('data-filter'));
    });
  });

  catButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var filter = button.getAttribute('data-filter');
      applyFilter(filter);
      if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ---------- 5. أنيميشن الظهور مع السكرول ---------- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  }

  /* ---------- 6. فورم واتساب ---------- */
  var form = document.getElementById('waForm');

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var name = (document.getElementById('waName').value || '').trim();
      var message = (document.getElementById('waMessage').value || '').trim();

      var text = 'السلام عليكم، أنا ' + (name || 'عايز أطلب') + '.';
      if (message) text += ' ' + message;

      window.open(
        'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text),
        '_blank',
        'noopener'
      );
    });
  }

  /* ---------- 7. سنة الفوتر ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
