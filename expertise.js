/* THE SPATIO — Expertise explorer. All content is in HTML for accessible fallback. */
(function () {
  'use strict';
  const page = document.querySelector('.ex-page');
  const tabList = document.querySelector('[data-ex-tabs]');
  const tabs = Array.from(document.querySelectorAll('[data-ex-tab]'));
  const panels = Array.from(document.querySelectorAll('[data-ex-panel]'));
  if (!page || !tabList || tabs.length !== panels.length || !tabs.length) return;
  const dialog = document.getElementById('ex-lightbox');
  const dialogImage = document.getElementById('ex-lightbox-image');
  const dialogTitle = document.getElementById('ex-lightbox-title');
  const dialogCaption = document.getElementById('ex-lightbox-caption');
  const dialogSource = document.getElementById('ex-lightbox-source');
  let currentGallery = null, dialogTrigger = null;
  const galleryStates = new Map();

  function hashId() {
    try { return decodeURIComponent(location.hash.slice(1)); } catch (_) { return ''; }
  }
  function updateHash(id) {
    try { history.replaceState(null, '', '#' + id); } catch (_) { /* local-file browsers may restrict history */ }
  }
  function selectTab(index, options = {}) {
    if (index < 0 || index >= tabs.length) return;
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
    });
    if (options.focus) tabs[index].focus();
    if (options.hash) updateHash(panels[index].id);
  }
  function selectLinkedTab() {
    const index = panels.findIndex(panel => panel.id === hashId());
    if (index >= 0) selectTab(index);
    return index;
  }
  tabList.setAttribute('role', 'tablist');
  tabs.forEach((tab, index) => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[index].id);
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', tab.id);
    panels[index].tabIndex = 0;
    tab.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      selectTab(index, {hash: true});
      if (window.matchMedia('(max-width: 991px)').matches) {
        panels[index].scrollIntoView({block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
      }
    });
    tab.addEventListener('keydown', (event) => {
      let next;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else if (event.key === ' ' || event.key === 'Enter') next = index;
      else return;
      event.preventDefault();
      selectTab(next, {focus: true, hash: true});
    });
  });
  if (selectLinkedTab() < 0) selectTab(0);
  window.addEventListener('hashchange', selectLinkedTab);
  function syncOrientation() {
    tabList.setAttribute('aria-orientation', window.matchMedia('(max-width: 991px)').matches ? 'horizontal' : 'vertical');
  }
  syncOrientation(); window.addEventListener('resize', syncOrientation);

  function showSlide(gallery, requested) {
    const state = galleryStates.get(gallery);
    if (!state) return;
    state.index = (requested + state.slides.length) % state.slides.length;
    state.slides.forEach((slide, i) => { slide.hidden = i !== state.index; });
    state.choices.forEach((choice, i) => { choice.setAttribute('aria-pressed', String(i === state.index)); });
    state.count.textContent = `${state.index + 1} / ${state.slides.length}`;
    if (currentGallery === gallery && dialog.open) updateLightbox();
  }
  function updateLightbox() {
    const state = galleryStates.get(currentGallery);
    if (!state) return;
    const slide = state.slides[state.index];
    const image = slide.querySelector('img');
    const caption = slide.querySelector('figcaption');
    const cap = caption.querySelector('span').cloneNode(true);
    const link = cap.querySelector('a');
    if (link) link.remove();
    dialogImage.src = image.getAttribute('src');
    dialogImage.alt = image.alt;
    dialogTitle.textContent = caption.querySelector('strong').textContent;
    dialogCaption.textContent = cap.textContent.trim();
    const source = caption.querySelector('a');
    dialogSource.hidden = !source;
    if (source) dialogSource.href = source.href; else dialogSource.removeAttribute('href');
  }
  document.querySelectorAll('.ex-gallery').forEach((gallery) => {
    const slides = [...gallery.querySelectorAll('[data-slide]')];
    const choices = [...gallery.querySelectorAll('[data-image-choice]')];
    const count = gallery.querySelector('.ex-gallery-count');
    if (!slides.length || choices.length !== slides.length || !count) return;
    const state = {slides, choices, count, index: 0}; galleryStates.set(gallery, state);
    choices.forEach((choice, i) => choice.addEventListener('click', () => showSlide(gallery, i)));
    gallery.querySelector('[data-gallery-prev]').addEventListener('click', () => showSlide(gallery, state.index - 1));
    gallery.querySelector('[data-gallery-next]').addEventListener('click', () => showSlide(gallery, state.index + 1));
    gallery.querySelectorAll('[data-zoom]').forEach(button => button.addEventListener('click', () => {
      currentGallery = gallery;
      dialogTrigger = button;
      updateLightbox();
      dialog.showModal();
      document.body.style.overflow = 'hidden';
      dialog.querySelector('.ex-lightbox-close').focus();
    }));
    showSlide(gallery, 0);
  });
  if (dialog && typeof dialog.showModal === 'function') {
    dialog.querySelector('.ex-lightbox-close').addEventListener('click', () => dialog.close());
    dialog.querySelector('[data-lightbox-prev]').addEventListener('click', () => { const s = galleryStates.get(currentGallery); if (s) showSlide(currentGallery, s.index - 1); });
    dialog.querySelector('[data-lightbox-next]').addEventListener('click', () => { const s = galleryStates.get(currentGallery); if (s) showSlide(currentGallery, s.index + 1); });
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('keydown', event => {
      const s = galleryStates.get(currentGallery); if (!s) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); showSlide(currentGallery, s.index + (event.key === 'ArrowRight' ? 1 : -1)); }
    });
    dialog.addEventListener('close', () => {
      document.body.style.overflow = '';
      const s = galleryStates.get(currentGallery);
      const activeZoom = s && s.slides[s.index].querySelector('[data-zoom]');
      if (activeZoom) activeZoom.focus(); else if (dialogTrigger) dialogTrigger.focus();
      currentGallery = null; dialogTrigger = null;
    });
  } else { document.querySelectorAll('[data-zoom]').forEach(button => { button.hidden = true; }); }
  page.classList.add('ex-interactive');
  // Keep the shared Bootstrap mobile navigation behavior.
  const navigation = document.getElementById('nav');
  if (navigation) navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    if (typeof bootstrap !== 'undefined' && navigation.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(navigation, {toggle:false}).hide();
  }));
}());
