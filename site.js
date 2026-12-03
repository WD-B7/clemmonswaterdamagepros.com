(function () {
  var btn = document.querySelector('.navtoggle');
  var menu = document.getElementById('navmenu');
  if (!btn || !menu) return;
  function set(open) {
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? 'Close' : 'Menu';
  }
  btn.addEventListener('click', function () { set(!menu.classList.contains('open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  var mq = window.matchMedia('(min-width: 901px)');
  function reset() { if (mq.matches) set(false); }
  if (mq.addEventListener) mq.addEventListener('change', reset); else mq.addListener(reset);
})();
