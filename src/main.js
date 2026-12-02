/* WSO – progressive enhancement only. No tracking, no third-party code. */
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');

  /* mobile menu */
  var btn = document.querySelector('.menu-btn'), panel = document.getElementById('site-nav');
  if (btn && panel) {
    var txt = btn.querySelector('.menu-btn__txt');
    var setOpen = function (open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.classList.toggle('is-open', open);
      if (txt) txt.textContent = open ? btn.getAttribute('data-close') : btn.getAttribute('data-open');
      btn.setAttribute('aria-label', open ? btn.getAttribute('data-close') : btn.getAttribute('data-open'));
    };
    btn.addEventListener('click', function () { setOpen(btn.getAttribute('aria-expanded') !== 'true'); });
    panel.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setOpen(false); btn.focus(); } });
    document.addEventListener('click', function (e) { if (btn.getAttribute('aria-expanded') === 'true' && !e.target.closest('.hdr')) setOpen(false); });
    var mq = window.matchMedia('(min-width: 1061px)');
    var onMq = function () { if (mq.matches) setOpen(false); };
    if (mq.addEventListener) mq.addEventListener('change', onMq); else if (mq.addListener) mq.addListener(onMq);
  }

  /* proposal form -> opens the visitor's email app (no server, no data stored) */
  var form = document.getElementById('proposal-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = null;
      Array.prototype.forEach.call(form.querySelectorAll('[required]'), function (f) {
        var ok = f.value.trim() !== '' && (f.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
        f.classList.toggle('is-invalid', !ok);
        f.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok && !bad) bad = f;
      });
      if (bad) { bad.focus(); return; }
      var lines = [];
      Array.prototype.forEach.call(form.querySelectorAll('input, select, textarea'), function (f) {
        var label = f.closest('label') && f.closest('label').querySelector('span');
        if (f.value.trim()) lines.push((label ? label.textContent : f.name) + ': ' + f.value.trim());
      });
      var email = form.getAttribute('data-email');
      var company = form.querySelector('[name=company]').value.trim();
      var subject = form.getAttribute('data-subject') + (company ? ' – ' + company : '');
      window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n\n'));
      var st = form.querySelector('.form__status');
      if (st) {
        st.hidden = false; st.textContent = st.getAttribute('data-msg') + ' ';
        var a = document.createElement('a'); a.href = 'mailto:' + email; a.textContent = email; st.appendChild(a); st.appendChild(document.createTextNode('.'));
      }
    });
  }
})();
