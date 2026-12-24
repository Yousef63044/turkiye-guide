(function () {
  var head = document.querySelector('.site-head');
  var burger = document.querySelector('.burger');
  var drawer = document.querySelector('.drawer');
  var close = document.querySelector('.drawer .close');

  function onScroll() {
    if (!head) return;
    head.classList.toggle('is-stuck', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setDrawer(open) {
    if (!drawer) return;
    drawer.dataset.open = open ? 'true' : 'false';
    document.body.style.overflow = open ? 'hidden' : '';
    if (burger) burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (burger) burger.addEventListener('click', function () { setDrawer(true); });
  if (close) close.addEventListener('click', function () { setDrawer(false); });
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') setDrawer(false);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setDrawer(false);
  });

  var items = document.querySelectorAll('.reveal');
  /* reveal-failsafe: nothing may stay invisible if the observer never fires */
  setTimeout(function () { items.forEach(function (el) { el.classList.add('in'); }); }, 2500);
  if ('IntersectionObserver' in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  var calc = document.querySelector('[data-calc]');
  if (calc) {
    var city = calc.querySelector('[name="city"]');
    var home = calc.querySelector('[name="home"]');
    var food = calc.querySelector('[name="food"]');
    var out = calc.querySelector('[data-calc-out]');
    var detail = calc.querySelector('[data-calc-detail]');

    function fmt(n) { return n.toLocaleString('en-US'); }

    function compute() {
      var cityFactor = parseFloat(city.value) || 1;
      var base = { kyk: 1250, yurt: 5500, flat: 11000 }[home.value] || 0;
      var rent = Math.round(base * (home.value === 'kyk' ? 1 : cityFactor));
      var foodBase = Math.round(({ cook: 3500, mix: 5500, out: 8500 }[food.value] || 0) * cityFactor);
      var transport = Math.round(1500 * cityFactor);
      var phone = 350;
      var misc = Math.round(2500 * cityFactor);
      var total = rent + foodBase + transport + phone + misc;
      out.textContent = fmt(total) + ' TL';
      detail.textContent = 'سكن ' + fmt(rent) + ' · أكل ' + fmt(foodBase) +
        ' · مواصلات ' + fmt(transport) + ' · فون وإنترنت ' + fmt(phone) +
        ' · مستلزمات وترفيه ' + fmt(misc);
    }
    [city, home, food].forEach(function (el) { if (el) el.addEventListener('change', compute); });
    compute();
  }
})();
