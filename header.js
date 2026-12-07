(function () {
  var path = window.location.pathname;
  var isInBlog = path.indexOf('/blog/') !== -1;
  var prefix = isInBlog ? '../' : '';
  var filename = path.split('/').pop() || '';

  var isKontakt = filename === 'kontakt.html';
  var isSkabeloner = filename === 'skabeloner.html';
  var isLinks = filename === 'links.html';
  var isVideo = /^video-/.test(filename);
  var isPlan = isInBlog && !isVideo;
  var isIndex = !isKontakt && !isSkabeloner && !isLinks && !isInBlog;

  function a(cond) { return cond ? ' class="active"' : ''; }

  var headerEl = document.querySelector('header');
  if (!headerEl) return;

  headerEl.innerHTML =
    '<a class="logo" href="' + prefix + 'index.html">' +
      '<img src="' + prefix + 'img/logos/lokalt-beredskab-icon.png" alt="Lokalt Beredskab logo">' +
      '<span class="logo-text">Lokalt<br>Beredskab</span>' +
    '</a>' +
    '<button class="burger" aria-label="Åbn menu" aria-expanded="false">' +
      '<span></span><span></span><span></span>' +
    '</button>' +
    '<nav>' +
      '<a href="' + prefix + 'index.html"' + a(isIndex) + '>Hjem</a>' +
      '<a href="' + prefix + 'index.html#beredskabsplaner"' + a(isPlan) + '>Planer</a>' +
      '<a href="' + prefix + 'skabeloner.html"' + a(isSkabeloner) + '>Skabeloner</a>' +
      '<a href="' + prefix + 'index.html#videoer"' + a(isVideo) + '>Videoer</a>' +
      '<a href="' + prefix + 'links.html"' + a(isLinks) + '>Links</a>' +
      '<a href="' + prefix + 'index.html#om">Om</a>' +
      '<a href="' + prefix + 'kontakt.html"' + a(isKontakt) + '>Kontakt</a>' +
    '</nav>';

  var burger = headerEl.querySelector('.burger');

  burger.addEventListener('click', function () {
    var open = headerEl.classList.toggle('nav-open');
    burger.setAttribute('aria-expanded', String(open));
  });

  headerEl.querySelectorAll('nav a').forEach(function (link) {
    link.addEventListener('click', function () {
      headerEl.classList.remove('nav-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  if (!isIndex) return;

  var navLinks = Array.from(headerEl.querySelectorAll('nav a'));

  // Markér menupunktet for et anker; findes der intet punkt til ankeret, er det "Hjem"
  function setActive(hash) {
    var target = navLinks.filter(function (link) {
      return hash && link.getAttribute('href') === 'index.html' + hash;
    })[0] || navLinks[0];
    navLinks.forEach(function (link) { link.classList.toggle('active', link === target); });
  }

  setActive(window.location.hash);

  // Menupunktet skifter kun, når man klikker – aldrig mens man scroller
  window.addEventListener('hashchange', function () {
    setActive(window.location.hash);
  });
  navLinks.forEach(function (link) {
    var href = link.getAttribute('href');
    if (href.indexOf('index.html') !== 0) return;
    link.addEventListener('click', function () {
      setActive(href.slice('index.html'.length));
    });
  });
})();
