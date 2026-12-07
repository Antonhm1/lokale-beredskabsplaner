(function () {
  var isInBlog = window.location.pathname.indexOf('/blog/') !== -1;
  var p = isInBlog ? '../' : '';

  var footerEl = document.querySelector('footer.site-footer');
  if (!footerEl) return;

  var partners = [
    ['https://gnf.green/', 'img/Tyge Mortensen (2).jpeg', 'Grønne Nabofællesskaber'],
    ['https://samsik.dk/', 'img/Tyge Mortensen.jpeg', 'Styrelsen for Samfundssikkerhed'],
    ['https://www.tygemortensen.dk/', 'img/image.png', 'Landsby Højskolen'],
    ['https://www.democracyx.dk/', 'img/Screenshot 2026-04-08 at 09.43.36.png', 'Democracy X'],
    ['https://www.landdistrikterne.dk/', 'img/Landdistrikternes Fællesråd Sort.png', 'Landdistrikternes Fællesråd'],
    ['https://www.folkekirken.dk/', 'img/Folkekirken Logo.jpg', 'Folkekirken']
  ];

  var logos = partners.map(function (x) {
    return '<a href="' + x[0] + '" target="_blank" rel="noopener noreferrer">' +
      '<img src="' + p + x[1] + '" alt="' + x[2] + '" loading="lazy"></a>';
  }).join('');

  footerEl.innerHTML =
    '<div class="footer-inner">' +
      '<div class="footer-cols">' +
        '<div class="footer-col footer-col--about">' +
          '<a class="footer-brand" href="' + p + 'index.html">' +
            '<img src="' + p + 'img/logos/lokalt-beredskab-icon.png" alt="">' +
            '<span>Lokalt<br>Beredskab</span>' +
          '</a>' +
          '<p>Hjælp til lokalsamfund, der vil lave deres egen beredskabsplan – så naboer kan stå sammen, når krisen rammer.</p>' +
        '</div>' +
        '<div class="footer-col">' +
          '<h4>Kontakt</h4>' +
          '<p>Tyge Mortensen<br>' +
            '<a href="mailto:tygemortensen@gmail.com">tygemortensen@gmail.com</a><br>' +
            '<a href="tel:+4560915845">+45 60 91 58 45</a></p>' +
        '</div>' +
        '<div class="footer-col">' +
          '<h4>Genveje</h4>' +
          '<ul>' +
            '<li><a href="' + p + 'Drejebog%20Nov%202026.pdf" download>Drejebogen (PDF)</a></li>' +
            '<li><a href="' + p + 'skabeloner.html">Skabeloner</a></li>' +
            '<li><a href="' + p + 'index.html#beredskabsplaner">Beredskabsplaner</a></li>' +
            '<li><a href="' + p + 'links.html">Links</a></li>' +
            '<li><a href="' + p + 'kontakt.html">Kontakt</a></li>' +
          '</ul>' +
        '</div>' +
      '</div>' +
      '<div class="footer-partners">' +
        '<p class="footer-partners-label">I samarbejde med</p>' +
        '<div class="footer-logos">' + logos + '</div>' +
      '</div>' +
      '<p class="footer-bottom">&copy; ' + new Date().getFullYear() +
        ' Lokalt Beredskab &middot; Grønne Nabofællesskaber &amp; Landsbyhøjskolen &middot; Støttet af Styrelsen for Samfundssikkerhed</p>' +
    '</div>';
})();
