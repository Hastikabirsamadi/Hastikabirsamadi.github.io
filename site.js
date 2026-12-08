// Interactions of the portfolio design, without the design-tool runtime.
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  // CV menu
  var wrap = $('#cv-wrap'), button = $('#cv-button'), menu = $('#cv-menu'), chevron = button.querySelectorAll('svg')[1];
  function setCv(open) {
    menu.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    chevron.style.transform = open ? 'rotate(180deg)' : 'none';
  }
  button.addEventListener('click', function () { setCv(menu.hidden); });
  document.addEventListener('click', function (e) { if (!menu.hidden && !wrap.contains(e.target)) setCv(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) setCv(false); });

  // Attention-head grid
  var grid = $('#head-grid'), best = grid.querySelector('[data-best]'), caption = $('#grid-caption');
  function setHot(hot) {
    best.style.background = hot ? '#8FA4EA' : 'rgba(229,120,165,.6)';
    best.style.outline = hot ? '2.5px solid #221B3F' : 'none';
    best.style.transform = hot ? 'scale(1.6)' : 'none';
    best.style.boxShadow = hot ? '0 0 0 5px rgba(255,214,107,.7)' : 'none';
    $('[data-mouth="hot"]').style.display = hot ? '' : 'none';
    $('[data-mouth="cold"]').style.display = hot ? 'none' : '';
    caption.textContent = hot
      ? 'Layer 11, head 6: the best head at finding RNA base pairs (mean AUPRC 0.65).'
      : 'Hover or tap the grid to find the best head.';
  }
  ['mouseenter', 'focus', 'click'].forEach(function (n) { grid.addEventListener(n, function () { setHot(true); }); });
  ['mouseleave', 'blur'].forEach(function (n) { grid.addEventListener(n, function () { setHot(false); }); });

  // Scroll animations. The HTML holds the finished state, so nothing is lost without them.
  if ((window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || !('IntersectionObserver' in window)) return;

  function rna(on) {
    var g = $('[data-rna]');
    g.style.opacity = on ? '1' : '0.15';
    Array.prototype.forEach.call(g.querySelectorAll('line'), function (l) { l.style.strokeDashoffset = on ? '0' : '56'; });
  }
  function lamps(on) {
    $$('[data-lamp]').forEach(function (el) {
      var lit = !on || el.getAttribute('data-lamp') === '1';
      el.style.background = lit ? '#FFD66B' : '#4A4170';
      el.style.boxShadow = lit ? '0 0 12px rgba(255,214,107,.85)' : 'none';
    });
  }
  function chat(on) {
    $('#chat-label').textContent = on ? 'After merging two datasets' : 'First model';
    var n = $('[data-neutral]');
    n.style.opacity = on ? '1' : '0';
    n.style.transform = on ? 'scale(1)' : 'scale(.6)';
  }
  function phone(on) { $('[data-progress]').style.width = on ? '64%' : '6%'; }
  function paper(on) {
    var s = $('[data-stamp]');
    s.style.opacity = on ? '1' : '0';
    s.style.transform = on ? 'rotate(-12deg) scale(1)' : 'rotate(-12deg) scale(1.8)';
  }
  var anims = { rna: rna, lamps: lamps, chat: chat, phone: phone, paper: paper };
  Object.keys(anims).forEach(function (k) { anims[k](false); });

  var animObs = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var k = e.target.getAttribute('data-anim');
      if (k === 'chat') setTimeout(function () { chat(true); }, 1500);
      else anims[k](true);
      animObs.unobserve(e.target);
    });
  }, { threshold: 0.4 });
  $$('[data-anim]').forEach(function (el) { animObs.observe(el); });

  var revealObs = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.style.opacity = '1';
      e.target.style.transform = 'none';
      revealObs.unobserve(e.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  $$('[data-reveal]').forEach(function (el) {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
    revealObs.observe(el);
  });
})();
