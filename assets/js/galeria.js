/* ===================== GALERIA 3D DO PORTFÓLIO (iniciada por DDGaleria, depois que o Three.js chega) ===================== */
window.DDGaleria = function () {
  if (window.__galOn) return; window.__galOn = true;
  /* =====================================================================
     PROJETOS. Para usar fotos reais, preencha:
       img:   endereço da imagem de capa (vertical, 3:4 fica melhor)
       fotos: lista de endereços das fotos que aparecem na tela do projeto
     Sem isso, o site gera imagens de exemplo (tecidos) com as cores de "pal".
     ===================================================================== */
  var REAIS = [
    { k: 'bicho', title: 'Bicho Bagunça', cat: 'Infantil', year: '2027', vert: true, solid: '#2a6fb0' },
    { k: 'bika', title: 'Bika', cat: 'Infantil', year: '2027', vert: true, solid: '#b31d2a' },
    { k: 'hury', title: 'Hury', cat: 'Adulto', year: '2027', vert: false, solid: '#1d2b4a' },
    { k: 'brincar', title: 'Brincar é Arte', cat: 'Infantil', year: '2027', vert: false, solid: '#c9b48e' },
    { k: 'kiko', title: 'Kiko e Kika', cat: 'Infantil', year: '2026', vert: true, solid: '#b98a5e' },
    { k: 'debrisa', title: 'Debrisa', cat: 'Adulto', year: '2027', vert: true, solid: '#2f5f8a' },
    { k: 'kikobaby', title: 'Kiko Baby', cat: 'Infantil', year: '2026', vert: true, solid: '#d9c27a' },
    { k: 'tile', title: 'Tileesul', cat: 'Infantil', year: '2027', vert: true, solid: '#e0a53a' },
    { k: 'randa', title: 'Randa Mundu', cat: 'Infantil', year: '2027', vert: true, solid: '#6f8fa8' },
    { k: 'traja', title: 'Trajadinhos', cat: 'Infantil', year: '2026', vert: true, solid: '#3a4a5e' },
    { k: 'mirante', title: 'Mirante', cat: 'Adulto', year: '', vert: true, solid: '#5b2a2a' },
    { k: 'chalua', title: 'Chaluá', cat: 'Adulto', year: '2026', vert: true, solid: '#d98aa8' }
  ];
  REAIS.forEach(function (p, i) { p.sub = p.cat; p.pal = ['#e9e3d8', '#b9ad98', '#f4efe6', p.solid, '#d8cdb7']; p.seed = 11 + i * 13; });
  var PORT = window.DD_PORT || {};
  REAIS.forEach(function (p) { var d = PORT[p.k]; if (!d) return; p.id = p.k; p.cover = d.capa; p.photo = 'capa'; p.fotos = d.f; p.client = p.title; p.deliver = ''; p.lead = ''; p.body = ''; p.tags = [];
    if (d.v) p.vurl = d.v; });
  REAIS = REAIS.filter(function (p) { return p.cover; });
  var PROJECTS = [];
  /* poucos catálogos: repete a sequência para a roda ficar cheia, sem avisar */
  var NMIN = REAIS.length ? Math.max(REAIS.length, REAIS.length * Math.ceil(9 / REAIS.length)) : 0; for (var r0 = 0; r0 < NMIN; r0++) PROJECTS.push(REAIS[r0 % REAIS.length]);
  var NP = PROJECTS.length, TAU = Math.PI * 2;
  function $(id) { return document.getElementById(id); }
  function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function rgba(hex, a) { var n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; }

  /* ===== Imagens de exemplo: tecidos fluidos desenhados em canvas ===== */
  function makeArt(pal, seed, w, h) {
    var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    var x = cv.getContext('2d'), r = mulberry(seed);
    var g = x.createLinearGradient(0, 0, w * 0.4, h); g.addColorStop(0, pal[3]); g.addColorStop(1, pal[1]);
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (var k = 0; k < 15; k++) {
      var yc = h * (r() * 1.3 - 0.15), amp = h * (0.05 + r() * 0.17), fr = 0.5 + r() * 1.5, ph = r() * TAU, th = h * (0.14 + r() * 0.32);
      var col = pal[(r() * 5) | 0], lite = pal[(r() * 5) | 0];
      var top = [], bot = [];
      for (var px = -10; px <= w + 22; px += 14) {
        var u = px / w, yy = yc + amp * Math.sin(u * TAU * fr + ph) + amp * 0.4 * Math.sin(u * TAU * fr * 2.3 + ph * 1.7);
        top.push([px, yy]); bot.push([px, yy + th * (0.7 + 0.3 * Math.sin(u * TAU * 1.3 + ph))]);
      }
      x.beginPath(); x.moveTo(top[0][0], top[0][1]);
      for (var i = 1; i < top.length; i++) x.lineTo(top[i][0], top[i][1]);
      for (i = bot.length - 1; i >= 0; i--) x.lineTo(bot[i][0], bot[i][1]);
      x.closePath();
      var lg = x.createLinearGradient(0, yc - amp, 0, yc + th + amp);
      lg.addColorStop(0, rgba(col, 0)); lg.addColorStop(0.3, rgba(col, 0.62)); lg.addColorStop(0.68, rgba(lite, 0.3)); lg.addColorStop(1, rgba(col, 0));
      x.fillStyle = lg; x.fill();
    }
    x.lineWidth = 1.2;
    for (k = 0; k < 24; k++) {
      var y0 = h * r(), a2 = h * (0.04 + r() * 0.1), f2 = 0.6 + r() * 1.6, p2 = r() * TAU;
      x.strokeStyle = 'rgba(255,255,255,' + (0.05 + r() * 0.1) + ')'; x.beginPath();
      for (px = 0; px <= w; px += 10) { var yv = y0 + a2 * Math.sin(px / w * TAU * f2 + p2); px ? x.lineTo(px, yv) : x.moveTo(px, yv); }
      x.stroke();
    }
    var vg = x.createRadialGradient(w / 2, h * 0.45, h * 0.2, w / 2, h / 2, h * 0.85);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.5)'); x.fillStyle = vg; x.fillRect(0, 0, w, h);
    for (k = 0; k < Math.round(w * h / 90); k++) { x.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.07)'; x.fillRect(r() * w, r() * h, 1.4, 1.4); }
    return cv;
  }
  function idle(fn) { if (window.requestIdleCallback) requestIdleCallback(fn, { timeout: 500 }); else setTimeout(fn, 40); }
  function loadImg(url, cb) { var im = new Image(); im.crossOrigin = 'anonymous'; im.onload = function () { cb(im); }; im.onerror = function () { cb(null); }; im.src = url; }

  /* ===== Cena ===== */
  var canvas = $('pgl');
  function noGL() { $('loading').textContent = 'Este navegador não abriu a galeria 3D.'; }
  if (!window.THREE) { noGL(); return; }
  var renderer;
  var MOB = (window.matchMedia && matchMedia('(pointer: coarse)').matches) || window.innerWidth < 820;
  try { renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: !MOB, alpha: true, powerPreference: 'high-performance' }); } catch (e) { noGL(); return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MOB ? 1.25 : 1.5));
  renderer.outputEncoding = THREE.sRGBEncoding; renderer.setClearColor(0x000000, 0);
  var ANISO = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
  var world = new THREE.Group(), mirror = new THREE.Group(); scene.add(world, mirror);
  var CH = 2, CW = 1.5, FY = -1, RAD = 6.2, STEP = 0.31;
  mirror.position.y = FY; mirror.scale.set(1, -1, 1);

  /* ----- luz e sombra reais ----- */
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = MOB ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd9d2c4, 0.5));
  var fillL = new THREE.DirectionalLight(0xfff4ea, 0.26); fillL.position.set(0.5, 1.2, 10); scene.add(fillL);
  var key = new THREE.DirectionalLight(0xffffff, 0.5); key.position.set(-5, 8, 3.5); key.castShadow = true; scene.add(key, key.target);
  key.shadow.mapSize.set(1024, 1024); key.shadow.camera.left = -11; key.shadow.camera.right = 11; key.shadow.camera.top = 9; key.shadow.camera.bottom = -9; key.shadow.camera.near = 1; key.shadow.camera.far = 30; key.shadow.bias = -0.0006; key.shadow.radius = 5;
  var floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.ShadowMaterial({ opacity: 0.3 })); floor.rotation.x = -Math.PI / 2; floor.position.set(0, FY, -4); floor.receiveShadow = true; scene.add(floor);
  var T = 0.15, CT = 0.016;
  function stripeTex(vertical) {
    var cv = document.createElement('canvas'); cv.width = vertical ? 256 : 4; cv.height = vertical ? 4 : 256; var x = cv.getContext('2d'); x.fillStyle = '#f4f0e6'; x.fillRect(0, 0, cv.width, cv.height);
    for (var i = 0; i < 256; i += 3) { x.fillStyle = 'rgba(120,108,90,' + (0.06 + ((i * 7) % 5) * 0.025) + ')'; if (vertical) x.fillRect(i, 0, 1, 4); else x.fillRect(0, i, 4, 1); }
    var t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding; t.anisotropy = ANISO; return t;
  }
  var stripeV = stripeTex(true), stripeH = stripeTex(false);
  function spineTex(p) {
    var cv = document.createElement('canvas'); cv.width = 96; cv.height = 1280; var x = cv.getContext('2d');
    x.fillStyle = p.solid || p.pal[3]; x.fillRect(0, 0, 96, 1280);
    var g = x.createLinearGradient(0, 0, 96, 0); g.addColorStop(0, 'rgba(255,255,255,.18)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.25)'); x.fillStyle = g; x.fillRect(0, 0, 96, 1280);
    x.save(); x.translate(48, 640); x.rotate(Math.PI / 2); x.fillStyle = p.ink || '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 40px "obviously","Helvetica Neue",Arial,sans-serif'; x.fillText(p.title.toUpperCase(), 0, 0); x.restore();
    var t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding; t.anisotropy = ANISO; return t;
  }
  var blank = new THREE.DataTexture(new Uint8Array([20, 20, 26, 255]), 1, 1, THREE.RGBAFormat); blank.needsUpdate = true;
  function mkBook(p, i) {
    var g = new THREE.Group(), meshes = [], mats = [];
    function std(o) { o.transparent = true; var m = new THREE.MeshStandardMaterial(o); m.userData.base = m.color.clone(); mats.push(m); return m; }
    function add(geom, m, x, y, z) { var me = new THREE.Mesh(geom, m); me.position.set(x, y, z); me.castShadow = true; me.receiveShadow = true; me.userData.i = i; g.add(me); meshes.push(me); return me; }
    var edge = std({ color: new THREE.Color(p.solid || p.pal[3]), roughness: 0.7 });
    var coverMat = new THREE.MeshPhysicalMaterial({ map: blank, roughness: 0.4, metalness: 0, clearcoat: 0.55, clearcoatRoughness: 0.32, transparent: true }); coverMat.userData.base = coverMat.color.clone(); mats.push(coverMat);
    var pageSide = std({ map: stripeV, roughness: 0.92 }), pageTop = std({ map: stripeH, roughness: 0.92 }), paper = std({ color: new THREE.Color('#f4f0e6'), roughness: 0.92 });
    add(new THREE.BoxGeometry(CW - 0.035, CH - 0.034, T - 2 * CT), [pageSide, paper, pageTop, pageTop, paper, paper], 0.0025, 0, 0);
    var fc = add(new THREE.BoxGeometry(CW, CH, CT), [edge, edge, edge, edge, coverMat, edge], 0, 0, T / 2 - CT / 2);
    add(new THREE.BoxGeometry(CW, CH, CT), [edge, edge, edge, edge, edge, std({ color: new THREE.Color(p.solid || p.pal[3]), roughness: 0.55 })], 0, 0, -T / 2 + CT / 2);
    var sp = std({ map: spineTex(p), roughness: 0.5 }), spE = std({ color: new THREE.Color(p.solid || p.pal[3]), roughness: 0.6 });
    add(new THREE.BoxGeometry(0.026, CH - 0.0012, T - 0.0012), [spE, sp, spE, spE, spE, spE], -CW / 2 - 0.009, 0, 0);
    return { g: g, meshes: meshes, mats: mats, coverMat: coverMat };
  }
  function labelTex(text) {
    var cv = document.createElement('canvas'); cv.width = 640; cv.height = 72; var x = cv.getContext('2d');
    x.font = '500 23px "forma-djr-text", "Helvetica Neue", Arial, sans-serif'; x.fillStyle = 'rgba(20,19,17,0.82)'; x.textBaseline = 'middle';
    var s = text.toUpperCase(), sp = 4.5, w = 0, i; for (i = 0; i < s.length; i++) w += x.measureText(s[i]).width + sp; w -= sp;
    var xx = 320 - w / 2; for (i = 0; i < s.length; i++) { x.fillText(s[i], xx, 38); xx += x.measureText(s[i]).width + sp; }
    var t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding; t.anisotropy = ANISO; return t;
  }
  /* capa de catálogo: foto + tipografia + dobra da lombada */
  function coverCanvas(p, art) {
    var w = 720, h = 960, cv = document.createElement('canvas'); cv.width = w; cv.height = h; var x = cv.getContext('2d');
    if (p.cover && art) { var iw0 = art.width, ih0 = art.height, s0 = Math.max(w / iw0, h / ih0); x.drawImage(art, (w - iw0 * s0) / 2, (h - ih0 * s0) / 2, iw0 * s0, ih0 * s0);
      var g0 = x.createLinearGradient(0, 0, w * 0.08, 0); g0.addColorStop(0, 'rgba(0,0,0,.34)'); g0.addColorStop(.5, 'rgba(0,0,0,.08)'); g0.addColorStop(.6, 'rgba(255,255,255,.18)'); g0.addColorStop(.8, 'rgba(0,0,0,.12)'); g0.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g0; x.fillRect(0, 0, w * 0.08, h);
      var s1 = x.createLinearGradient(0, 0, w, h); s1.addColorStop(0, 'rgba(255,255,255,.06)'); s1.addColorStop(.5, 'rgba(255,255,255,0)'); s1.addColorStop(1, 'rgba(0,0,0,.08)'); x.fillStyle = s1; x.fillRect(0, 0, w, h); return cv; }
    if (p.photo && art) { var iw = art.width, ih = art.height, s = Math.max(w / iw, h / ih), dw = iw * s, dh = ih * s; x.drawImage(art, (w - dw) / 2, (h - dh) * 0.35, dw, dh); }
    else { x.fillStyle = p.solid || p.pal[3]; x.fillRect(0, 0, w, h); }
    var ink = p.photo ? '#ffffff' : (p.ink || '#fff');
    if (p.photo) { var sc = x.createLinearGradient(0, h * 0.5, 0, h); sc.addColorStop(0, 'rgba(0,0,0,0)'); sc.addColorStop(1, 'rgba(0,0,0,.62)'); x.fillStyle = sc; x.fillRect(0, h * 0.5, w, h * 0.5); var st = x.createLinearGradient(0, 0, 0, h * 0.2); st.addColorStop(0, 'rgba(0,0,0,.28)'); st.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = st; x.fillRect(0, 0, w, h * 0.2); }
    x.fillStyle = ink; x.textBaseline = 'alphabetic';
    x.font = '500 21px "forma-djr-text","Helvetica Neue",Arial,sans-serif'; x.textAlign = 'left'; var lab = (p.sub || '').toUpperCase(), xx = 64; for (var i = 0; i < lab.length; i++) { x.fillText(lab[i], xx, 82); xx += x.measureText(lab[i]).width + 4; }
    x.textAlign = 'right'; x.fillText(p.year, w - 48, 82);
    x.fillRect(64, 104, w - 112, 1.5);
    x.textAlign = 'left'; var fs = 108; x.font = '700 ' + fs + 'px "obviously","Helvetica Neue",Arial,sans-serif'; while (x.measureText(p.title).width > w - 130 && fs > 50) { fs -= 4; x.font = '700 ' + fs + 'px "obviously","Helvetica Neue",Arial,sans-serif'; }
    x.fillText(p.title, 60, h - 96);
    x.font = '500 20px "forma-djr-text","Helvetica Neue",Arial,sans-serif'; x.globalAlpha = 0.85; x.fillText('DESIGN DIFERENTE', 64, h - 52); x.globalAlpha = 1;
    // dobra da lombada, brilho do papel e leve granulado
    var gr = x.createLinearGradient(0, 0, w * 0.08, 0); gr.addColorStop(0, 'rgba(0,0,0,.36)'); gr.addColorStop(.5, 'rgba(0,0,0,.1)'); gr.addColorStop(.6, 'rgba(255,255,255,.2)'); gr.addColorStop(.8, 'rgba(0,0,0,.14)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, w * 0.08, h);
    var sh = x.createLinearGradient(0, 0, w, h); sh.addColorStop(0, 'rgba(255,255,255,.07)'); sh.addColorStop(.5, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(0,0,0,.09)'); x.fillStyle = sh; x.fillRect(0, 0, w, h);
    return cv;
  }
  var cards = PROJECTS.map(function (p, i) {
    var b = mkBook(p, i); world.add(b.g);
    var lab = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.25), new THREE.MeshBasicMaterial({ map: labelTex(p.title), transparent: true, depthWrite: false, opacity: 0 })); world.add(lab);
    return { p: p, front: b.g, meshes: b.meshes, mats: b.mats, coverMat: b.coverMat, lab: lab, ready: 0, hov: 0, tx: 0, ty: 0, mx: 0.5, my: 0.5, art: null, url: null, op: 0 };
  });
  function setTex(c, source) {
    var p = c.p, cvs = coverCanvas(p, p.photo ? source : null);
    var t = new THREE.CanvasTexture(cvs); t.encoding = THREE.sRGBEncoding; t.anisotropy = ANISO; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true;
    if (c.coverMat.map && c.coverMat.map !== blank) c.coverMat.map.dispose(); c.coverMat.map = t; c.coverMat.needsUpdate = true; c.ready = Math.max(c.ready, 0.0001);
  }
  // gera as imagens aos poucos, para a página não travar
  var gi = 0;
  function nextArt() {
    if (gi >= NP) { $('loading').classList.add('off'); artDone = true; if (galVisible) startIntro(); return; }
    var c = cards[gi++], p = c.p, src = p.cover || (p.photo && window.DD_IMG && window.DD_IMG[p.photo]);
    if (src) { loadImg(src, function (im) { if (im) { c.art = im; c.src = im; setTex(c, im); } else { c.art = makeArt(p.pal, p.seed, 720, 960); setTex(c, null); } idle(nextArt); }); }
    else { c.art = makeArt(p.pal, p.seed, 720, 960); c.src = null; setTex(c, c.art); idle(nextArt); }
  }

  /* ===== Câmera ===== */
  var HV = 4.3, camBaseZ = 12;
  function fit() {
    var rc = canvas.getBoundingClientRect(), w = Math.max(1, rc.width), h = Math.max(1, rc.height), asp = w / h;
    renderer.setSize(w, h, false); camera.aspect = asp;
    HV = Math.max(3.9, 3.0 / asp);
    camBaseZ = HV / (2 * Math.tan(16 * Math.PI / 180));
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', fit); fit();

  /* ===== Estado e interface ===== */
  var pos = 3.5, target = 3.5, active = 0, focus = 0, lastInt = -1e9, speed = 0, introT = 0, introOn = false, openAmt = 0, panelOpen = -1, hoverI = -1, dragging = false, lastActive = -2;
  var introStart = 0;
  function startIntro() { introOn = true; introStart = performance.now(); }
  var dotsEl = $('dots'), srEl = $('sr');
  PROJECTS.forEach(function (p, i) {
    var b = document.createElement('button'); b.className = 'dot'; b.type = 'button'; b.setAttribute('aria-label', p.title);
    b.addEventListener('click', function () { touch(); target = near(i); }); dotsEl.appendChild(b);
    var li = document.createElement('li'), bb = document.createElement('button'); bb.type = 'button'; bb.textContent = 'Abrir projeto: ' + p.title;
    bb.addEventListener('click', function () { openProject(i); }); li.appendChild(bb); srEl.appendChild(li);
  });
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function mod(n) { return ((n % NP) + NP) % NP; }
  function near(i) { return i + NP * Math.round((target - i) / NP); }
  function touch() { lastInt = performance.now(); }
  function setActive(i) {
    if (i === lastActive) return; var wasIdle = lastActive < 0; lastActive = i;
    var meta = $('meta'), p = i >= 0 ? PROJECTS[i] : null;
    function apply() {
      if (p) {
        $('count').textContent = ''; $('name').textContent = p.title; $('cat').textContent = ''; meta.classList.remove('idle');
      } else { meta.classList.add('idle') }
      Array.prototype.forEach.call(dotsEl.children, function (d, k) { d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
      meta.classList.remove('swap');
    }
    $('glow').style.setProperty('--g', p ? p.pal[2] : '#e2dcd0');
    if (wasIdle || !p) apply(); else { meta.classList.add('swap'); setTimeout(apply, 180); }
  }
  function go(d) { touch(); target = Math.round(target) + d; }

  /* ===== Ponteiro: arrastar, rolar, clicar ===== */
  var ray = new THREE.Raycaster(), ndc = new THREE.Vector2(9, 9), drag = { on: false, x: 0, y: 0, sx: 0, moved: 0, vx: 0, t: 0, startTarget: 0 }, wheelT = null;
  function setNdc(e) { var rc = canvas.getBoundingClientRect(); ndc.set((e.clientX - rc.left) / rc.width * 2 - 1, -((e.clientY - rc.top) / rc.height) * 2 + 1); }
  var allMeshes = []; cards.forEach(function (c) { allMeshes = allMeshes.concat(c.meshes); });
  function pick() {
    ray.setFromCamera(ndc, camera);
    var hits = ray.intersectObjects(allMeshes, false), best = null;
    for (var k = 0; k < hits.length; k++) { var c = cards[hits[k].object.userData.i]; if (c.op > 0.35) { best = hits[k]; break; } }
    return best;
  }
  function pxPerCard() { var rc = canvas.getBoundingClientRect(); return rc.width * 1.9 / (HV * camera.aspect); }
  canvas.addEventListener('pointerdown', function (e) {
    if (panelOpen >= 0) return;
    touch(); drag.f0 = focus; drag.on = true; drag.x = e.clientX; drag.sx = e.clientX; drag.y = e.clientY; drag.moved = 0; drag.vx = 0; drag.t = performance.now(); drag.startTarget = target;
    canvas.classList.add('down'); try { canvas.setPointerCapture(e.pointerId); } catch (x) {}
  });
  canvas.addEventListener('pointermove', function (e) {
    setNdc(e);
    if (drag.on) {
      var dx = e.clientX - drag.x, now = performance.now(), dt = Math.max(8, now - drag.t);
      drag.moved += Math.abs(dx); drag.vx = drag.vx * 0.6 + (dx / dt) * 0.4; drag.x = e.clientX; drag.t = now;
      target -= dx / pxPerCard(); touch();
    }
  });
  function endDrag(e) {
    if (!drag.on) return; drag.on = false; canvas.classList.remove('down');
    if (drag.moved < 7) {
      setNdc(e); var h = pick();
      if (h) { openProject(h.object.userData.i); }
      else target = Math.round(drag.startTarget);
    } else {
      var fling = -drag.vx * 260 / pxPerCard(); target = Math.round(target + fling); touch();
    }
  }
  canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', function () { ndc.set(9, 9); });
  canvas.addEventListener('wheel', function (e) {
    if (panelOpen >= 0 || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); // rolagem vertical continua sendo da página
    var d = e.deltaX;
    touch(); target += d / 520;
    clearTimeout(wheelT); wheelT = setTimeout(function () { target = Math.round(target); touch(); }, 140);
  }, { passive: false });
  window.addEventListener('keydown', function (e) {
    if (panelOpen >= 0) { if (e.key === 'Escape') closeProject(); else if (e.key === 'ArrowRight') switchProject(1); else if (e.key === 'ArrowLeft') switchProject(-1); return; }
    if (!galVisible) return;
    if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1); else if (e.key === 'Enter' && document.activeElement === document.body) openProject(mod(Math.round(target)));
  });

  /* ===== Tela do projeto ===== */
  var panel = $('panel'), galCache = {}, io = null;
  function artURL(c) {
    if (c.url) return c.url;
    c.url = c.p.cover || coverCanvas(c.p, c.p.photo ? c.src : null).toDataURL('image/jpeg', 0.9);
    return c.url;
  }
  /* composição editorial: tamanhos e alturas variados, sem grade rígida */
  var SLOTS = [
    { c: '1 / span 6', mt: 0, sp: 0.04, mc: '1 / span 6' },
    { c: '8 / span 4', mt: 22, sp: 0.16, mc: '3 / span 4' },
    { c: '2 / span 3', mt: -4, sp: 0.1, mc: '1 / span 3' },
    { c: '6 / span 5', mt: 12, sp: -0.04, mc: '4 / span 3' },
    { c: '1 / span 4', mt: 16, sp: 0.12, mc: '1 / span 6' },
    { c: '6 / span 7', mt: -2, sp: 0.02, mc: '2 / span 5' },
    { c: '3 / span 4', mt: 8, sp: 0.14, mc: '1 / span 4' },
    { c: '9 / span 3', mt: 26, sp: 0.2, mc: '4 / span 3' }
  ];
  function galleryFor(i) {
    if (galCache[i]) return galCache[i]; var p = PROJECTS[i], out = [];
    var pools = { c: [], l: [], s: [] };
    (p.fotos || []).forEach(function (u) { if (u && u.u) pools[u.k || 'c'].push({ url: u.u, w: u.w, h: u.h, k: u.k || 'c' }); });
    function take(k) { var o = ['c', 'l', 's'], q = pools[k].length ? k : o.filter(function (x) { return pools[x].length; })[0]; return q ? pools[q].shift() : null; }
    var seq = ['c', 'l', 's', 'v', 'l', 'c', 's', 'c', 'l', 'c'];
    seq.forEach(function (k) {
      if (k === 'v') { if (p.vurl) out.push({ video: true, src: p.vurl, vert: p.vert, k: 'v' }); else { var x0 = take('c'); if (x0) out.push(x0); } return; }
      var x = take(k); if (x) out.push(x);
    });
    if (!p.fotos && p.video && window.__vurl) out.push({ video: true, src: window.__vurl, k: 'v' });
    return (galCache[i] = out);
  }
  var parItems = [];
  /* cacho: uma foto central e as outras em volta, juntas, tamanhos variados */
  var curGal = [];
  function galleryFor(i) {
    if (galCache[i]) return galCache[i]; var p = PROJECTS[i];
    var out = (p.fotos || []).filter(function (u) { return u && u.u && (u.k || 'c') === 'c'; }).map(function (u) { return { url: u.u, w: u.w, h: u.h }; });
    if (p.vurl) out.splice(Math.floor(out.length / 2), 0, { video: true, src: p.vurl, w: p.vert ? 9 : 16, h: p.vert ? 16 : 9 });
    return (galCache[i] = out);
  }
  /* cacho sem cortes: cada foto mantém a proporção original; linhas mais largas no meio */
  function layoutGal() {
    var g = $('pgal'), tiles = g.children, n = curGal.length; if (!n) return;
    var small = window.innerWidth <= 760, CW = g.parentNode.clientWidth, side = small ? 12 : Math.max(24, CW * 0.04), Wmax = CW - 2 * side;
    var vh = $('pscroll').clientHeight, gap = small ? 5 : Math.max(6, CW * 0.006);
    var asp = curGal.map(function (f) { return f.w / f.h; }), A = asp.reduce(function (a, b) { return a + b; }, 0);
    var R = small ? Math.max(3, Math.round(A / 1.4)) : Math.max(4, Math.min(10, Math.round(A / 1.8)));
    var prof = []; for (var r = 0; r < R; r++) { var tt = R > 1 ? (r / (R - 1)) * 2 - 1 : 0; prof.push(1 - 0.45 * tt * tt); }
    var ps = prof.reduce(function (a, b) { return a + b; }, 0), rows = [], cur = [], acc = 0, ri = 0, need = A * prof[0] / ps;
    for (var k = 0; k < n; k++) {
      if (cur.length >= 2 && ri < R - 1 && Math.abs(acc + asp[k] - need) > Math.abs(acc - need)) { rows.push(cur); cur = []; acc = 0; ri++; need = A * prof[ri] / ps; }
      cur.push(k); acc += asp[k]; }
    if (cur.length) rows.push(cur);
    function heights(Wm) { var hs0 = rows.map(function (row, r) { var wr = Wm * prof[Math.min(r, prof.length - 1)], sa = 0; row.forEach(function (k) { sa += asp[k]; }); return (wr - gap * (row.length - 1)) / sa; });
      var srt = hs0.slice().sort(function (a, b) { return a - b; }), med = srt[Math.floor(srt.length / 2)]; return hs0.map(function (v, r) { var sa = 0; rows[r].forEach(function (k) { sa += asp[k]; }); var hmax = (CW - 2 * side - gap * (rows[r].length - 1)) / sa; return Math.min(hmax, Math.max(med * 0.9, Math.min(v, med * 1.1))); }); }
    var hs = heights(Wmax), tot = hs.reduce(function (a, b) { return a + b; }, 0) + gap * (rows.length - 1), maxH = vh * (small ? 3 : 6);
    if (tot > maxH) { Wmax *= maxH / tot; hs = heights(Wmax); tot = hs.reduce(function (a, b) { return a + b; }, 0) + gap * (rows.length - 1); }
    var top0 = small ? 120 : Math.max(small ? 120 : 96, (vh - tot) / 2), y = top0, cx0 = CW / 2, cy0 = top0 + tot / 2;
    Array.prototype.forEach.call(tiles, function (el) { el.style.display = 'none'; });
    rows.forEach(function (row, r) {
      var hh = hs[r], wsum = gap * (row.length - 1); row.forEach(function (k) { wsum += asp[k] * hh; });
      var x = (CW - wsum) / 2 + (r % 2 ? 1 : -1) * Wmax * 0.012;
      row.forEach(function (k, j) {
        var el = tiles[k], w = asp[k] * hh, jy = ((k * 37) % 7 - 3) * (small ? 0.6 : 1.4);
        el.style.display = ''; el.style.left = x.toFixed(1) + 'px'; el.style.top = (y + jy).toFixed(1) + 'px'; el.style.width = w.toFixed(1) + 'px'; el.style.height = hh.toFixed(1) + 'px';
        var dx = (x + w / 2 - cx0) / 160, dy = (y + hh / 2 - cy0) / 160, dist = Math.sqrt(dx * dx + dy * dy);
        el.dataset.dx = dx; el.dataset.dy = dy; el.style.setProperty('--d', (0.06 + dist * 0.09).toFixed(2) + 's');
        el.style.setProperty('--fx', (-dx * 60).toFixed(0) + 'px'); el.style.setProperty('--fy', (-dy * 60).toFixed(0) + 'px');
        x += w + gap;
      });
      y += hh + gap;
    });
    g.style.height = Math.ceil(y + (small ? 40 : 30)) + 'px';
  }
  function W0() { return parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--gut')) || 24; }
  var gmx = 0, gmy = 0;
  function galMouse(e) {
    var g = $('pgal'), r = g.getBoundingClientRect(); gmx = (e.clientX - r.left) / r.width - 0.5; gmy = (e.clientY - r.top) / r.height - 0.5;
    if (reduce) return;
    Array.prototype.forEach.call(g.children, function (el) { var dx = +el.dataset.dx || 0, dy = +el.dataset.dy || 0, k = 1 + Math.sqrt(dx * dx + dy * dy) * 0.5;
      el.style.setProperty('--px', (-gmx * 14 * k).toFixed(1) + 'px'); el.style.setProperty('--py', (-gmy * 10 * k).toFixed(1) + 'px'); });
  }
  $('pgal').addEventListener('mousemove', galMouse);
  $('pgal').addEventListener('mouseover', function (e) { $('pgal').classList.toggle('hov', !!e.target.closest('.tile')); });
  $('pgal').addEventListener('mouseleave', function () { $('pgal').classList.remove('hov'); });
  var plb = $('plb');
  $('pgal').addEventListener('click', function (e) { var t0 = e.target.closest('.tile'); if (!t0 || t0.classList.contains('vid')) return; plb.querySelector('img').src = t0.querySelector('img').src; plb.classList.add('on'); try { history.pushState({ dd: 'foto' }, ''); } catch (er) {} });
  function plbShut() { if (!plb.classList.contains('on')) return; if (history.state && history.state.dd === 'foto') history.back(); else plb.classList.remove('on'); }
  plb.addEventListener('click', plbShut);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && plb.classList.contains('on')) { e.stopPropagation(); plbShut(); } }, true);
  window.addEventListener('popstate', function () { if (plb.classList.contains('on') && !(history.state && history.state.dd === 'foto')) plb.classList.remove('on'); });
  window.addEventListener('resize', function () { if ($('panel').classList.contains('open')) layoutGal(); });
  function parallax() {}
  function fill(i) {
    var p = PROJECTS[i], c = cards[i], nx = PROJECTS[(i + 1) % NP];
    panel.style.setProperty('--pc', p.pal[2]);
    $('phero').src = artURL(c); $('phero').alt = 'Capa do projeto ' + p.title;
    $('pcat').textContent = ''; $('pt').textContent = p.title; $('plead').textContent = p.lead; $('pbody').textContent = p.body;
    var pf = $('pfacts'); pf.textContent = '';
    [['Cliente', p.client], ['Ano', p.year], ['Entrega', p.deliver]].forEach(function (f) { var d = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = f[0]; dd.textContent = f[1] || ''; d.appendChild(dt); d.appendChild(dd); pf.appendChild(d); });
    var pt = $('ptags'); pt.textContent = '';
    (p.tags || []).forEach(function (t) { var li = document.createElement('li'); li.textContent = t; pt.appendChild(li); });
    $('pcount').textContent = ''; $('pnextname').textContent = nx.title;
    var g = $('pgal'); g.textContent = '';
    parItems = []; curGal = galleryFor(i); g.classList.remove('in', 'hov');
    curGal.forEach(function (f) { var b;
      if (f.video) { b = document.createElement('div'); b.className = 'tile vid'; var vd = document.createElement('video'); vd.src = f.src; vd.muted = true; vd.loop = true; vd.autoplay = true; vd.playsInline = true; vd.setAttribute('playsinline', ''); b.appendChild(vd); }
      else { b = document.createElement('button'); b.type = 'button'; b.className = 'tile'; b.setAttribute('aria-label', 'Ampliar foto'); var im = document.createElement('img'); im.src = f.url; im.alt = ''; im.decoding = 'async'; b.appendChild(im); }
      g.appendChild(b); });
    Array.prototype.forEach.call(g.querySelectorAll('video'), function (v) { v.play().catch(function () {}); });
    layoutGal();
    $('pscroll').scrollTop = 0;
    requestAnimationFrame(function () { requestAnimationFrame(function () { g.classList.add('in'); }); });
    parallax();
  }
  var parQ = false; $('pscroll').addEventListener('scroll', function () { if (parQ) return; parQ = true; requestAnimationFrame(function () { parQ = false; parallax(); }); }, { passive: true });
  var closeT = null;
  function openProject(i) {
    if (panelOpen >= 0 || i < 0 || i >= NP) return; clearTimeout(closeT);
    touch(); panelOpen = i; target = near(i); fill(i);
    var cx = innerWidth / 2, cy = innerHeight * 0.52, c = cards[i], v = new THREE.Vector3(c.front.position.x, c.front.position.y, c.front.position.z).project(camera);
    var crc = canvas.getBoundingClientRect(); cx = crc.left + (v.x * 0.5 + 0.5) * crc.width; cy = crc.top + (-v.y * 0.5 + 0.5) * crc.height; document.documentElement.classList.add('panel-open');
    panel.style.setProperty('--ox', cx + 'px'); panel.style.setProperty('--oy', cy + 'px');
    panel.setAttribute('aria-hidden', 'false'); panel.classList.remove('closing'); void panel.offsetWidth; panel.classList.add('open');
    setTimeout(function () { $('pclose').focus({ preventScroll: true }); }, 700);
  }
  function closeProject() {
    Array.prototype.forEach.call($('pgal').querySelectorAll('video'), function (v) { v.pause(); });
    if (panelOpen < 0) return; var i = panelOpen; panelOpen = -1; touch(); target = near(i);
    var c = cards[i], v = new THREE.Vector3(c.front.position.x, c.front.position.y, c.front.position.z).project(camera);
    var crc = canvas.getBoundingClientRect(); panel.style.setProperty('--ox', crc.left + (v.x * 0.5 + 0.5) * crc.width + 'px'); panel.style.setProperty('--oy', crc.top + (-v.y * 0.5 + 0.5) * crc.height + 'px'); document.documentElement.classList.remove('panel-open');
    panel.classList.add('closing'); panel.classList.remove('open'); panel.setAttribute('aria-hidden', 'true');
    closeT = setTimeout(function () { panel.classList.remove('closing'); }, 1000);
  }
  var switching = false;
  function switchProject(d) {
    if (panelOpen < 0 || switching) return; switching = true;
    var n = (panelOpen + d + NP) % NP; panel.classList.add('swap');
    setTimeout(function () { panelOpen = n; target = near(n); touch(); fill(n); void panel.offsetWidth; panel.classList.remove('swap'); switching = false; }, 280);
  }
  $('pclose').addEventListener('click', function () { closeProject(); });
  $('pprev').addEventListener('click', function () { switchProject(-1); });
  $('pnext').addEventListener('click', function () { switchProject(1); });
  $('pnextbig').addEventListener('click', function () { switchProject(1); });
  // pequeno paralaxe na capa
  panel.addEventListener('pointermove', function (e) {
    var im = $('phero'); if (!im) return; var x = (e.clientX / innerWidth - 0.5), y = (e.clientY / innerHeight - 0.5);
    im.style.transform = 'translate3d(' + (-x * 18) + 'px,' + (-y * 18) + 'px,0) scale(1.02)';
  });
  if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('500 23px "forma-djr-text"'), document.fonts.load('700 60px "obviously"')]).then(function () {
    cards.forEach(function (c) { if (c.ready > 0) setTex(c, c.src || c.art); var o = c.lab.material.map; c.lab.material.map = labelTex(c.p.title); c.lab.material.needsUpdate = true; o.dispose(); });
  }).catch(function () {});

  /* ===== Laço ===== */
  function sstep(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
  var prev = performance.now(), mouseSmooth = new THREE.Vector2();
  function frame(now) {
    requestAnimationFrame(frame);
    if (MOB && now - prev < 30) return;
    var dt = Math.min(0.05, (now - prev) / 1000); prev = now; var tt = now / 1000;
    if (!galVisible && panelOpen < 0) return;
    pos += (target - pos) * (1 - Math.exp(-dt * 7.5));
    var ai = mod(Math.round(pos)); active = ai;
    introT = introOn ? Math.min(1, (now - introStart) / (reduce ? 1 : 2100)) : 0;
    var userActive = (now - lastInt < 3600) || panelOpen >= 0;
    focus += ((userActive ? 1 : 0) - focus) * (1 - Math.exp(-dt * 3));
    speed += (((userActive || hoverI >= 0) ? 0 : 0.14) - speed) * (1 - Math.exp(-dt * 1.6)); target += speed * dt;
    openAmt += ((panelOpen >= 0 ? 1 : 0) - openAmt) * (1 - Math.exp(-dt * 5));
    // câmera: leve respiração com o mouse e aproximação ao abrir
    mouseSmooth.x += ((ndc.x > 5 ? 0 : ndc.x) - mouseSmooth.x) * (1 - Math.exp(-dt * 3)); mouseSmooth.y += ((ndc.y > 5 ? 0 : ndc.y) - mouseSmooth.y) * (1 - Math.exp(-dt * 3));
    camera.position.set(mouseSmooth.x * 0.25, 1.45 + mouseSmooth.y * 0.08, camBaseZ - openAmt * 2.4); camera.lookAt(mouseSmooth.x * 0.1, 0.05, 0);
    key.position.set(-5 + (reduce ? 0 : Math.sin(tt * 0.27) * 1.7) + mouseSmooth.x * 1.2, 8 + (reduce ? 0 : Math.cos(tt * 0.21) * 0.6), 3.5);
    var h = (!dragging && ndc.x < 5 && !drag.on && panelOpen < 0) ? pick() : null; hoverI = h ? h.object.userData.i : -1;
    setActive(hoverI >= 0 ? hoverI : (focus > 0.5 ? ai : -1)); var oi = panelOpen >= 0 ? panelOpen : ai;
    canvas.classList.toggle('over', hoverI >= 0);
    for (var i = 0; i < NP; i++) {
      var c = cards[i], d = (((i - pos + NP / 2) % NP) + NP) % NP - NP / 2, ad = Math.abs(d), sg = d < 0 ? -1 : 1;
      var act = sstep(1 - ad) * focus, hv = c.hov;
      var ang = Math.max(-1.5, Math.min(1.5, d * STEP));
      var x = Math.sin(ang) * RAD + sg * 0.42 * sstep(Math.min(1, ad)) * focus;
      var z = (Math.cos(ang) - 1) * RAD + 0.8 * act + 0.35 * hv - openAmt * (i === oi ? 0 : 1.5);
      var sc = 1 + 0.13 * act + 0.05 * hv;
      var il = introOn ? sstep((introT * 2.4 - Math.min(ad, 4) * 0.3) ) : 0;
      c.ready += ((c.ready > 0 ? 1 : 0) - c.ready) * (1 - Math.exp(-dt * 4));
      var op = (1 - sstep((ad - 2.7) / 1.5)) * il * c.ready * (1 - openAmt * (i === oi ? 0 : 0.8));
      var isH = (i === hoverI);
      c.hov += ((isH ? 1 : 0) - c.hov) * (1 - Math.exp(-dt * 8));
      if (isH && h) { c.mx = h.uv.x; c.my = h.uv.y; }
      var tgx = isH ? (c.my - 0.5) * 0.22 : 0, tgy = isH ? (c.mx - 0.5) * 0.3 : 0;
      c.tx += (tgx - c.tx) * (1 - Math.exp(-dt * 7)); c.ty += (tgy - c.ty) * (1 - Math.exp(-dt * 7));
      var hh = CH * sc, y = FY + hh / 2 + (1 - il) * -0.9;
      var ry = -ang * 0.85 + c.ty, rx = c.tx;
      var swy = reduce ? 0 : Math.sin(tt * 0.55 + i * 1.9) * 0.05, swx = reduce ? 0 : Math.sin(tt * 0.43 + i * 2.3) * 0.012;
      c.front.position.set(x, y, z); c.front.rotation.set(rx + swx - 0.02, ry + swy, 0); c.front.scale.setScalar(sc);
      c.op = op; c.front.visible = op > 0.015; var cast = op > 0.55;
      var tk = 1 - 0.2 * Math.min(1, sstep(Math.min(1, ad)) * 0.5 * focus * 2);
      for (var m = 0; m < c.mats.length; m++) { var mt = c.mats[m]; mt.opacity = op; mt.color.copy(mt.userData.base).multiplyScalar(tk); }
      c.coverMat.clearcoat = 0.5 + 0.4 * c.hov;
      for (m = 0; m < c.meshes.length; m++) c.meshes[m].castShadow = cast;
      c.lab.position.set(x + Math.sin(ry) * 0.01, FY + hh + 0.2, z + 0.1); c.lab.rotation.set(0, ry, 0); c.lab.material.opacity = op * (1 - sstep(ad / 3.4)) * 0.95 * (1 - openAmt);
    }
    if (openAmt < 0.985 || panelOpen < 0) renderer.render(scene, camera);
  }
  // só gera as imagens depois da abertura, e só anima a entrada quando a galeria aparece na tela
  var galVisible = false, artDone = false;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { galVisible = es[0].isIntersecting; if (galVisible && artDone && !introOn) startIntro(); }, { threshold: 0.15 }).observe(canvas);
  else galVisible = true;
  function begin() { setTimeout(nextArt, 60); }
  if (document.documentElement.classList.contains('is-loading')) document.addEventListener('dd:revealed', begin, { once: true }); else begin();
  requestAnimationFrame(frame);
  /* ----- projeto no endereço (#projeto-hury): a seta voltar fecha o projeto e o link abre direto nele ----- */
  var HASH = /^#projeto-([a-z0-9-]+)$/;
  function hashK() { var m = HASH.exec(location.hash); return m ? m[1] : null; }
  function setHash(k, push) { var u = location.pathname + location.search + (k ? '#projeto-' + k : ''); try { history[push ? 'pushState' : 'replaceState'](k ? { dd: 'p' } : null, '', u); } catch (e) {} }
  function idxOf(k) { var best = -1, bd = 1e9; for (var i = 0; i < NP; i++) { if (PROJECTS[i].k !== k) continue; var d = Math.abs(((i - pos) % NP + NP) % NP); d = Math.min(d, NP - d); if (d < bd) { bd = d; best = i; } } return best; }
  var _open = openProject, _close = closeProject, _switch = switchProject;
  openProject = function (i) { var was = panelOpen; _open(i); if (was < 0 && panelOpen >= 0 && hashK() !== PROJECTS[panelOpen].k) setHash(PROJECTS[panelOpen].k, true); };
  switchProject = function (d) { if (panelOpen < 0 || switching) return; var n = (panelOpen + d + NP) % NP; _switch(d); setHash(PROJECTS[n].k, false); };
  closeProject = function () { if (panelOpen < 0) return; if (history.state && history.state.dd === 'p') history.back(); else { _close(); if (hashK()) setHash(null, false); } };
  window.addEventListener('popstate', function () {
    var k = hashK();
    if (!k) { if (panelOpen >= 0) _close(); return; }
    var i = idxOf(k); if (i < 0) return;
    if (panelOpen < 0) _open(i); else if (PROJECTS[panelOpen].k !== k) { _close(); _open(i); }
  });
  function deep() {
    var k = hashK(); if (!k || panelOpen >= 0) return; var i = idxOf(k);
    if (i < 0) { setHash(null, false); return; }
    var w = document.getElementById('portfolio'); if (w) w.scrollIntoView({ behavior: 'instant', block: 'center' });
    setTimeout(function () { _open(i); }, 60);
  }
  window.addEventListener('hashchange', function () { if (hashK() && panelOpen < 0) deep(); });
  if (document.documentElement.classList.contains('is-loading')) document.addEventListener('dd:revealed', function () { setTimeout(deep, 150); }, { once: true }); else deep();
  window.PORTFOLIO = { open: openProject, close: closeProject, go: function (i) { touch(); target = near(i); } };
};

/* Baixa o Three.js quando o site já abriu: logo depois da abertura, nos intervalos livres, ou antes se a galeria estiver perto da tela */
(function () {
  function later() { setTimeout(function () { if (window.requestIdleCallback) requestIdleCallback(function () { DDLoadThree(); }, { timeout: 2000 }); else DDLoadThree(); }, 1800); }
  var pg = document.getElementById('pgl');
  if (pg && 'IntersectionObserver' in window) new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { DDLoadThree(); o.disconnect(); } }, { rootMargin: '700px 0px' }).observe(pg);
  if (/^#projeto-/.test(location.hash)) DDLoadThree(); /* link direto para um projeto: baixa a galeria já */
  window.addEventListener('hashchange', function () { if (/^#projeto-/.test(location.hash)) DDLoadThree(); });
  if (window.DD_REVEALED) later(); else document.addEventListener('dd:revealed', later, { once: true });
})();
