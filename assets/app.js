(function () {
  var WORKS = window.WORKS || [];
  var NOTES = window.NOTES || [];
  var IMG = 'assets/img/';

  function coverUrl(w) {
    var n = ((w.start || 0) % w.count) + 1;
    return IMG + w.slug + '/s' + n + '.webp?v=3';
  }

  /* ---------- 跑马灯 ---------- */
  var track = document.querySelector('.marquee-track');
  if (track) track.innerHTML += track.innerHTML;

  /* ---------- 作品卡：点击进入案例页 ---------- */
  function goCase(slug) {
    window.location.href = 'case.html?slug=' + encodeURIComponent(slug);
  }

  function cardHTML(w, i) {
    var idx = String(i + 1).padStart(2, '0');
    var tags = (w.tags || []).slice(0, 2).map(function (t) {
      return '<span class="chip soft">' + t + '</span>';
    }).join('');
    return '' +
      '<article class="card" data-slug="' + w.slug + '" tabindex="0" role="link" aria-label="查看案例：' + w.title + '">' +
        '<div class="card-cover' + (w.phone ? ' phone' : '') + '">' +
          '<img src="' + coverUrl(w) + '" alt="' + w.title + ' 界面" width="900" height="600" loading="lazy" decoding="async">' +
          '<span class="badge">' + (w.deep ? '深度案例' : '项目') + ' ' + idx + '</span>' +
        '</div>' +
        '<div class="card-body">' +
          '<div class="card-meta"><span class="chip">' + idx + '</span>' + tags + '</div>' +
          '<h3>' + w.title + '</h3>' +
          '<p>' + w.verdict + '</p>' +
          '<span class="view">看案例 ↗</span>' +
          '<span class="stamp">' + (w.year || '') + '</span>' +
        '</div>' +
      '</article>';
  }

  function renderInto(sel, list) {
    var el = document.querySelector(sel);
    if (!el) return;
    el.innerHTML = list.map(cardHTML).join('');
    el.querySelectorAll('.card').forEach(function (card) {
      card.addEventListener('click', function () { goCase(card.dataset.slug); });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goCase(card.dataset.slug); }
      });
    });
  }

  renderInto('#featured', WORKS.filter(function (w) { return w.featured; }));
  renderInto('#worksGrid', WORKS);

  /* ---------- 碎碎念 ---------- */
  var notesEl = document.querySelector('#notesList');
  if (notesEl) {
    notesEl.innerHTML = NOTES.map(function (n) {
      return '<a class="note" data-tone="' + n.tone + '" href="about.html#updates">' +
        '<span class="note-icon">' + n.cat.charAt(0) + '</span>' +
        '<span class="note-main">' +
          '<span class="note-top"><b class="note-cat">' + n.cat + '</b><span class="note-date">' + n.date + '</span></span>' +
          '<b class="note-title">' + n.title + '</b>' +
          '<em class="note-text">' + n.text + '</em>' +
        '</span>' +
        '<span class="note-arrow" aria-hidden="true">↗</span>' +
      '</a>';
    }).join('');
  }

  /* ---------- 筛选与搜索 ---------- */
  var grid = document.querySelector('#worksGrid');
  var filters = document.querySelectorAll('.filter');
  var search = document.querySelector('#searchInput');
  var empty = document.querySelector('#emptyState');
  var state = { cat: 'all', q: '' };

  function applyFilter() {
    if (!grid) return;
    var list = WORKS.filter(function (w) {
      var okCat = state.cat === 'all' || (w.cats || []).indexOf(state.cat) >= 0;
      var hay = (w.title + w.kicker + (w.tags || []).join('') + w.verdict).toLowerCase();
      return okCat && (!state.q || hay.indexOf(state.q) >= 0);
    });
    renderInto('#worksGrid', list);
    if (empty) empty.hidden = list.length > 0;
  }

  filters.forEach(function (b) {
    b.addEventListener('click', function () {
      filters.forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active');
      state.cat = b.dataset.cat;
      applyFilter();
    });
  });
  if (search) {
    search.addEventListener('input', function () {
      state.q = search.value.trim().toLowerCase();
      applyFilter();
    });
  }

  /* ---------- 年份 ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
