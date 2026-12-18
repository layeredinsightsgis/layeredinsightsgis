// Portal page screenshots: open a clicked screen in an in-page viewer
// instead of a bare image in a new tab. Without JavaScript the links
// still open the image on its own.
(function () {
  var frames = document.querySelectorAll('#real-portal .rp-frame');
  if (!frames.length || typeof HTMLDialogElement !== 'function') return;

  var dlg = document.createElement('dialog');
  dlg.className = 'rp-viewer';
  dlg.setAttribute('aria-label', 'Screenshot, full size');
  dlg.innerHTML =
    '<button type="button" class="rp-viewer-close" aria-label="Close">×</button>' +
    '<div class="rp-viewer-body"><img alt=""></div>' +
    '<p class="rp-viewer-cap"></p>';
  document.body.appendChild(dlg);

  var img = dlg.querySelector('img');
  var cap = dlg.querySelector('.rp-viewer-cap');

  function close() { dlg.close(); }
  dlg.querySelector('.rp-viewer-close').addEventListener('click', close);
  // A click on the dark area around the picture closes it too.
  dlg.addEventListener('click', function (e) {
    if (e.target === dlg || e.target.classList.contains('rp-viewer-body')) close();
  });
  dlg.addEventListener('close', function () { img.removeAttribute('src'); });

  frames.forEach(function (a) {
    a.addEventListener('click', function (e) {
      // Let Ctrl / Cmd / Shift / middle click open a new tab as usual.
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      var thumb = a.querySelector('img');
      var fig = a.closest('figure');
      var text = fig ? fig.querySelector('figcaption') : null;
      img.src = a.getAttribute('href');
      img.alt = thumb ? thumb.alt : '';
      // The "Swipe to see all of it" hint belongs to the page, not the viewer.
      var c = text ? text.cloneNode(true) : null;
      if (c) c.querySelectorAll('.rp-swipe').forEach(function (s) { s.remove(); });
      var wide = !!(fig && fig.classList.contains('rp-wide'));
      var narrow = window.matchMedia('(max-width: 820px)').matches;
      dlg.classList.toggle('is-wide', wide);
      img.className = thumb && thumb.classList.contains('rp-kpi') ? 'rp-kpi' : '';
      cap.textContent = (c ? c.textContent.trim() : '') + (wide && narrow ? ' Swipe to see all of it.' : '');
      dlg.showModal();
      dlg.querySelector('.rp-viewer-body').scrollLeft = 0;
    });
  });
})();
