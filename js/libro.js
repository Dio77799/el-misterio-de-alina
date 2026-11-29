/* El misterio de Alina · el libro: tapa, páginas, narración, índice, cuervo narrador, bandada, relámpagos, plumas */
(function () {
  'use strict';
  const A = window.Alina, D = A.dibujos;
  const $ = (id) => document.getElementById(id);
  A.cuervos = A.cuervos || [];
  A.hojaActual = null;

  const tapa = $('tapa'), romper = $('romper');
  const hojas = Array.from(document.querySelectorAll('.hoja'));
  const ids = hojas.map((h) => h.id);
  const sombraGiro = $('sombra-giro');
  let actual = 0, girando = null, libroAbierto = false;

  // ---------- emblema de la tapa ----------
  const emb = $('emblema');
  const ros = D.crear('g', { class: 'emblema-ros' }, emb);
  D.roseton(ros, emb);
  emb.insertAdjacentHTML('beforeend', `<g transform="translate(0 40) scale(1.1)">${D.calavera()}</g><g id="emb-cuervo" transform="translate(4 -54)">${D.cuervo()}</g>`);
  const cuervoTapa = new D.Cuervo(emb.querySelector('#emb-cuervo .cuervo'));
  A.cuervos.push({ c: cuervoTapa, activo: () => !libroAbierto });

  // ---------- cuervo narrador ----------
  const nsvg = $('narrador-svg');
  nsvg.innerHTML = D.cuervo();
  const narr = new D.Cuervo(nsvg.querySelector('.cuervo'));
  A.cuervos.push({ c: narr, activo: () => libroAbierto });
  const ndice = $('narrador-dice');
  let tN = null;
  function picotear() { [[0, -20], [120, 0], [240, -16], [360, 0]].forEach(([ms, v]) => setTimeout(() => { narr.pObj = v; }, ms)); }
  A.narrador = {
    decir(t, ms) {
      ndice.textContent = t; ndice.classList.add('visible'); picotear();
      clearTimeout(tN); tN = setTimeout(() => ndice.classList.remove('visible'), ms || 4600);
    }
  };
  const DICHOS = {
    prologo: ['Crá. Yo estuve ahí esa noche.', 'Pasa la página. Si te atreves.', 'Los cuervos recordamos rostros. El de ella, para siempre.'],
    pruebas: ['Ordena las pruebas. A ella le gusta así.', 'Nueve pruebas. Una sola sospechosa.', 'La sexta la traje yo. La de las aves.'],
    criatura: ['No le tengas miedo. Con ella es manso.', 'Catorce metros de criatura… y se derrite por ella.', 'Tócale la vela. Le encanta.'],
    retrato: ['Pinta. Yo no miro. (Sí miro.)', 'Más sangre. Siempre más sangre.', 'Prueba el look de inspiración. El cuarto es mío.'],
    ritual: ['Dieciséis golpes. Siempre en orden.', 'Sube el volumen. Es la ley.', 'Hasta yo cabeceo con eso.'],
    veredicto: ['Silencio en la sala.', 'In dubio, pro Alina.', 'Que hable el mazo.'],
    espejo: ['Límpialo. Yo ya sé lo que hay detrás.', 'Escucha el latido. Se acelera.', 'Nunca más… habrá alguien como ella.']
  };
  const iDicho = {};
  const dicho = (id) => { const l = DICHOS[id] || DICHOS.prologo; iDicho[id] = ((iDicho[id] ?? -1) + 1) % l.length; return l[iDicho[id]]; };
  nsvg.addEventListener('click', () => { narr.graznar(); A.latido(0.35); A.narrador.decir(dicho(A.hojaActual || 'prologo')); });

  // ---------- máquina de escribir ----------
  document.querySelectorAll('[data-escribir]').forEach((p) => {
    const txt = p.textContent.trim();
    p.dataset.texto = txt; p.textContent = '';
    const a = document.createElement('span'); a.className = 'tecleado';
    const b = document.createElement('span'); b.className = 'por-teclear'; b.textContent = txt;
    p.append(a, b);
  });
  let escritura = null;
  function completar(p) { p.firstChild.textContent = p.dataset.texto; p.lastChild.textContent = ''; p.classList.remove('tecleando'); p.dataset.escrito = '1'; }
  function detener() { if (escritura) { clearTimeout(escritura.timer); escritura.ps.forEach(completar); escritura = null; } }
  function teclear(h) {
    detener();
    const ps = Array.from(h.querySelectorAll('[data-escribir]')).filter((p) => !p.dataset.escrito);
    if (!ps.length) return;
    if (A.reducido) { ps.forEach(completar); return; }
    const e = escritura = { ps, k: 0, i: 0, timer: null };
    const paso = () => {
      if (escritura !== e) return;
      const p = e.ps[e.k], txt = p.dataset.texto;
      e.i = Math.min(txt.length, e.i + 2);
      p.classList.add('tecleando');
      p.firstChild.textContent = txt.slice(0, e.i); p.lastChild.textContent = txt.slice(e.i);
      if (e.i >= txt.length) {
        completar(p); e.k++; e.i = 0;
        if (e.k >= e.ps.length) { escritura = null; return; }
        e.timer = setTimeout(paso, 420); return;
      }
      e.timer = setTimeout(paso, /[.,;:?!…]/.test(txt[e.i - 1]) ? 140 : 22);
    };
    e.timer = setTimeout(paso, 650);
  }
  document.querySelectorAll('.narracion').forEach((n) => n.addEventListener('click', detener));

  // ---------- páginas ----------
  const enlacesIndice = Array.from(document.querySelectorAll('#indice [data-ir]'));
  const saludadas = new Set();
  function abrirHoja(h) {
    A.hojaActual = h.id;
    enlacesIndice.forEach((a) => a.classList.toggle('actual', +a.dataset.ir === actual));
    try { history.replaceState(null, '', location.pathname + location.search + '#' + h.id); } catch (e) { /* file:// sin historial */ }
    h.focus({ preventScroll: true });
    teclear(h);
    A._avisarHoja(h.id, 'abrir');
    if (!saludadas.has(h.id)) { saludadas.add(h.id); setTimeout(() => { if (A.hojaActual === h.id) A.narrador.decir(dicho(h.id)); }, 1700); }
  }
  function cerrarHoja(h) { detener(); A._avisarHoja(h.id, 'cerrar'); }
  hojas.forEach((h) => h.setAttribute('tabindex', '-1'));

  function irA(n, opt) {
    opt = opt || {};
    if (n < 0 || n >= hojas.length || girando) return;
    if (n === actual && !opt.forzar) return;
    const de = hojas[actual], a = hojas[n], adelante = n > actual;
    if (libroAbierto) cerrarHoja(de);
    if (opt.animar === false || A.reducido || !libroAbierto) {
      de.classList.remove('activa'); a.classList.add('activa'); a.scrollTop = 0; actual = n;
      if (libroAbierto) abrirHoja(a);
      return;
    }
    const token = {};
    girando = token;
    a.scrollTop = 0;
    A.audio.hoja(); bandada(5 + Math.floor(Math.random() * 4)); A.plumas(5);
    sombraGiro.classList.remove('activa'); void sombraGiro.offsetWidth; sombraGiro.classList.add('activa');
    const movil = adelante ? de : a;
    const terminar = () => {
      if (girando !== token) return;
      movil.removeEventListener('animationend', alTerminar);
      [de, a].forEach((h) => h.classList.remove('sale', 'entra', 'encima', 'debajo'));
      de.classList.remove('activa'); a.classList.add('activa');
      actual = n; girando = null;
      abrirHoja(a);
    };
    const alTerminar = (ev) => { if (ev.target === movil) terminar(); };
    if (adelante) { a.classList.add('activa', 'debajo'); de.classList.add('encima', 'sale'); }
    else { a.classList.add('activa', 'encima', 'entra'); de.classList.add('debajo'); }
    movil.addEventListener('animationend', alTerminar);
    setTimeout(terminar, 1500);
  }
  A.irA = irA;

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-pasar],[data-ir]');
    if (!b) return;
    e.preventDefault();
    cerrarIndice();
    if (!libroAbierto) return;
    if (b.dataset.pasar) irA(actual + Number(b.dataset.pasar));
    else irA(Number(b.dataset.ir));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { cerrarIndice(); return; }
    if (!libroAbierto || e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target;
    if (t && t.closest && t.closest('input,textarea,select,[contenteditable],.rejilla,canvas')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); irA(actual + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); irA(actual - 1); }
  });
  window.addEventListener('hashchange', () => { const i = ids.indexOf(location.hash.slice(1)); if (i >= 0 && i !== actual && libroAbierto) irA(i); });

  // ---------- índice ----------
  const mp = $('marcapaginas'), ind = $('indice');
  function cerrarIndice() { if (!ind.hidden) { ind.hidden = true; mp.setAttribute('aria-expanded', 'false'); } }
  mp.addEventListener('click', (e) => {
    e.stopPropagation();
    const abrir = ind.hidden;
    ind.hidden = !abrir; mp.setAttribute('aria-expanded', String(abrir));
    if (abrir) { A.audio.hoja(); const a = ind.querySelector('a.actual') || ind.querySelector('a'); a.focus(); }
  });
  document.addEventListener('pointerdown', (e) => { if (!ind.hidden && !ind.contains(e.target) && e.target !== mp) cerrarIndice(); });

  // ---------- abrir y cerrar el libro ----------
  function abrirLibro() {
    if (tapa.classList.contains('roto')) return;
    tapa.classList.add('roto');
    A.audio.iniciar(); A.audio.organo(); A.latido(1);
    setTimeout(() => A.relampago(true), 350);
    setTimeout(() => { tapa.classList.add('abriendo'); A.audio.hoja(); bandada(9); A.plumas(10); }, 800);
    setTimeout(() => {
      tapa.classList.add('oculta'); tapa.classList.remove('abriendo');
      document.body.classList.remove('cerrado');
      libroAbierto = true;
      abrirHoja(hojas[actual]);
    }, A.reducido ? 900 : 2750);
  }
  function cerrarLibro() {
    if (!libroAbierto) return;
    cerrarHoja(hojas[actual]);
    libroAbierto = false; A.hojaActual = null;
    document.body.classList.add('cerrado');
    tapa.classList.remove('oculta', 'roto'); tapa.classList.add('cerrando');
    A.audio.hoja(); bandada(6);
    setTimeout(() => { tapa.classList.remove('cerrando'); hojas[actual].classList.remove('activa'); actual = 0; hojas[0].classList.add('activa'); hojas[0].scrollTop = 0; romper.focus({ preventScroll: true }); }, A.reducido ? 50 : 1550);
  }
  romper.addEventListener('click', abrirLibro);
  $('cerrar-libro').addEventListener('click', cerrarLibro);

  // ---------- bandada ----------
  const bandadaEl = $('bandada');
  function bandada(n) {
    if (A.reducido) return;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'ave';
      s.style.top = A.azar(6, 58).toFixed(1) + '%';
      s.style.setProperty('--w', A.azar(22, 56).toFixed(0) + 'px');
      s.style.setProperty('--t', A.azar(1.8, 3.1).toFixed(2) + 's');
      s.style.setProperty('--d', (i * A.azar(0.05, 0.16)).toFixed(2) + 's');
      s.innerHTML = '<svg viewBox="0 0 60 30"><use href="#ave"/></svg>';
      s.firstChild.style.animationDelay = (-Math.random() * 0.2).toFixed(2) + 's';
      bandadaEl.appendChild(s);
      setTimeout(() => s.remove(), 4600);
    }
  }

  // ---------- relámpagos ----------
  const rel = $('relampago');
  A.relampago = function (conTrueno) {
    if (A.reducido) return;
    rel.classList.remove('flash'); void rel.offsetWidth; rel.classList.add('flash');
    A.latido(0.6);
    if (conTrueno !== false && A.audio.listo()) A.audio.trueno(A.azar(0.35, 0.9));
  };
  (function tormenta() {
    setTimeout(() => {
      if (libroAbierto && !document.hidden) {
        A.relampago(true);
        if (Math.random() < 0.5) setTimeout(() => A.narrador.decir(A.elegir(['¿Oíste eso?', 'La tormenta sabe algo.', 'Crá. Tranquila, solo es un trueno.'])), 1400);
      }
      tormenta();
    }, A.azar(38000, 75000));
  })();

  // ---------- capa de ambiente: brasas, plumas, chispas del cursor y pulso ----------
  const cv = $('fondo'), cx = cv.getContext('2d');
  let W = 0, H = 0;
  function medir() { const dpr = Math.min(window.devicePixelRatio || 1, 2); W = window.innerWidth; H = window.innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  medir(); window.addEventListener('resize', medir);
  const COLORES = { fuego: [255, 140, 60], sangre: [227, 40, 70], cian: [45, 226, 230] };
  const nuevaBrasa = (inicio) => ({ x: Math.random() * W, y: inicio ? Math.random() * H : H + 10, r: A.azar(0.5, 1.8), vy: A.azar(0.2, 0.75), vx: A.azar(-0.2, 0.2), f: Math.random() * 6.28, c: Math.random() < 0.18 ? 'cian' : (Math.random() < 0.5 ? 'sangre' : 'fuego') });
  const brasas = [];
  const totalBrasas = A.reducido ? 0 : (W < 700 ? 22 : 46);
  for (let i = 0; i < totalBrasas; i++) brasas.push(nuevaBrasa(true));
  const plumas = [];
  const nuevaPluma = (arriba) => ({ x: Math.random() * W, y: arriba ? -30 - Math.random() * 80 : Math.random() * H, vy: A.azar(0.25, 0.6), f: Math.random() * 6.28, rot: A.azar(-0.6, 0.6), s: A.azar(0.7, 1.4), a: A.azar(0.55, 0.9) });
  if (!A.reducido) for (let i = 0; i < (W < 700 ? 3 : 6); i++) plumas.push(nuevaPluma(false));
  A.plumas = (n) => { if (A.reducido) return; for (let i = 0; i < n; i++) plumas.push(nuevaPluma(true)); };
  const chispas = [];
  window.addEventListener('pointermove', (e) => {
    A.cuervos.forEach((o) => { if (o.activo()) o.c.mirar(e.clientX, e.clientY); });
    if (A.reducido || e.pointerType === 'touch') return;
    if (Math.random() < 0.45) chispas.push({ x: e.clientX, y: e.clientY, vx: A.azar(-0.6, 0.6), vy: A.azar(-0.9, 0.2), v: 1, c: Math.random() < 0.5 ? 'cian' : 'sangre', r: A.azar(0.7, 1.8) });
    if (chispas.length > 110) chispas.shift();
  }, { passive: true });
  function pluma(p) {
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.scale(p.s, p.s); cx.globalAlpha = p.a;
    const g = cx.createLinearGradient(-9, 0, 9, 0);
    g.addColorStop(0, '#2c2342'); g.addColorStop(0.5, '#120e1a'); g.addColorStop(1, '#2c2342');
    cx.fillStyle = g;
    cx.beginPath(); cx.moveTo(0, -22); cx.bezierCurveTo(10, -14, 10, 6, 2, 20); cx.lineTo(-1, 20); cx.bezierCurveTo(-10, 4, -9, -14, 0, -22); cx.fill();
    cx.strokeStyle = 'rgba(170,150,255,.38)'; cx.lineWidth = 0.7; cx.stroke();
    cx.strokeStyle = 'rgba(170,150,255,.16)';
    cx.beginPath();
    for (let i = -14; i < 14; i += 4) { cx.moveTo(0, i); cx.lineTo(6, i - 4); cx.moveTo(0, i); cx.lineTo(-6, i - 4); }
    cx.stroke();
    cx.strokeStyle = 'rgba(220,205,180,.55)'; cx.lineWidth = 1;
    cx.beginPath(); cx.moveTo(0, -20); cx.quadraticCurveTo(1.5, 0, 0, 26); cx.stroke();
    cx.restore();
  }
  let pulsoPintado = -1;
  function cuadro(now) {
    cx.clearRect(0, 0, W, H);
    for (let i = plumas.length - 1; i >= 0; i--) {
      const p = plumas[i];
      p.f += 0.018; p.y += p.vy; p.x += Math.sin(p.f) * 0.7; p.rot = Math.sin(p.f * 0.9) * 0.7;
      if (p.y > H + 40) { if (plumas.length > (W < 700 ? 3 : 6)) { plumas.splice(i, 1); continue; } Object.assign(p, nuevaPluma(true)); }
      pluma(p);
    }
    cx.globalCompositeOperation = 'lighter';
    const pu = A.pulso;
    for (const b of brasas) {
      b.f += 0.02; b.y -= b.vy * (1 + pu * 2); b.x += b.vx + Math.sin(b.f) * 0.3;
      if (b.y < -10) Object.assign(b, nuevaBrasa(false));
      const [r, g, bl] = COLORES[b.c];
      const al = 0.3 + 0.3 * Math.sin(b.f * 1.7) + pu * 0.3, rad = b.r * (1 + pu * 0.8);
      cx.fillStyle = `rgba(${r},${g},${bl},${(al * 0.16).toFixed(3)})`; cx.beginPath(); cx.arc(b.x, b.y, rad * 4, 0, 6.283); cx.fill();
      cx.fillStyle = `rgba(${r},${g},${bl},${Math.min(1, Math.max(0, al)).toFixed(3)})`; cx.beginPath(); cx.arc(b.x, b.y, rad, 0, 6.283); cx.fill();
    }
    for (let i = chispas.length - 1; i >= 0; i--) {
      const c = chispas[i];
      c.x += c.vx; c.y += c.vy; c.vy += 0.02; c.v -= 0.025;
      if (c.v <= 0) { chispas.splice(i, 1); continue; }
      const [r, g, bl] = COLORES[c.c];
      cx.fillStyle = `rgba(${r},${g},${bl},${(c.v * 0.22).toFixed(3)})`; cx.beginPath(); cx.arc(c.x, c.y, c.r * 3.5, 0, 6.283); cx.fill();
      cx.fillStyle = `rgba(${r},${g},${bl},${c.v.toFixed(3)})`; cx.beginPath(); cx.arc(c.x, c.y, c.r, 0, 6.283); cx.fill();
    }
    cx.globalCompositeOperation = 'source-over';
    A.cuervos.forEach((o) => { if (o.activo()) o.c.tick(now); });
    A.pulso *= 0.92; if (A.pulso < 0.004) A.pulso = 0;
    if (Math.abs(A.pulso - pulsoPintado) > 0.01 || (A.pulso === 0 && pulsoPintado !== 0)) { document.documentElement.style.setProperty('--pulso', A.pulso.toFixed(3)); pulsoPintado = A.pulso; }
    requestAnimationFrame(cuadro);
  }
  requestAnimationFrame(cuadro);

  // ---------- aparición al entrar en vista ----------
  const rev = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); rev.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll('.revelar').forEach((el) => rev.observe(el));

  // ---------- sonido ----------
  const bm = $('mudo');
  function pintarMudo() {
    const m = A.audio.mudo;
    bm.setAttribute('aria-pressed', String(m));
    bm.setAttribute('aria-label', m ? 'Activar sonido' : 'Silenciar');
    bm.querySelector('use').setAttribute('href', m ? '#ico-mudo' : '#ico-sonido');
  }
  bm.addEventListener('click', () => { A.audio.setMudo(!A.audio.mudo); pintarMudo(); });
  pintarMudo();

  // ---------- arranque ----------
  const desdeHash = ids.indexOf(location.hash.slice(1));
  actual = desdeHash >= 0 ? desdeHash : 0;
  hojas[actual].classList.add('activa');
  if (/[?&]abierto\b/.test(location.search)) {
    tapa.classList.add('roto', 'oculta');
    document.body.classList.remove('cerrado');
    libroAbierto = true;
    abrirHoja(hojas[actual]);
  }
})();
