/* ===================== ABERTURA: sobe rápido, o site já fica navegável ===================== */
(function () {
  var html = document.documentElement, veil = document.getElementById('veil'), site = null;
  var num = document.getElementById('vnum'), bar = document.getElementById('vbar'), cap = document.getElementById('vcap');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var seen = false; try { seen = !!sessionStorage.getItem('dd-visto'); sessionStorage.setItem('dd-visto', '1'); } catch (e) {}
  var MIN = reduce ? 250 : 850, HARD = 3000;       // tempo mínimo da abertura e limite de segurança (ms)
  var fontsOk = false, t0 = performance.now(), shown = 0, lifting = false, done = false, hold = 0;

  function reveal() {
    site = site || document.getElementById('site'); if (site) site.classList.add('in');
    html.classList.remove('is-loading'); window.DD_REVEALED = true; document.dispatchEvent(new Event('dd:revealed'));
  }
  function lift() {
    if (lifting) return; lifting = true; cap.textContent = 'Abrindo';
    reveal(); veil.classList.add('lift');
    setTimeout(function () { veil.style.display = 'none'; done = true; }, reduce ? 50 : 1100);
  }
  function frame(now) {
    if (lifting) return;
    var el = now - t0, timeP = Math.min(100, el / MIN * 100), target = Math.min(timeP, fontsOk ? 100 : 88);
    shown += (target - shown) * 0.2; if (target - shown < 0.5) shown = target;
    var n = Math.min(100, Math.floor(shown + 0.5));
    num.textContent = n; bar.style.transform = 'scaleX(' + n / 100 + ')';
    if (n >= 100) { hold = hold || now; if (now - hold > 120) return lift(); }
    if (el > HARD) return lift();
    requestAnimationFrame(frame);
  }
  function restart() {
    if (!done) return; done = false; lifting = false; shown = 0; hold = 0; MIN = reduce ? 250 : 800; t0 = performance.now(); fontsOk = true;
    if (site) site.classList.remove('in'); html.classList.add('is-loading'); window.scrollTo(0, 0); document.dispatchEvent(new Event('dd:restart'));
    cap.textContent = 'Carregando'; veil.style.display = ''; veil.classList.remove('lift'); void veil.offsetWidth; requestAnimationFrame(frame);
  }
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#replay')) restart(); });
  /* Compatível com o código antigo (task/done/set). Só as fontes seguram a abertura: vídeo e galeria carregam depois, sem travar. */
  window.DDLoader = { task: function () {}, done: function () {}, set: function () {}, restart: restart };

  /* Fontes da Adobe: esperadas no máximo 2,8 s; depois o site abre com a fonte reserva e troca quando chegar */
  var l = document.getElementById('tk');
  function ok() { fontsOk = true; }
  function go() { if (!document.fonts || !document.fonts.load) return ok(); Promise.all([document.fonts.load('700 40px "obviously"'), document.fonts.load('500 16px "forma-djr-text"')]).then(ok, ok); }
  if (l) { l.addEventListener('load', go); l.addEventListener('error', ok); if (l.sheet) go(); } else ok();
  setTimeout(ok, 2800);

  if (seen) { /* quem já viu a abertura nesta sessão entra direto */
    veil.style.display = 'none'; done = true; lifting = true;
    document.addEventListener('DOMContentLoaded', reveal);
  } else requestAnimationFrame(frame);

  /* Three.js só é baixado depois que o site já está na tela (galeria 3D e plano B do hero) */
  var q = [], loadingThree = false;
  window.DDLoadThree = function (cb) {
    if (window.THREE) { if (cb) cb(); return; } if (cb) q.push(cb); if (loadingThree) return; loadingThree = true;
    var s = document.createElement('script'); s.src = 'assets/js/three.min.js'; s.async = true;
    s.onload = function () { q.splice(0).forEach(function (f) { f(); }); if (window.DDGaleria) window.DDGaleria(); };
    s.onerror = function () { var n = document.getElementById('loading'); if (n) n.textContent = 'Não foi possível abrir a galeria 3D.'; };
    document.head.appendChild(s);
  };
})();
