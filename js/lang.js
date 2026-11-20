// FR / EN du portfolio. Les textes anglais sont dans les attributs data-en ; « Autre langue » ouvre Google Traduction.
(function () {
  var KEY = 'vg-lang';
  function pick() {
    var q = (location.search.match(/[?&]lang=(fr|en)/) || [])[1];
    if (q) return q;
    try { var s = localStorage.getItem(KEY); if (s === 'fr' || s === 'en') return s; } catch (e) {}
    return /^fr/i.test(navigator.language || '') ? 'fr' : 'en';
  }
  function apply(l) {
    document.documentElement.lang = l;
    document.querySelectorAll('[data-en]').forEach(function (el) {
      if (el.dataset.fr === undefined) el.dataset.fr = el.textContent;
      el.textContent = l === 'en' ? el.getAttribute('data-en') : el.dataset.fr;
    });
    document.querySelectorAll('[data-en-label]').forEach(function (el) {
      if (el.dataset.frLabel === undefined) el.dataset.frLabel = el.getAttribute('aria-label');
      el.setAttribute('aria-label', l === 'en' ? el.getAttribute('data-en-label') : el.dataset.frLabel);
    });
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === l); });
    try { localStorage.setItem(KEY, l); } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lang]');
    if (b) return apply(b.getAttribute('data-lang'));
    var t = e.target.closest('[data-translate]');
    if (t) {
      e.preventDefault();
      var tl = (navigator.language || 'en').split('-')[0];
      if (tl === 'fr') tl = 'en';
      window.open('https://translate.google.com/translate?sl=fr&tl=' + encodeURIComponent(tl) + '&u=' + encodeURIComponent(location.href.split('#')[0]), '_blank', 'noopener');
    }
  });
  apply(pick());
})();
