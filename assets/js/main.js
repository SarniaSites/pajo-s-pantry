/* Pajo's Pantry — small vanilla JS: header, menu, hero intro, the counter-to-platter
   scroll story, the catering platter explorer, lightbox and the order form. */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- hero intro: chalk draws itself once fonts are in ---------- */
  function ready() { document.body.classList.add('is-ready'); }
  if (document.fonts && document.fonts.ready) {
    Promise.race([document.fonts.ready, new Promise(function (r) { setTimeout(r, 900); })]).then(ready);
  } else { ready(); }

  /* ---------- header: shrinks on scroll, shows the active section ---------- */
  var header = $('.site-header');
  var bar = $('.mobile-bar');
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('scrolled', y > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var links = $$('.nav-link');
  if ('IntersectionObserver' in window) {
    var secIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['counter', 'catering', 'december', 'contact'].forEach(function (id) { var el = document.getElementById(id); if (el) secIO.observe(el); });

    // the mobile call bar stays out of the way while the hero buttons or the order pad are on screen
    var pad = $('.pad'), heroCta = $('.hero-cta'), padOn = false, heroOn = true;
    var barIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.target === pad) padOn = e.isIntersecting; else heroOn = e.isIntersecting; });
      if (bar) bar.classList.toggle('hide', padOn || heroOn);
    }, { threshold: 0.1 });
    if (pad) barIO.observe(pad);
    if (heroCta) barIO.observe(heroCta);
  }

  /* ---------- mobile menu ---------- */
  var toggle = $('.menu-toggle'), menu = $('#mobile-menu');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggle.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
    if (open) { menu.hidden = false; header.classList.add('scrolled'); } else { menu.hidden = true; onScroll(); }
  }
  if (toggle && menu) {
    toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });
  }

  /* ---------- hero: layered pieces drift a little with the cursor (fine pointers only) ---------- */
  if (!reduce && window.matchMedia('(pointer: fine)').matches) {
    var hero = $('.hero'), layers = $$('.hero .parallax'), raf = 0;
    hero.addEventListener('pointermove', function (e) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        var r = hero.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        layers.forEach(function (l) {
          var d = +l.getAttribute('data-depth') || 10;
          l.style.translate = (x * d).toFixed(1) + 'px ' + (y * d).toFixed(1) + 'px';
        });
      });
    });
  }

  /* ---------- one-off reveals (the ham drawing, the pinned photo) ---------- */
  var reveals = $$('.reveal-draw, .reveal-tilt');
  if ('IntersectionObserver' in window && !reduce) {
    var rIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rIO.unobserve(e.target); } });
    }, { threshold: 0.3 });
    reveals.forEach(function (el) { rIO.observe(el); });
  } else { reveals.forEach(function (el) { el.classList.add('in'); }); }

  /* ---------- signature: counter to platter ---------- */
  var build = $('#build');
  if (build) {
    // split the one drawn baguette into three clipped pieces
    var first = $('.p1 .clip', build), sandwich = $('.sandwich', build);
    $$('.clip', build).forEach(function (g) {
      g.setAttribute('clip-path', 'url(#' + g.getAttribute('data-clip') + ')');
      if (g !== first) g.appendChild(sandwich.cloneNode(true));
    });
    var steps = $$('.build-steps li', build), stage = -1;
    function setStage(s) {
      if (s === stage) return;
      stage = s;
      build.setAttribute('data-stage', String(s));
      steps.forEach(function (li, i) { li.classList.toggle('on', i === s); });
    }
    if (reduce) { setStage(3); build.style.height = 'auto'; }
    else {
      var ticking = false;
      function check() {
        ticking = false;
        var r = build.getBoundingClientRect();
        var total = r.height - window.innerHeight;
        var p = Math.min(1, Math.max(0, -r.top / total));
        if (r.top > window.innerHeight * 0.6) { build.removeAttribute('data-stage'); stage = -1; steps.forEach(function (li, i) { li.classList.toggle('on', i === 0); }); return; }
        setStage(p < 0.22 ? 0 : p < 0.48 ? 1 : p < 0.72 ? 2 : 3);
      }
      window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(check); } }, { passive: true });
      window.addEventListener('resize', check);
      check();
    }
  }

  /* ---------- catering platter explorer ---------- */
  var CATER = [
    { title: 'Mixed sandwich platters', body: 'Sandwiches and baguette pieces with a mix of fillings, cut and laid out so everyone can help themselves.', list: ['A mix of fillings on each platter', 'Cut into easy pieces, ready to put out', 'Honey roast ham, of course'] },
    { title: 'Savoury selections', body: 'A savoury spread to sit alongside the sandwiches, sized to how many are coming.', list: ['Goes with any sandwich platter', 'Tell us your numbers when you book'] },
    { title: 'Party food favourites', body: 'Party food favourites for birthdays, office dos and Christmas parties.', list: ['Birthdays, work dos and Christmas parties', 'Buffet-style, ready for the table'] },
    { title: 'Vegetarian and vegan options', body: 'Add vegetarian and vegan platters to any order, so every guest is catered for.', list: ['Mixed into any order', 'Tell us how many when you book'] },
    { title: 'Sweet treats', body: 'Something sweet to finish, with homemade pastries from the shop.', list: ['Homemade pastries', 'Rounds off a sandwich platter'] }
  ];
  var svg = $('.platter-svg'), tabs = $$('[role="tab"]'), panel = $('#cat-panel');
  if (svg && panel) {
    var wedges = $$('.wedge', svg), arts = $$('.wedge-art', svg);
    var fTitle = $('[data-f="title"]', panel), fBody = $('[data-f="body"]', panel), fList = $('[data-f="list"]', panel), body = $('.panel-body', panel);
    function show(i, focus) {
      var c = CATER[i];
      fTitle.textContent = c.title; fBody.textContent = c.body;
      fList.innerHTML = c.list.map(function (t) { return '<li class="flex gap-2"><svg class="mt-1 h-4 w-4 shrink-0 text-action" aria-hidden="true"><use href="#i-tick"/></svg><span>' + t + '</span></li>'; }).join('');
      body.classList.remove('panel-in'); void body.offsetWidth; body.classList.add('panel-in');
      tabs.forEach(function (t, j) { t.setAttribute('aria-selected', String(j === i)); t.tabIndex = j === i ? 0 : -1; });
      panel.setAttribute('aria-labelledby', 'tab-' + i);
      svg.classList.add('has-on');
      wedges.forEach(function (w, j) { w.classList.toggle('on', j === i); });
      arts.forEach(function (a, j) { a.classList.toggle('on', j === i); });
      if (focus) tabs[i].focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(i); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, n = tabs.length;
        if (k === 'ArrowDown' || k === 'ArrowRight') { e.preventDefault(); show((i + 1) % n, true); }
        if (k === 'ArrowUp' || k === 'ArrowLeft') { e.preventDefault(); show((i + n - 1) % n, true); }
      });
    });
    wedges.forEach(function (w, i) { w.addEventListener('click', function () { show(i); }); });
    show(0);
  }

  /* ---------- lightbox ---------- */
  var LB = [
    { src: 'images/work/christmas-baguette.webp', alt: 'Christmas baguette special: turkey, stuffing, sausages and cranberry in a baguette, with a pot of gravy', cap: 'Christmas baguette special' },
    { src: 'images/work/gift-voucher.webp', alt: 'Pajo’s Pantry Christmas gift voucher', cap: 'Christmas gift vouchers' },
    { src: 'images/work/platter.webp', alt: 'Catering platter with crackers, cheese, cured meats, fruit, eggs and a dip', cap: 'A catering platter' }
  ];
  var lb = $('.lb'), lbImg = $('.lb-img'), lbCap = $('.lb-cap'), cur = 0, lastFocus = null;
  function lbShow(i) {
    cur = (i + LB.length) % LB.length;
    lb.classList.add('swap');
    setTimeout(function () {
      lbImg.src = LB[cur].src; lbImg.alt = LB[cur].alt; lbCap.textContent = LB[cur].cap;
      lb.classList.remove('swap');
    }, reduce ? 0 : 120);
  }
  function lbOpen(i) { lastFocus = document.activeElement; lb.hidden = false; lbShow(i); document.body.style.overflow = 'hidden'; $('.lb-close').focus(); }
  function lbClose() { lb.hidden = true; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  $$('[data-lb]').forEach(function (b) { b.addEventListener('click', function () { lbOpen(+b.getAttribute('data-lb')); }); });
  if (lb) {
    $('.lb-close').addEventListener('click', lbClose);
    $('.lb-prev').addEventListener('click', function () { lbShow(cur - 1); });
    $('.lb-next').addEventListener('click', function () { lbShow(cur + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lbClose(); });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') lbClose();
      if (e.key === 'ArrowLeft') lbShow(cur - 1);
      if (e.key === 'ArrowRight') lbShow(cur + 1);
      if (e.key === 'Tab') { // keep focus inside
        var f = $$('button', lb), a = f.indexOf(document.activeElement);
        e.preventDefault(); f[(a + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
      }
    });
    var sx = null;
    lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 45) lbShow(cur + (dx < 0 ? 1 : -1));
    });
  }

  /* ---------- order form: inline validation, loading, then success ---------- */
  var form = $('#quote-form');
  if (form) {
    var fields = $$('.field', form);
    function validate(f) {
      var el = f.querySelector('input, select, textarea');
      if (!el || !el.required && !el.value) { f.classList.remove('invalid'); return true; }
      var ok = el.checkValidity() && (el.tagName !== 'SELECT' || el.value !== '');
      f.classList.toggle('invalid', !ok);
      el.setAttribute('aria-invalid', String(!ok));
      return ok;
    }
    fields.forEach(function (f) {
      var el = f.querySelector('input, select, textarea');
      if (!el) return;
      el.addEventListener('blur', function () { if (el.value) validate(f); });
      el.addEventListener('input', function () { if (f.classList.contains('invalid')) validate(f); });
      el.addEventListener('change', function () { validate(f); });
    });
    form.addEventListener('submit', function (e) {
      var bad = fields.filter(function (f) { return !validate(f); });
      if (bad.length) { e.preventDefault(); bad[0].querySelector('input, select, textarea').focus(); return; }
      var btn = $('.submit-btn', form), status = $('.form-status', form);
      if (!window.fetch) { btn.classList.add('loading'); return; }
      e.preventDefault();
      btn.classList.add('loading'); btn.disabled = true;
      status.textContent = 'Sending…';
      fetch('https://formsubmit.co/ajax/toby1@greggs.org', { method: 'POST', headers: { 'Accept': 'application/json' }, body: new FormData(form) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function () {
          form.classList.add('sent');
          status.innerHTML = '<svg class="done-tick h-6 w-6 text-action" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.2 4L19 7"/></svg>Order sent. We’ll be in touch.';
          btn.classList.remove('loading'); btn.querySelector('.lbl').textContent = 'Sent';
          setTimeout(function () { window.location.href = 'thanks.html'; }, 1600);
        })
        .catch(function () { btn.classList.remove('loading'); btn.disabled = false; status.textContent = ''; form.submit(); });
    });
  }
})();
