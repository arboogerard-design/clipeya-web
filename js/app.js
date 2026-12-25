// app.js · menú, catálogo, formulario y arranque del 3D
(function () {
  var r = document.documentElement, $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, local = /^(localhost|127\.0\.0\.1|)$/.test(location.hostname);
  if (!quieto && 'IntersectionObserver' in window) r.classList.add('mueve');

  // ---- arranque del 3D: con doble clic (file://) los medios van dentro de un fichero aparte ----
  function script(s, f) { var e = document.createElement('script'); e.src = s; e.onload = f; e.onerror = f; document.body.appendChild(e); }
  function escena() { script('js/escena.js'); }
  if (location.protocol === 'file:') script('js/medios_local.js', escena); else escena();

  // ---- sin 3D: foto de la escultura en cada problema y vídeo en cada solución ----
  addEventListener('sin3d', function () {
    var foto = function (b, n) { var d = document.createElement('div'); d.className = 'plano'; d.innerHTML = '<img src="img/est_' + n + '.webp" alt="" loading="' + (n === 'hermes' ? 'eager' : 'lazy') + '">'; b.appendChild(d); };
    foto($('.fin'), 'manos');
    $$('.mito').forEach(function (m) {
      foto($('.bl-a', m), m.id); var b = $('.bl-b', m), n = b.dataset.v, d = document.createElement('div'); d.className = 'plano';
      d.innerHTML = '<div class="ven"><video muted loop playsinline preload="none" poster="media/' + n + '.webp" data-src="media/' + n + '.mp4"></video></div>'; b.appendChild(d);
    });
    vigilar();
  });

  addEventListener('con3d', function () { setTimeout(function () { var v = $('#respaldo video'); if (v) { v.pause(); v.removeAttribute('src'); v.load(); v.remove(); } }, 900); });

  // sin 3D el vídeo de portada se queda: al acabar vuelve al tramo quieto, sin repetir la bajada
  var vp = $('#respaldo video'); if (vp) vp.addEventListener('ended', function () { vp.currentTime = 2.6; vp.play().catch(function () {}); });
  // tocar la escultura enciende la pantalla que tiene detrás
  $$('.mito').forEach(function (m, i) { $('.bl-a', m).addEventListener('click', function (e) { if (!e.target.closest('a,button') && window.__v5) window.__v5.toca(i); }); });

  // ---- vídeos de la página: solo se cargan y se mueven cuando se ven ----
  var oj = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { var v = e.target; if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!quieto) v.play().catch(function () {}); } else if (!v.paused) v.pause(); });
  }, { rootMargin: '120px' }) : null;
  function vigilar() { $$('video[data-src]').forEach(function (v) { if (oj) oj.observe(v); else v.src = v.dataset.src; }); }
  vigilar();

  // ---- texto que entra y estado del menú ----
  var bl = $$('.bl');
  if (r.classList.contains('mueve')) { var ob = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('ve'); }); }, { threshold: innerWidth / innerHeight < 0.8 ? 0.08 : 0.3 }); bl.forEach(function (b) { ob.observe(b); }); }
  var mitos = $$('.mito'), rail = $$('.rail a'), fin = $('#contacto'), pend = false;
  var asiT = $('.asi-t');
  var arriba = function (o) { return o.offsetTop <= scrollY + 70 && o.offsetTop + o.offsetHeight > scrollY + 20; };
  var opA = $$('main .opaca:not(.vela)'), veA = $$('main .vela'), tx = $$('.portada .tx, .donde .tx, .mito .tx'), lineas = $$('.portada .tx>*, .donde h2, .donde li, .mito .tx>*, .asi h2, .asi li, .fin .tx>*');
  function estado() {
    pend = false;
    // en cualquier pantalla, cada línea se apaga antes de tocar la cabecera: nunca hay texto encima de texto
    var h = innerHeight, mv = innerWidth / h < 0.8, c3 = mv && r.classList.contains('con3d'), tope = mv ? 74 : 88, sale = mv ? 46 : 52, pie = Math.max(82, Math.min(100, h * 0.1185)), pant = Math.max(window.__pan || h * 0.115 + innerWidth * 0.63, window.__panV || 0);
    // en el móvil con 3D aguanta hasta el borde de la escultura o de la pantalla encendida: la última frase sigue ahí cuando ya ha entrado la siguiente
    var alta = h, vale3 = lineas.map(function (l) {
      if (mv && asiT.contains(l)) return 1; // en el móvil «Así trabajamos» pasa por debajo de la cabecera, sin apagarse
      var b = l.getBoundingClientRect(); if (b.bottom < -200 || b.top > h) return 1;
      if (l._t === undefined) { l._t = l.closest('.portada .tx, .donde .tx, .mito .tx'); l._b = !!l.closest('.bl-b'); }
      var m = c3 && l._t ? Math.max(tope, Math.min(l._b ? pant : Math.max(h * 0.4, pant), h - pie - l._t.offsetHeight + l.offsetTop - 44)) : 0;
      var o = Math.max(0, Math.min(1, Math.max((b.top - (m || tope)) / (m ? 40 : sale), 1 - scrollY / 60))); if (m && o > 0.15 && b.top < alta) alta = b.top; return o;
    }); window.__altoT = c3 ? alta : 0; // lo más alto que se lee ahora: hasta ahí oscurece el 3D el fondo
    lineas.forEach(function (l, i) { var o = vale3[i];
      if (o < 1) { l._ap = 1; if (c3) l.style.transition = 'none'; l.style.opacity = o.toFixed(3); l.style.visibility = o === 0 ? 'hidden' : ''; } else if (l._ap) { l._ap = 0; l.style.opacity = ''; l.style.visibility = ''; l.style.transition = ''; }
    });
    if (c3) tx.forEach(function (t) { t.style.opacity = ''; });
    // la pantalla encendida acaba en h*.115 + ancho*.6: su texto se apaga antes de tocarla, nunca le pasa por encima
    if (mv && !c3) { var pan = h * 0.115 + innerWidth * 0.6 + 8; tx.forEach(function (t) { var b = t.getBoundingClientRect(); if (t._b === undefined) t._b = !!t.closest('.bl-b'); if (b.bottom > -50 && b.top < h * 1.2) t.style.opacity = Math.max(0, Math.min(1, t._b ? (b.top - pan) / 56 : (b.bottom / h - 0.52) / 0.2)); }); } var y = scrollY + innerHeight * 0.5, d = -1;
    mitos.forEach(function (m, i) { if (y >= m.offsetTop && y < m.offsetTop + m.offsetHeight) d = i; });
    r.classList.toggle('pasada', scrollY > innerHeight * 0.7); r.classList.toggle('en-mitos', d >= 0); r.classList.toggle('en-form', y > fin.offsetTop); r.classList.toggle('en-opaca', opA.some(arriba)); var bA = asiT.getBoundingClientRect(); r.classList.toggle('en-vela', veA.some(arriba) || (mv && bA.top <= 72 && bA.bottom > 20));
    rail.forEach(function (a, i) { if (i === d) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }
  addEventListener('scroll', function () { if (!pend) { pend = true; requestAnimationFrame(estado); } }, { passive: true }); addEventListener('resize', estado); window.__texto = estado; estado();

  // ---- catálogo ----
  var tabs = $$('.tab'); var hoy = 0; function pon(i, foco) {
    if (i === hoy) return; var viejo = $('#pan' + hoy); hoy = i;
    tabs.forEach(function (t, k) { var on = k === i; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; }); if (foco) tabs[i].focus({ preventScroll: true });
    var cambia = function () { tabs.forEach(function (t, k) { $('#pan' + k).hidden = k !== hoy; }); };
    if (window.__barre) window.__barre(viejo, $('#pan' + i), cambia); else cambia();
  }
  tabs.forEach(function (t, i) { t.addEventListener('click', function () { pon(i); }); t.addEventListener('keydown', function (e) { var n = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (n) { e.preventDefault(); pon((i + n + tabs.length) % tabs.length, true); } }); });

  // ---- formulario: cinco preguntas, de una en una ----
  var f = $('#form'), ps = $$('fieldset', f), er = $('#error'), n = 0, sig = $('#sigue'), atr = $('#atras');
  $$('[data-fuga]').forEach(function (a) { a.addEventListener('click', function () { var o = f.fuga[+a.dataset.fuga]; if (o) o.checked = true; }); });
  function ver(k, foco) { n = k; ps.forEach(function (p, i) { p.hidden = i !== k; }); atr.hidden = k === 0; $('#cuenta').textContent = (k + 1) + ' de 5'; sig.textContent = k === 4 ? 'Dime dónde se me escapan' : 'Siguiente'; er.textContent = ''; if (foco) { var c = $('input', ps[k]); if (c) c.focus({ preventScroll: true }); } }
  var marca = function (c, m) { if (c && c.setAttribute) { c.setAttribute('aria-invalid', 'true'); c.focus(); } er.textContent = m; return false; };
  var elegido = function (x) { return $$('input[name=' + x + ']:checked', f).map(function (i) { return i.value; }); };
  function vale(k) {
    $$('[aria-invalid]', f).forEach(function (c) { c.removeAttribute('aria-invalid'); });
    if (k === 0 && f.que.value.trim().length < 3) return marca(f.que, 'Cuéntanos qué vendes, aunque sean dos palabras.');
    if (k === 1 && !elegido('llegan').length) return marca(null, 'Marca al menos una. Si dudas, la que más.');
    if (k === 2 && !elegido('fuga').length) return marca(null, 'Marca la que más te suene.');
    if (k === 3 && !elegido('tengo').length) return marca(null, 'Marca lo que tengas. También vale nada.');
    if (k === 4) {
      if (f.nombre.value.trim().length < 2) return marca(f.nombre, 'Falta tu nombre.');
      if (!/^(\+?34)?[6789]\d{8}$/.test(f.telefono.value.replace(/[\s.-]/g, ''))) return marca(f.telefono, 'Ese móvil no tiene nueve cifras.');
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value.trim())) return marca(f.email, 'Revisa el correo, algo no cuadra.');
      if (!f.acepto.checked) return marca(f.acepto, 'Marca la casilla para que podamos escribirte.');
    }
    return true;
  }
  atr.addEventListener('click', function () { ver(n - 1, true); });
  f.addEventListener('input', function (e) { er.textContent = ''; e.target.removeAttribute('aria-invalid'); }); // al corregir, el aviso se va
  // Al publicar: la misma dirección que usa clipeya.com/captacion. En local no sale nada del ordenador.
  var ENVIO = 'https://clientes.clipeya.com/api/lead';
  function enviar(d) { if (local || !ENVIO) return new Promise(function (ok) { setTimeout(ok, 350); }); return fetch(ENVIO, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) }).then(function (x) { if (!x.ok) throw new Error(x.status); }); }
  f.addEventListener('submit', function (e) {
    e.preventDefault(); if (!vale(n)) return; if (n < 4) return ver(n + 1, true);
    sig.disabled = true; er.textContent = '';
    var m = 'Vende: ' + f.que.value.trim() + ' | Le llegan por: ' + elegido('llegan').join(', ') + ' | Se le escapan: ' + elegido('fuga')[0] + ' | Ya tiene: ' + elegido('tengo').join(', ');
    enviar({ evento: 'la_quiero', nombre: f.nombre.value.trim(), whatsapp: f.telefono.value.replace(/\s/g, ''), correo: f.email.value.trim(), producto: 'Web de Clipeya', demo: location.origin + location.pathname, mensaje: m.slice(0, 990), consentimiento: true }).then(function () {
      ps.forEach(function (p) { p.hidden = true; }); $('.pie-f', f).hidden = true; $('#cuenta').textContent = 'Listo'; var h = $('#hecho'); h.hidden = false; $('#local').hidden = !(local || !ENVIO); h.focus({ preventScroll: true });
    }).catch(function () { sig.disabled = false; er.innerHTML = 'No ha salido. <a href="https://wa.me/34600235411" target="_blank" rel="noopener">Escríbenos por WhatsApp</a> y te contestamos.'; });
  });
  ver(0);
})();
