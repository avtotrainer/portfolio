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
  });
})();
