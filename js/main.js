/* 메인 페이지 전용: 처리 사례 분야 고르기, 메뉴 강조, 스크롤 등장 효과
 * (상단 메뉴·푸터·회사 정보는 js/layout.js) */
(function () {
  'use strict';

  // 처리 사례: 분야 단추를 누르면 그 분야의 사례만 보임 (사례 카드는 index.html 에 직접 적혀 있음)
  var filter = document.getElementById('caseFilter');
  if (filter) {
    filter.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-area]');
      if (!b) return;
      var area = b.getAttribute('data-area');
      Array.prototype.forEach.call(filter.querySelectorAll('button'), function (x) {
        var on = x === b;
        x.classList.toggle('is-active', on);
        x.setAttribute('aria-pressed', String(on));
      });
      Array.prototype.forEach.call(document.querySelectorAll('#caseCards .case-card'), function (c) {
        c.hidden = area !== 'all' && c.getAttribute('data-area') !== area;
      });
    });
  }

  if (!('IntersectionObserver' in window)) return;
  var nav = document.getElementById('nav');

  // 현재 보고 있는 섹션의 상단 메뉴 강조
  var items = Array.prototype.slice.call(nav.querySelectorAll('.nav__item'));
  var map = { services: 'services', guides: 'guide', cases: 'cases', about: 'about', insights: 'board', location: 'location' };
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var key = map[entry.target.id];
      items.forEach(function (li) { li.classList.toggle('is-current', li.getAttribute('data-key') === key); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['top', 'services', 'guides', 'cases', 'about', 'insights', 'contact', 'location'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) spy.observe(el);
  });

  // 스크롤 등장 효과
  var targets = document.querySelectorAll('.section__head, .about__photo, .about__text, .facts, .svc-card, .guides__head, .guides__box, .case-card, .post-card, .contact__info, .qa, .prep, .loc__info, .sketch');
  var reveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        reveal.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  targets.forEach(function (el) {
    el.classList.add('reveal');
    reveal.observe(el);
  });
})();
