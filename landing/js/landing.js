/* MERIDIAN — landing page interactions */

(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- sticky header hairline ---- */

  var header = document.getElementById('header');

  function onScroll() {
    header.classList.toggle('is-stuck', window.scrollY > 8);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- mobile nav ---- */

  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });

  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---- reveal on scroll ---- */

  var revealables = document.querySelectorAll('.reveal');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealables.forEach(function (el) { el.classList.add('in'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        // stagger siblings so grids cascade rather than pop as one block
        var siblings = Array.prototype.slice.call(entry.target.parentNode.children);
        var i = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = Math.min(i, 5) * 70 + 'ms';
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    revealables.forEach(function (el) { observer.observe(el); });
  }

  /* ---- add to bag ---- */

  var count = 0;
  var counter = document.getElementById('cart-count');
  var cartBtn = document.getElementById('cart-btn');

  document.querySelectorAll('[data-add]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      count++;
      counter.textContent = String(count);
      counter.dataset.empty = 'false';
      cartBtn.setAttribute('aria-label', 'Cart, ' + count + (count === 1 ? ' item' : ' items'));

      counter.classList.add('pop');
      setTimeout(function () { counter.classList.remove('pop'); }, 220);

      var label = btn.textContent;
      btn.textContent = 'Added';
      btn.classList.add('added');
      setTimeout(function () {
        btn.textContent = label;
        btn.classList.remove('added');
      }, 1400);
    });
  });

  /* ---- newsletter ---- */

  var form = document.getElementById('signup');
  var email = document.getElementById('email');
  var msg = document.getElementById('form-msg');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var value = email.value.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      email.setAttribute('aria-invalid', 'true');
      msg.textContent = 'That email doesn’t look right — mind checking it?';
      msg.classList.remove('ok');
      email.focus();
      return;
    }

    email.removeAttribute('aria-invalid');
    msg.textContent = 'Thanks — check your inbox to confirm.';
    msg.classList.add('ok');
    form.reset();
  });

  email.addEventListener('input', function () {
    if (email.getAttribute('aria-invalid') === 'true') {
      email.removeAttribute('aria-invalid');
      msg.textContent = '';
    }
  });
})();
