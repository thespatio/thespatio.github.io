/* THE SPATIO — image fallbacks and mobile navigation */
(() => {
  'use strict';
  // If an original photograph is missing, retain the technical graphic beneath it.
  document.querySelectorAll('.sv-visual img, .sv-hero-photo img').forEach(img => {
    const fail = () => { img.hidden = true; };
    img.addEventListener('error', fail);
    if (img.complete && !img.naturalWidth) fail();
  });
  const nav = document.getElementById('nav');
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    if (nav.classList.contains('show') && window.bootstrap) bootstrap.Collapse.getOrCreateInstance(nav, {toggle:false}).hide();
  }));
})();
