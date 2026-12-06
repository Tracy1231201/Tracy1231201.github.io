(function () {
  var IMG = 'assets/img/';
  var V = '?v=3';
  var WORKS = window.WORKS || [];
  var CASES = window.CASES || {};
  var params = new URLSearchParams(location.search);
  var slug = params.get('slug') || 'platform';
  var w = WORKS.filter(function (x) { return x.slug === slug; })[0];
  if (!w) { slug = 'platform'; w = WORKS[0]; }
  var c = CASES[slug];

  var media = document.getElementById('splitMedia');
  var body = document.getElementById('splitBody');
  document.title = (c ? c.title : w.title) + ' · 黄辉儿作品集';

  var count = w.count || 1;
  var start = w.start || 0;

  var galleryHTML = '' +
    '<div class="case-gallery">' +
      '<div class="case-gallery-head"><span>界面</span><em>点击放大 · ← → 切换</em></div>' +
      '<div class="shot' + (w.tall ? ' is-portrait' : (w.phone ? ' is-phone' : '')) + '" data-slug="' + slug + '" data-count="' + count + '" data-start="' + start + '">' +
        '<img src="' + IMG + slug + '/s' + ((start % count) + 1) + '.webp' + V + '" alt="' + w.title + ' 界面" width="900" height="600" decoding="async">' +
        '<img alt="" aria-hidden="true">' +
        '<button class="shot-nav prev" type="button" aria-label="上一张">‹</button>' +
        '<button class="shot-nav next" type="button" aria-label="下一张">›</button>' +
        '<span class="shot-count">1 / ' + count + '</span>' +
      '</div>' +
      '<div class="thumbs" aria-label="缩略图"></div>' +
    '</div>';

  if (c) {
    body.innerHTML = '' +
      '<div class="d-head">' +
        '<p class="d-kicker">' + c.kicker + '</p>' +
        '<h1 class="d-title">' + c.title + '</h1>' +
        '<p class="d-verdict">' + c.verdict + '</p>' +
        '<ul class="d-meta">' + (c.meta || []).map(function (m) { return '<li>' + m + '</li>'; }).join('') + '</ul>' +
      '</div>' + c.body;
    var gal = body.querySelector('.case-gallery');
    if (gal) media.appendChild(gal);
  } else {
    body.innerHTML = '' +
      '<div class="d-head">' +
        '<p class="d-kicker">' + w.kicker + '</p>' +
        '<h1 class="d-title">' + w.title + '</h1>' +
        '<p class="d-verdict">' + w.verdict + '</p>' +
        '<ul class="d-meta"><li>' + w.year + '</li>' + (w.tags || []).map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' +
      '</div>' +
      '<section class="case-block"><h3><span>NOTE</span>这个项目里我在做什么</h3>' +
        '<p style="font-size:13px;line-height:1.8;color:var(--ink-soft);margin:0">' + (w.note || '') + '</p>' +
      '</section>' +
      (w.link ? '<section class="case-block"><a class="btn btn-pink" href="' + w.link + '" target="_blank" rel="noopener">打开在线原型 ↗</a></section>' : '');
  }
  if (!media.querySelector('.case-gallery')) media.innerHTML = galleryHTML;

  var panesEl = document.getElementById('panes');
  if (panesEl) {
    panesEl.classList.toggle('is-shallow', !c);
    panesEl.classList.toggle('few', count <= 4);
  }

  /* ---------- 图片切换 ---------- */
  function Shot(root) {
    var s = root.getAttribute('data-slug');
    var total = parseInt(root.getAttribute('data-count'), 10) || 1;
    var st = parseInt(root.getAttribute('data-start'), 10) || 0;
    var order = [];
    for (var k = 0; k < total; k++) order.push((st + k) % total + 1);
    var imgs = root.querySelectorAll('img');
    var front = imgs[0], back = imgs[1];
    var counter = root.querySelector('.shot-count');
    var idx = 0, switching = false;
    if (total <= 1) root.classList.add('single');
    root.dataset.idx = '0';

    function url(n) { return IMG + s + '/s' + n + '.webp' + V; }
    function fit(el) {
      if (!el.naturalWidth) return;
      var raw = el.naturalWidth / el.naturalHeight;
      var r = raw < 1 ? Math.max(0.5, Math.min(0.85, raw)) : Math.max(1.4, Math.min(2.4, raw));
      root.classList.toggle('is-portrait', raw < 1);
      root.style.aspectRatio = r.toFixed(3);
    }
    if (front.complete && front.naturalWidth) { front.classList.add('ready'); fit(front); }
    front.addEventListener('load', function () { front.classList.add('ready'); fit(front); });

    function reveal(el) {
      if (el.complete && el.naturalWidth) { el.classList.add('ready'); return Promise.resolve(); }
      if (el.decode) return el.decode().then(function () { el.classList.add('ready'); }).catch(function () { el.classList.add('ready'); });
      return new Promise(function (res) { el.onload = function () { el.classList.add('ready'); res(); }; });
    }

    function go(i) {
      if (switching || total <= 1) return;
      var next = ((i % total) + total) % total;
      if (next === idx) return;
      switching = true;
      var n = order[next];
      back.classList.remove('ready');
      back.src = url(n);
      reveal(back).then(function () {
        fit(back);
        front.classList.remove('ready');
        var t = front; front = back; back = t;
        back.removeAttribute('src');
        idx = next;
        root.dataset.idx = String(idx);
        if (counter) counter.textContent = (idx + 1) + ' / ' + total;
        switching = false;
        sync();
      });
    }

    var prev = root.querySelector('.shot-nav.prev');
    var next = root.querySelector('.shot-nav.next');
    if (prev) prev.addEventListener('click', function (e) { e.stopPropagation(); go(idx - 1); });
    if (next) next.addEventListener('click', function (e) { e.stopPropagation(); go(idx + 1); });

    var thumbWrap = root.parentNode.querySelector('.thumbs');
    var btns = [];
    if (thumbWrap && total > 1) {
      for (var j = 0; j < total; j++) {
        (function (j) {
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('aria-label', '第 ' + (j + 1) + ' 张');
          var im = document.createElement('img');
          im.src = IMG + s + '/m' + order[j] + '.webp' + V;
          im.alt = ''; im.loading = 'eager';
          b.appendChild(im);
          b.addEventListener('click', function () { go(j); });
          thumbWrap.appendChild(b);
          btns.push(b);
        })(j);
      }
    }
    function sync() { btns.forEach(function (b, j) { b.classList.toggle('is-active', j === idx); }); }
    sync();

    root.go = go;
    root.addEventListener('click', function (e) {
      if (e.target.closest('.shot-nav')) return;
      openLb(idx);
    });

    order.forEach(function (n) { var im = new Image(); im.src = url(n); });
    return { go: go, order: order, total: total };
  }

  /* ---------- 灯箱 ---------- */
  var lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = '' +
    '<div class="lb-inner">' +
      '<img class="lb-img" alt="" decoding="async">' +
      '<div class="lb-bar"><span class="lb-cap"></span><span class="lb-count"></span></div>' +
      '<button class="lb-close" type="button" aria-label="关闭">关闭 ✕</button>' +
      '<button class="lb-prev" type="button" aria-label="上一张">‹</button>' +
      '<button class="lb-next" type="button" aria-label="下一张">›</button>' +
    '</div>';
  document.body.appendChild(lb);

  var lbImg = lb.querySelector('.lb-img');
  var lbCap = lb.querySelector('.lb-cap');
  var lbCount = lb.querySelector('.lb-count');
  var lbIdx = 0;

  function lbUrl(n) { return IMG + slug + '/p' + n + '.webp' + V; }

  function paintLb() {
    var n = shot.order[lbIdx];
    lbImg.classList.remove('ready');
    lbImg.src = lbUrl(n);
    if (lbImg.decode) lbImg.decode().then(function () { lbImg.classList.add('ready'); }).catch(function () { lbImg.classList.add('ready'); });
    else lbImg.onload = function () { lbImg.classList.add('ready'); };
    lbCount.textContent = (lbIdx + 1) + ' / ' + shot.total;
    lbCap.textContent = (c ? c.title : w.title) + ' · 界面 ' + (lbIdx + 1);
    [-1, 1].forEach(function (d) {
      var j = ((lbIdx + d) % shot.total + shot.total) % shot.total;
      var im = new Image(); im.src = lbUrl(shot.order[j]);
    });
  }

  function openLb(i) {
    lbIdx = i;
    lb.classList.add('open');
    lb.classList.toggle('single', shot.total <= 1);
    document.body.style.overflow = 'hidden';
    paintLb();
    lb.querySelector('.lb-close').focus();
  }

  function closeLb() {
    lb.classList.remove('open');
    lbImg.removeAttribute('src');
    document.body.style.overflow = '';
    shot.go(lbIdx);
  }

  lb.addEventListener('click', function (e) {
    if (e.target === lb || e.target.closest('.lb-close')) closeLb();
    else if (e.target.closest('.lb-prev')) { lbIdx = (lbIdx - 1 + shot.total) % shot.total; paintLb(); }
    else if (e.target.closest('.lb-next')) { lbIdx = (lbIdx + 1) % shot.total; paintLb(); }
  });

  /* ---------- 初始化 ---------- */
  var shotEl = media.querySelector('.shot');
  var shot = shotEl ? Shot(shotEl) : { go: function () {}, order: [1], total: 1 };

  var cue = document.getElementById('scrollCue');
  var pane = document.getElementById('splitBody');
  if (cue && pane) {
    function syncCue() {
      var atEnd = pane.scrollTop + pane.clientHeight >= pane.scrollHeight - 8;
      cue.classList.toggle('hide', atEnd);
    }
    pane.addEventListener('scroll', syncCue);
    setTimeout(syncCue, 300);
  }

  document.addEventListener('keydown', function (e) {
    if (lb.classList.contains('open')) {
      if (e.key === 'Escape') closeLb();
      else if (e.key === 'ArrowLeft') { lbIdx = (lbIdx - 1 + shot.total) % shot.total; paintLb(); }
      else if (e.key === 'ArrowRight') { lbIdx = (lbIdx + 1) % shot.total; paintLb(); }
      return;
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      var cur = parseInt(shotEl.dataset.idx || '0', 10);
      shot.go(cur + (e.key === 'ArrowRight' ? 1 : -1));
    }
  });
})();
