/* ===================== SITE: making of, menu, texto cinético e cursor ===================== */
(function () {
  /* Vídeo do making off: coloque o caminho do arquivo (ex.: 'media/making-of.mp4') e, se quiser, uma imagem de capa.
     Enquanto estiver vazio, aparece um cetim azul-cobalto animado no lugar do vídeo. */
  var VIDEO = { src: 'media/making-of.mp4', capa: 'media/capa.jpg' };
  /* O vídeo vai embutido neste arquivo (DD_VIDEO), então o site funciona abrindo só o index.html. */
  if (window.DD_VIDEO) { VIDEO.src = (window.DD_VIDEO_M && window.innerWidth < 820) ? window.DD_VIDEO_M : window.DD_VIDEO; window.DD_VIDEO = null; }
  if (window.DD_POSTER) VIDEO.capa = window.DD_POSTER;
  /* Clientes da barra. Para usar o logo, coloque o arquivo em "logo" (SVG ou PNG transparente). */
  var CLIENTES = (window.DD_LOGOS && window.DD_LOGOS.length) ? window.DD_LOGOS.map(function (l) { return { nome: l.n, logo: l.s, w: l.w, h: l.h }; }) : [
    { nome: 'Bicho Bagunça' }, { nome: 'Kiko Baby' }, { nome: 'Marô' }, { nome: 'IAZE' }, { nome: 'Brincar é Arte' }, { nome: 'Dedo Doce' },
    { nome: 'Bika Kids' }, { nome: 'EAGLE' }, { nome: 'Fliboo' }, { nome: 'Wkids' }, { nome: 'Tupinikins' }, { nome: 'Hury' }, { nome: 'GS Tinturaria' }
  ];
  var $ = function (id) { return document.getElementById(id); };
  var hero = $('hero'), media = $('media'), cv = $('gl'), L = window.DDLoader;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ----- texto cinético: cada letra rola no hover ----- */
  function kin(el, text) {
    text = text == null ? el.textContent : text; el.setAttribute('aria-label', text); el.textContent = '';
    Array.prototype.forEach.call(text, function (ch, i) { var s = document.createElement('span'); s.className = 'ch'; s.style.setProperty('--i', i); s.textContent = ch; s.setAttribute('aria-hidden', 'true'); el.appendChild(s); });
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-k]'), function (el) { kin(el); });
  window.DDKin = kin;

  /* ----- títulos: palavras sobem de dentro de uma máscara ----- */
  function split(el) {
    var n = 0;
    Array.prototype.forEach.call(el.children.length ? el.children : [el], function (line) {
      var words = line.textContent.split(' '); line.textContent = '';
      words.forEach(function (w, i) { var o = document.createElement('span'); o.className = 'w'; var inn = document.createElement('span'); inn.className = 'wi'; inn.style.setProperty('--i', n++); inn.textContent = w; o.appendChild(inn); line.appendChild(o); if (i < words.length - 1) line.appendChild(document.createTextNode(' ')); });
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-split]'), function (el) { var lab = el.textContent; el.classList.add('split'); split(el); el.setAttribute('aria-label', lab); if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { el.classList.add('inview'); io.disconnect(); } }, { threshold: 0.3 }); io.observe(el); } else el.classList.add('inview'); });
  var h1 = $('h1'); h1.setAttribute('aria-label', h1.textContent.replace(/\s+/g, ' ').trim()); split(h1); h1.style.setProperty('--d0', '300ms');
  document.addEventListener('dd:revealed', function () { requestAnimationFrame(function () { h1.classList.add('inview'); }); });
  document.addEventListener('dd:restart', function () { h1.classList.remove('inview'); });

  /* ----- barra de clientes: roda sempre, sem pausa ----- */
  (function () {
    var belt = $('belt'), wrap = belt.parentNode, items = [], x = 0, last = 0, onscreen = true;
    function mk(c) { var e; if (c.logo) { e = document.createElement('img'); e.src = c.logo; e.alt = c.nome; e.width = c.w; e.height = c.h; e.decoding = 'async'; } else { e = document.createElement('span'); e.textContent = c.nome; } return e; }
    var gap = function () { return window.innerWidth < 900 ? 34 : 54; };
    function itemW(e) { return e.getBoundingClientRect().width + gap() * 2; }
    var idx = 0;
    function addOne() { var e = mk(CLIENTES[idx++ % CLIENTES.length]); e.style.margin = '0 ' + gap() + 'px'; belt.appendChild(e); items.push(e); }
    function fill() { var need = wrap.clientWidth * 2 + 400, w = 0; items.forEach(function (e) { w += e._w || (e._w = itemW(e)); }); while ((w < need || items.length < CLIENTES.length) && items.length < 120) { addOne(); var e = items[items.length - 1]; e._w = (e.width || 80) + gap() * 2; if (e.tagName === 'SPAN') e._w = e.getBoundingClientRect().width + gap() * 2; w += e._w; } }
    fill(); window.addEventListener('resize', function () { items.forEach(function (e) { e.style.margin = '0 ' + gap() + 'px'; e._w = (e.width || 80) + gap() * 2; }); fill(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { onscreen = es[0].isIntersecting; last = 0; }).observe(wrap);
    var down = false, px = 0, pt = 0, vel = 0, extra = 0;
    wrap.style.touchAction = 'pan-y'; wrap.style.cursor = 'grab'; wrap.style.userSelect = 'none'; wrap.style.webkitUserSelect = 'none';
    wrap.addEventListener('dragstart', function (e) { e.preventDefault(); });
    wrap.addEventListener('pointerdown', function (e) { down = true; px = e.clientX; pt = performance.now(); vel = 0; extra = 0; wrap.style.cursor = 'grabbing'; });
    window.addEventListener('pointermove', function (e) { if (!down) return; var n = performance.now(), dx = e.clientX - px, dt = Math.max(8, n - pt); px = e.clientX; pt = n; x -= dx; vel = vel * 0.6 + (-dx / dt * 1000) * 0.4; });
    function up() { if (!down) return; down = false; wrap.style.cursor = 'grab'; extra = Math.max(-1600, Math.min(1600, vel)); }
    window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    (function loop(t) { requestAnimationFrame(loop); if (!onscreen || reduce) { last = t; return; } var dt = last ? Math.min(0.05, (t - last) / 1000) : 0; last = t;
      if (!down) { x += (60 + extra) * dt; extra *= Math.exp(-dt * 3); }
      while (items.length && x >= items[0]._w) { var f = items.shift(); x -= f._w; belt.removeChild(f); items.push(f); belt.appendChild(f); }
      while (items.length && x < 0) { var l = items.pop(); x += l._w; belt.removeChild(l); items.unshift(l); belt.insertBefore(l, belt.firstChild); }
      belt.style.transform = 'translate3d(' + (-x).toFixed(1) + 'px,0,0)'; })(0);
  })();

  /* ----- serviços: imagens e clique ----- */
  Array.prototype.forEach.call(document.querySelectorAll('img[data-img]'), function (im) { var s = window.DD_IMG && window.DD_IMG[im.getAttribute('data-img')]; if (s) im.src = s; });
  var svm = $('svcm'), svt = $('svt');
  if (svm && svt) {
    var base = Array.prototype.slice.call(svt.children), setW = 0, sx = 0, auto = 0, vel = 0, skw = 0, drag = false, dx0 = 0, sx0 = 0, vis = true, lastT = 0, hov = false, lastDX = 0, lastDT = 0, dv = 0, lastSY = window.scrollY, vw = window.innerWidth, cards = [];
    for (var cI = 0; cI < 2; cI++) base.forEach(function (li) { var c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); svt.appendChild(c); });
    cards = Array.prototype.slice.call(svt.children).map(function (li, i) { if (i < 7) li.style.setProperty('--i', i); return { li: li, im: li.querySelector('img'), x: 0, w: 0 }; });
    function meas() { vw = window.innerWidth; cards.forEach(function (c) { c.x = c.li.offsetLeft; c.w = c.li.offsetWidth; }); setW = cards[base.length].x - cards[0].x; }
    function put() {
      if (setW) sx = ((sx % setW) + setW) % setW;
      svt.style.transform = 'translate3d(' + (-sx).toFixed(1) + 'px,0,0)';
      for (var i = 0; i < cards.length; i++) { var c = cards[i], cx = c.x - sx + c.w / 2; if (cx < -c.w || cx > vw + c.w) continue;
        var p = (cx - vw / 2) / (vw / 2); if (p > 1.4) p = 1.4; if (p < -1.4) p = -1.4;
        /* cor pela posição: colorido no centro, preto e branco nas bordas */
        var ap = Math.abs(p), gr = Math.max(0, Math.min(1, (ap - 0.15) / 0.6)); gr = Math.round(gr * 40) / 40; if (c.gr !== gr) { c.gr = gr; c.li.style.setProperty('--bw', gr.toFixed(2)); }
        if (reduce) { continue; }
        c.li.style.transform = 'translate3d(0,' + (p * p * 26).toFixed(1) + 'px,0) rotate(' + (p * 1.7).toFixed(2) + 'deg) skewX(' + skw.toFixed(2) + 'deg)';
        if (c.im) c.im.style.transform = 'translate3d(' + (-p * 1.4).toFixed(2) + '%,0,0) scale(1.03)';
      }
    }
    svt.addEventListener('mouseover', function (e) { hov = !!e.target.closest('.svi'); }); svm.addEventListener('mouseleave', function () { hov = false; });
    svm.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse' && e.button !== 0) return; drag = true; dx0 = lastDX = e.clientX; sx0 = sx; dv = 0; vel = 0; lastDT = performance.now(); svm.classList.add('drag'); });
    window.addEventListener('pointermove', function (e) { if (!drag) return; var n = performance.now(), d = n - lastDT; if (d > 0) dv = dv * .6 + ((lastDX - e.clientX) / d * 1000) * .4; lastDX = e.clientX; lastDT = n; sx = sx0 - (e.clientX - dx0); });
    function up() { if (!drag) return; drag = false; svm.classList.remove('drag'); vel = Math.max(-3200, Math.min(3200, dv)); } window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    svm.addEventListener('wheel', function (e) { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { vel += e.deltaX * 6; e.preventDefault(); } }, { passive: false });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { vis = en[0].isIntersecting; if (vis) { lastT = 0; svm.classList.add('in'); } }, { rootMargin: '0px 0px 120px 0px' }).observe(svm); else svm.classList.add('in');
    window.addEventListener('resize', function () { meas(); put(); });
    (function tick(t) { requestAnimationFrame(tick); if (!vis) return; var dt = lastT ? Math.min(0.05, (t - lastT) / 1000) : 0; lastT = t; if (!setW) { meas(); }
      var sy = window.scrollY, sd = sy - lastSY; lastSY = sy;
      var targetAuto = (reduce || drag) ? 0 : (hov ? 7 : 42); auto += (targetAuto - auto) * Math.min(1, dt * 3.2);
      if (!drag) { vel *= Math.pow(0.04, dt); sx += (auto + vel) * dt + Math.max(-90, Math.min(90, sd)) * 0.9; }
      var v = drag ? dv : (auto + vel + (dt ? Math.max(-90, Math.min(90, sd)) * 0.9 / dt : 0)); var ts = reduce ? 0 : Math.max(-7, Math.min(7, -v * 0.0032)); skw += (ts - skw) * Math.min(1, dt * 7);
      put(); })(0);
    window.addEventListener('load', function () { meas(); put(); });
  }

  /* ----- rodapé: entra animado ----- */
  (function () { var f = document.querySelector('.foot'); if (!f) return; if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { f.classList.add('inview'); io.disconnect(); } }, { threshold: 0.15 }); io.observe(f); } else f.classList.add('inview'); })();

  /* ----- relógio ----- */
  var fmt = null; try { fmt = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit' }); } catch (e) {}
  function tick() { var ck = document.getElementById('clock'); if (fmt && ck) ck.textContent = fmt.format(new Date()); } tick(); setInterval(tick, 15000);

  /* ----- letreiro dos trabalhos inclina com a velocidade da rolagem ----- */
  var lastY = window.scrollY, skew = 0, bm = $('bmSkew'), skewOn = false;
  function skewLoop() { var y = window.scrollY, v = y - lastY; lastY = y; skew += (Math.max(-12, Math.min(12, -v * 0.35)) - skew) * 0.12;
    if (Math.abs(skew) > 0.02 || v !== 0) { bm.style.setProperty('--skew', skew.toFixed(2) + 'deg'); requestAnimationFrame(skewLoop); } else { skewOn = false; skew = 0; bm.style.setProperty('--skew', '0deg'); } }
  if (!reduce && bm) window.addEventListener('scroll', function () { if (!skewOn) { skewOn = true; lastY = window.scrollY; requestAnimationFrame(skewLoop); } }, { passive: true });

  /* ----- cabeçalho: cor muda conforme o fundo (hero, "sobre" e rodapé são escuros), sem mix-blend-mode ----- */
  (function () {
    var topEl = $('top'), darks = [hero, document.querySelector('.about'), document.querySelector('.foot')].filter(Boolean), q = false;
    function hdr() { q = false; var y = 32, dark = darks.some(function (el) { var r = el.getBoundingClientRect(); return r.top <= y && r.bottom > y; }); topEl.classList.toggle('on-light', !dark); }
    function ask() { if (!q) { q = true; requestAnimationFrame(hdr); } }
    window.addEventListener('scroll', ask, { passive: true }); window.addEventListener('resize', ask); hdr();
  })();

  /* ----- menu em tela cheia, com prévia que segue o cursor ----- */
  var mega = $('mega'), menuBtn = $('menuBtn'), lastFocus = null, peek = $('peek'), pc = peek.querySelector('canvas');
  function menu(open) {
    var root = document.documentElement, was = root.classList.contains('menu-open');
    clearTimeout(menu.t); root.classList.toggle('menu-open', open);
    if (open) root.classList.remove('menu-closing'); else if (was) { root.classList.add('menu-closing'); menu.t = setTimeout(function () { root.classList.remove('menu-closing'); }, reduce ? 20 : 1000); }
    mega.setAttribute('aria-hidden', open ? 'false' : 'true'); menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) { lastFocus = document.activeElement; setTimeout(function () { $('menuClose').focus(); }, 300); } else { peek.classList.remove('on'); if (lastFocus) lastFocus.focus(); }
  }
  /* menu no histórico do navegador: a seta voltar fecha o menu em vez de sair do site */
  var menuGo = null;
  function menuIsOpen() { return document.documentElement.classList.contains('menu-open'); }
  function jump(h) { var t = document.getElementById(h.slice(1)); if (location.hash !== h) location.hash = h; else if (t) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }
  function menuOpen() { if (menuIsOpen()) return; menu(true); try { history.pushState({ dd: 'menu' }, ''); } catch (e) {} }
  function menuShut(go) {
    if (!menuIsOpen()) return;
    if (history.state && history.state.dd === 'menu') { menuGo = go || null; history.back(); }
    else { menu(false); if (go) jump(go); }
  }
  window.addEventListener('popstate', function () {
    var want = !!(history.state && history.state.dd === 'menu');
    if (menuIsOpen() && !want) { menu(false); if (menuGo) { var g = menuGo; menuGo = null; setTimeout(function () { jump(g); }, 30); } }
    else if (!menuIsOpen() && want) menu(true);
  });
  menuBtn.addEventListener('click', menuOpen);
  $('menuClose').addEventListener('click', function () { menuShut(); });
  Array.prototype.forEach.call(mega.querySelectorAll('[data-close]'), function (a) { a.addEventListener('click', function (e) { var h = a.getAttribute('href'); if (h && h.charAt(0) === '#' && h.length > 1) { e.preventDefault(); menuShut(h); } else menuShut(); }); });
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menuIsOpen()) menuShut(); });
  var PAL = [['#d9d2c4', '#141311', '#8a8478'], ['#e2dcd0', '#55514a', '#141311'], ['#8a8478', '#eeeae2', '#2e2b27'], ['#141311', '#55514a', '#eeeae2']];
  function art(cv, s) {
    var w = cv.width, hh = cv.height, x = cv.getContext('2d'), p = PAL[s % PAL.length];
    var g = x.createLinearGradient(0, 0, w, hh); g.addColorStop(0, p[0]); g.addColorStop(1, p[1]); x.fillStyle = g; x.fillRect(0, 0, w, hh);
    for (var i = 0; i < 11; i++) { var y = hh * ((i * 0.31 + s * 0.17) % 1.2 - 0.1), a = 30 + 70 * ((i * (s + 2) + 3) % 5) / 5; x.beginPath(); x.moveTo(0, y);
      for (var px = 0; px <= w; px += 12) x.lineTo(px, y + Math.sin(px / w * 6.28 * (1 + (i % 3) * 0.5) + s + i) * a); x.lineTo(w, hh); x.lineTo(0, hh); x.closePath();
      x.fillStyle = p[2]; x.globalAlpha = 0.07 + (i % 3) * 0.04; x.fill(); }
    x.globalAlpha = 1;
  }
  Array.prototype.forEach.call(mega.querySelectorAll('.mrow'), function (row) {
    row.addEventListener('pointerenter', function (e) { if (e.pointerType === 'touch') return; art(pc, +row.getAttribute('data-p')); peek.classList.add('on'); });
    row.addEventListener('pointerleave', function () { peek.classList.remove('on'); });
  });

  /* ----- "Fale com a gente": letras sobem mais perto do mouse ----- */
  (function () {
    var big = document.querySelector('.foot .big'); if (!big || reduce) return;
    var chs = big.querySelectorAll('.ch'), wt = 0, R = 0;
    big.addEventListener('pointerenter', function (e) { if (e.pointerType === 'touch') return; clearTimeout(wt); wt = setTimeout(function () { big.classList.add('wave'); }, 650); R = big.getBoundingClientRect().width * 0.13; });
    big.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      Array.prototype.forEach.call(chs, function (c) { var r = c.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = (e.clientY - (r.top + r.height / 2)) * 0.5, d = Math.sqrt(dx * dx + dy * dy) / R; c.style.setProperty('--lift', Math.exp(-d * d).toFixed(3)); });
    });
    big.addEventListener('pointerleave', function () { clearTimeout(wt); big.classList.remove('wave'); Array.prototype.forEach.call(chs, function (c) { c.style.setProperty('--lift', 0); }); });
  })();

  /* ----- cursor quadrado com rótulo ----- */
  var cur = $('cur'), curLab = $('curLab'), cx = -100, cy = -100, tx = -100, ty = -100, pgl = $('pgl');
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return; tx = e.clientX; ty = e.clientY; cur.classList.add('on');
    var host = e.target.closest && e.target.closest('[data-cursor]'), lab = '';
    if (host) lab = (e.target === pgl && pgl.classList.contains('over')) ? 'Abrir' : host.getAttribute('data-cursor');
    curLab.textContent = lab; cur.classList.toggle('big', !!lab);
    peek.style.left = e.clientX + 'px'; peek.style.top = e.clientY + 'px';
  }, { passive: true });
  document.addEventListener('pointerleave', function () { cur.classList.remove('on'); });
  (function follow() { if (getComputedStyle(cur).display === 'none') return; /* cursor desligado: não gasta quadros */ cx += (tx - cx) * 0.22; cy += (ty - cy) * 0.22; cur.style.left = cx + 'px'; cur.style.top = cy + 'px'; requestAnimationFrame(follow); })();

  /* ----- "ver só o vídeo" ----- */

  /* ----- o making of: vídeo de verdade ou cetim de prévia ----- */
  var heroVisible = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { heroVisible = es[0].isIntersecting; document.documentElement.classList.toggle('hero-off', !heroVisible); var v = window.__vid; if (v) { if (heroVisible) v.play().catch(function () {}); else v.pause(); } }).observe(hero);
  function shader() {
  if (!window.THREE) { if (window.DDLoadThree) DDLoadThree(shader); return; }
  if (L) L.task('cena');
  var r; try { r = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance' }); } catch (e) { if (L) L.done('cena'); return; }
  r.setPixelRatio(Math.min(window.devicePixelRatio || 1, (window.innerWidth < 820) ? 1 : 1.25));
  var U = { uRes: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 } };
  var FS = [
    'precision highp float; varying vec2 vUv; uniform vec2 uRes; uniform float uTime;',
    'float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
    'float silkH(vec2 p, float t){ return sin(p.x*2.6 + sin(p.y*1.8 + t)*1.6 + t*0.8)*0.55 + sin(p.x*1.3 - p.y*2.1 + t*1.1)*0.35 + sin(p.y*3.7 + p.x*0.6 - t*0.6)*0.12; }',
    'void main(){',
    '  vec2 p = vec2(vUv.x * uRes.x / uRes.y, vUv.y) * 2.1; float t = uTime * 0.25, e = 0.012;',
    '  float h = silkH(p, t), hx = silkH(p + vec2(e, 0.0), t), hy = silkH(p + vec2(0.0, e), t);',
    '  vec3 n = normalize(vec3((h - hx) / e * 0.35, (h - hy) / e * 0.35, 1.0)), Lg = normalize(vec3(-0.4, 0.6, 0.7));',
    '  float dif = max(dot(n, Lg), 0.0), sp = pow(max(dot(reflect(-Lg, n), vec3(0.0, 0.0, 1.0)), 0.0), 18.0);',
    '  vec3 c = mix(vec3(0.025, 0.03, 0.1), vec3(0.18, 0.23, 0.8), dif * dif) + vec3(0.95, 0.94, 1.0) * sp * 0.4;',
    '  c += (hash(floor(vUv * uRes) + floor(uTime * 24.0)) - 0.5) * 0.05;',
    '  gl_FragColor = vec4(c, 1.0);',
    '}'
  ].join('\n');
  var scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: U, fragmentShader: FS, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', depthTest: false })));
  function fit() { var rc = cv.getBoundingClientRect(); r.setSize(Math.max(1, rc.width), Math.max(1, rc.height), false); U.uRes.value.set(cv.width, cv.height); }
  window.addEventListener('resize', fit); fit(); r.render(scene, cam); if (L) L.done('cena');
  var T = 0, prev = performance.now();
  function frame(now) { requestAnimationFrame(frame); var dt = Math.min(0.05, (now - prev) / 1000); prev = now; if (!heroVisible) return; T += dt; U.uTime.value = T; r.render(scene, cam); }
  requestAnimationFrame(frame);
  }
  var SRCS = VIDEO.blob ? [VIDEO.blob, VIDEO.src] : VIDEO.src ? [VIDEO.src, VIDEO.src.replace(/^.*\//, '')] : [];
  function useVideo(i) {
    var vid = document.createElement('video'); vid.muted = true; vid.loop = true; vid.autoplay = true; vid.playsInline = true; vid.setAttribute('playsinline', ''); vid.setAttribute('webkit-playsinline', ''); vid.setAttribute('muted', ''); vid.defaultMuted = true; vid.disablePictureInPicture = true; vid.controls = false; vid.preload = 'auto';
    if (VIDEO.capa) vid.poster = VIDEO.capa; vid.src = SRCS[i];
    vid.addEventListener('canplay', function () { if (L) L.done('video'); }, { once: true }); setTimeout(function () { if (L) L.done('video'); }, 3000);
    /* iOS: se o Safari bloquear o autoplay (modo de pouca energia), esconde o vídeo (e o botão de play dele), mostra a capa e liga no primeiro toque */
    var blocked = false, armed = false;
    function wake() { if (!blocked) return; var pr = vid.play(); if (pr && pr.then) pr.then(function () { blocked = false; vid.style.visibility = ''; media.style.background = ''; }, function () {}); }
    function arm() { if (armed) return; armed = true; ['touchend', 'click', 'keydown'].forEach(function (ev) { document.addEventListener(ev, wake, { passive: true }); }); }
    function tryPlay() { var pr = vid.play(); if (pr && pr.catch) pr.catch(function () { blocked = true; vid.style.visibility = 'hidden'; if (VIDEO.capa) media.style.background = 'url(' + VIDEO.capa + ') center / cover no-repeat'; arm(); }); }
    vid.addEventListener('playing', function () { blocked = false; vid.style.visibility = ''; media.style.background = ''; });
    vid.addEventListener('canplay', tryPlay, { once: true });
    vid.addEventListener('error', function () { vid.remove(); if (i + 1 < SRCS.length) useVideo(i + 1); else { cv.style.display = ''; if (L) L.done('video'); shader(); } }, { once: true });
    media.appendChild(vid); window.__vid = vid; cv.style.display = 'none';
    document.addEventListener('dd:revealed', tryPlay);
  }
  if (SRCS.length) { if (L) L.task('video'); useVideo(0); } else shader();
})();
