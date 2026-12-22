// მობილური მენიუ
(function () {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
})();

// სარჩევი სტატიის H2 სათაურებიდან
(function () {
  var toc = document.querySelector('.toc');
  var prose = document.querySelector('.prose');
  if (!toc || !prose) return;
  var heads = prose.querySelectorAll('h2');
  if (heads.length < 2) return;
  var list = toc.querySelector('ol');
  var links = [];
  heads.forEach(function (h, i) {
    if (!h.id) h.id = 'section-' + (i + 1);
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = h.textContent;
    li.appendChild(a);
    list.appendChild(li);
    links.push(a);
  });
  toc.hidden = false;
  if (!('IntersectionObserver' in window)) return;
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id); });
    });
  }, { rootMargin: '0px 0px -70% 0px' });
  heads.forEach(function (h) { obs.observe(h); });
})();

// „კოპირება“ ღილაკი კოდის ბლოკებზე
(function () {
  if (!navigator.clipboard) return;
  document.querySelectorAll('.prose div.highlighter-rouge, .prose figure.highlight').forEach(function (block) {
    var code = block.querySelector('pre code') || block.querySelector('pre');
    if (!code) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'copy-btn';
    b.textContent = 'კოპირება';
    b.addEventListener('click', function () {
      navigator.clipboard.writeText(code.innerText).then(function () {
        b.textContent = 'დაკოპირდა ✓';
        setTimeout(function () { b.textContent = 'კოპირება'; }, 1500);
      });
    });
    block.appendChild(b);
    block.classList.add('has-copy');
  });
})();

// ბლოგის ფილტრი თემების მიხედვით
(function () {
  var btns = document.querySelectorAll('.chip-btn[data-filter]');
  var cards = document.querySelectorAll('[data-filter-grid] .post-card');
  var empty = document.querySelector('.filters-empty');
  if (!btns.length) return;
  function apply(tag) {
    var shown = 0;
    cards.forEach(function (c) {
      var ok = !tag || c.getAttribute('data-tag') === tag;
      c.hidden = !ok;
      if (ok) shown++;
    });
    btns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-filter') === tag ? 'true' : 'false'); });
    if (empty) empty.hidden = shown > 0;
    document.querySelectorAll('[data-filter-section]').forEach(function (sec) {
      sec.hidden = !sec.querySelector('.post-card:not([hidden])');
    });
  }
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      var tag = b.getAttribute('data-filter');
      apply(tag);
      history.replaceState(null, '', tag ? '#' + encodeURIComponent(tag) : location.pathname);
    });
  });
  var initial = decodeURIComponent(location.hash.slice(1));
  if (initial) apply(initial);
})();

// ცხრილი კლასით .cards — ტელეფონზე ბარათებად: ყოველ უჯრას სვეტის სათაური ეწერება
(function () {
  document.querySelectorAll('.prose table.cards').forEach(function (table) {
    var heads = Array.prototype.map.call(table.querySelectorAll('thead th'), function (th) { return th.textContent.trim(); });
    table.querySelectorAll('tbody tr').forEach(function (tr) {
      Array.prototype.forEach.call(tr.children, function (td, i) { if (heads[i]) td.setAttribute('data-label', heads[i]); });
    });
  });
})();
