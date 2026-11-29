/* El misterio de Alina · Capítulo III: el retrato (maquillaje y pintura de terror sobre un lienzo) */
(function () {
  'use strict';
  const A = window.Alina;
  const base = document.getElementById('lienzo-base'), capa = document.getElementById('lienzo-pintura');
  if (!base || !capa) return;
  const W = 720, H = 900;
  base.width = capa.width = W; base.height = capa.height = H;
  const bx = base.getContext('2d'), px = capa.getContext('2d');

  // ---------- colores ----------
  const rgb = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const rgba = (h, a) => { const [r, g, b] = rgb(h); return `rgba(${r},${g},${b},${a})`; };
  const mezclar = (h1, h2, t) => { const a = rgb(h1), b = rgb(h2); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join(''); };

  // ---------- el rostro base ----------
  const OJOS = [[295, 397], [425, 397]];
  function trazarLabios(c) {
    c.beginPath(); c.moveTo(312, 532);
    c.quadraticCurveTo(335, 515, 352, 522); c.quadraticCurveTo(360, 518, 368, 522); c.quadraticCurveTo(385, 515, 408, 532);
    c.quadraticCurveTo(390, 562, 360, 564); c.quadraticCurveTo(330, 562, 312, 532); c.closePath();
  }
  function dibujarRostro(c) {
    let g = c.createRadialGradient(360, 380, 60, 360, 450, 640);
    g.addColorStop(0, '#2b1c26'); g.addColorStop(1, '#09060a');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    // ventana gótica al fondo
    c.strokeStyle = 'rgba(201,162,74,.16)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(110, 900); c.lineTo(110, 330); c.quadraticCurveTo(110, 120, 360, 36); c.quadraticCurveTo(610, 120, 610, 330); c.lineTo(610, 900); c.stroke();
    c.beginPath(); c.moveTo(140, 900); c.lineTo(140, 336); c.quadraticCurveTo(140, 150, 360, 72); c.quadraticCurveTo(580, 150, 580, 336); c.lineTo(580, 900); c.stroke();
    // pelo de atrás
    c.fillStyle = '#0d080b';
    c.beginPath(); c.moveTo(360, 150); c.bezierCurveTo(180, 150, 140, 320, 150, 480); c.bezierCurveTo(158, 620, 120, 760, 90, 900); c.lineTo(630, 900); c.bezierCurveTo(600, 760, 562, 620, 570, 480); c.bezierCurveTo(580, 320, 540, 150, 360, 150); c.fill();
    // cuello y hombros
    g = c.createLinearGradient(0, 560, 0, 900); g.addColorStop(0, '#d9c4ad'); g.addColorStop(1, '#bba48d');
    c.fillStyle = g;
    c.beginPath(); c.moveTo(310, 560); c.lineTo(305, 700); c.bezierCurveTo(260, 740, 160, 760, 110, 900); c.lineTo(610, 900); c.bezierCurveTo(560, 760, 460, 740, 415, 700); c.lineTo(410, 560); c.closePath(); c.fill();
    // vestido negro con encaje
    c.fillStyle = '#0b070a';
    c.beginPath(); c.moveTo(110, 900); c.bezierCurveTo(160, 800, 250, 790, 300, 802); c.quadraticCurveTo(360, 832, 420, 802); c.bezierCurveTo(470, 790, 560, 800, 610, 900); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(201,162,74,.28)'; c.lineWidth = 1.5;
    for (let i = 0; i < 14; i++) { const x = 175 + i * 27; c.beginPath(); c.arc(x, 812 + Math.abs(i - 6.5) * 4, 10, 0, Math.PI); c.stroke(); }
    // gargantilla con colgante de calavera
    c.strokeStyle = '#0a0608'; c.lineWidth = 13; c.lineCap = 'round';
    c.beginPath(); c.moveTo(306, 684); c.quadraticCurveTo(360, 708, 414, 684); c.stroke();
    c.fillStyle = '#c9a24a';
    c.beginPath(); c.arc(360, 718, 9, Math.PI, 0); c.lineTo(366, 730); c.lineTo(354, 730); c.closePath(); c.fill();
    c.fillStyle = '#0a0608'; c.beginPath(); c.arc(356.5, 719, 2.2, 0, 7); c.arc(363.5, 719, 2.2, 0, 7); c.fill();
    // cara
    g = c.createRadialGradient(340, 380, 40, 360, 420, 300); g.addColorStop(0, '#f3e6d6'); g.addColorStop(1, '#d6bfa8');
    c.fillStyle = g;
    c.beginPath(); c.moveTo(360, 205); c.bezierCurveTo(455, 205, 520, 280, 520, 390); c.bezierCurveTo(520, 500, 455, 600, 360, 625); c.bezierCurveTo(265, 600, 200, 500, 200, 390); c.bezierCurveTo(200, 280, 265, 205, 360, 205); c.fill();
    // pómulos
    [[262, 476], [458, 476]].forEach(([x, y]) => { const r = c.createRadialGradient(x, y, 0, x, y, 70); r.addColorStop(0, 'rgba(170,110,100,.16)'); r.addColorStop(1, 'rgba(170,110,100,0)'); c.fillStyle = r; c.fillRect(x - 70, y - 70, 140, 140); });
    // cejas
    c.strokeStyle = '#2a1c1c'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.moveTo(250, 352); c.quadraticCurveTo(290, 330, 335, 345); c.stroke();
    c.beginPath(); c.moveTo(385, 345); c.quadraticCurveTo(430, 330, 470, 352); c.stroke();
    // ojos
    OJOS.forEach(([x, y]) => {
      const almendra = () => { c.beginPath(); c.moveTo(x - 42, y); c.quadraticCurveTo(x, y - 26, x + 42, y); c.quadraticCurveTo(x, y + 22, x - 42, y); c.closePath(); };
      almendra(); c.fillStyle = '#f8f2ea'; c.fill();
      c.save(); almendra(); c.clip();
      c.fillStyle = '#4a3426'; c.beginPath(); c.arc(x, y, 13, 0, 7); c.fill();
      c.fillStyle = '#0c0806'; c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(x + 4, y - 4, 3, 0, 7); c.fill();
      c.restore();
      c.strokeStyle = '#140c0c'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(x - 42, y); c.quadraticCurveTo(x, y - 26, x + 42, y); c.stroke();
      c.lineWidth = 1.5; c.beginPath(); c.moveTo(x - 38, y + 2); c.quadraticCurveTo(x, y + 20, x + 38, y + 2); c.stroke();
    });
    // nariz
    c.strokeStyle = 'rgba(120,80,70,.55)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(352, 405); c.quadraticCurveTo(345, 450, 340, 470); c.quadraticCurveTo(352, 482, 362, 478); c.stroke();
    c.beginPath(); c.arc(346, 474, 4, 0.2, 2.6); c.stroke(); c.beginPath(); c.arc(375, 474, 4, 0.5, 2.9); c.stroke();
    // labios
    c.fillStyle = '#c58f8c'; trazarLabios(c); c.fill();
    c.strokeStyle = 'rgba(110,50,50,.6)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(314, 533); c.quadraticCurveTo(360, 541, 406, 533); c.stroke();
    // pelo de adelante (raya al medio)
    c.fillStyle = '#0d080b';
    c.beginPath(); c.moveTo(360, 190); c.bezierCurveTo(290, 190, 225, 230, 205, 320); c.bezierCurveTo(190, 400, 200, 520, 175, 640); c.bezierCurveTo(165, 690, 150, 720, 140, 760); c.bezierCurveTo(190, 700, 215, 640, 222, 560); c.bezierCurveTo(230, 470, 228, 380, 250, 310); c.bezierCurveTo(270, 260, 310, 222, 360, 208); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(360, 190); c.bezierCurveTo(430, 190, 495, 230, 515, 320); c.bezierCurveTo(530, 400, 520, 520, 545, 640); c.bezierCurveTo(555, 690, 570, 720, 580, 760); c.bezierCurveTo(530, 700, 505, 640, 498, 560); c.bezierCurveTo(490, 470, 492, 380, 470, 310); c.bezierCurveTo(450, 260, 410, 222, 360, 208); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.05)'; c.lineWidth = 2;
    for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(330 - i * 12, 200 + i * 8); c.bezierCurveTo(250 - i * 6, 280, 225 - i * 4, 420, 205 - i * 6, 600); c.stroke(); }
  }
  dibujarRostro(bx);

  // ---------- estado y herramientas ----------
  const HERR = [
    { id: 'pincel', n: 'Pincel', i: '<path d="M3 21c3 0 5-1.5 5-4a2.5 2.5 0 0 0-5 0c0 1.5-.5 3-1 4z"/><path d="M8 16.5L20 4.5a2 2 0 0 0-3-3L5 13.5"/>' },
    { id: 'sombra', n: 'Sombra', i: '<circle cx="12" cy="12" r="8" stroke-dasharray="2 2.5"/><circle cx="12" cy="12" r="4"/>' },
    { id: 'sangre', n: 'Sangre', i: '<path d="M12 3c3 5 6 8 6 12a6 6 0 0 1-12 0c0-4 3-7 6-12z"/>' },
    { id: 'neon', n: 'Neón', i: '<path d="M4 18c4-10 12 2 16-10"/><path d="M4 18c4-10 12 2 16-10" stroke-width="5" opacity=".3"/>' },
    { id: 'puntadas', n: 'Puntadas', i: '<path d="M3 12h18"/><path d="M6 8l2 8M11 8l2 8M16 8l2 8"/>' },
    { id: 'grietas', n: 'Grietas', i: '<path d="M12 2l-2 6 4 3-3 5 2 6"/><path d="M14 11l5-2M11 16l-5 1"/>' },
    { id: 'pluma', n: 'Pluma', i: '<path d="M20 3C10 5 5 12 4 21c3-6 7-10 13-12"/><path d="M4 21l9-9"/>' },
    { id: 'borrar', n: 'Borrar', i: '<path d="M16 3l5 5-11 11H5l-2-2z"/><path d="M12 7l5 5"/>' }
  ];
  const COLORES = [
    { n: 'Sangre seca', c: '#6e0715' }, { n: 'Sangre fresca', c: '#c3102d' }, { n: 'Cuervo', c: '#0b0709' },
    { n: 'Ceniza', c: '#7d7680' }, { n: 'Hueso', c: '#ede1cc' }, { n: 'Moretón', c: '#4b2a5e' },
    { n: 'Ultravioleta', c: '#a63dff' }, { n: 'Hielo neón', c: '#2de2e6' }, { n: 'Veneno', c: '#5dff9b' }, { n: 'Oro viejo', c: '#c9a24a' }
  ];
  let herr = 'pincel', color = COLORES[0].c, tam = 14;
  const contH = document.getElementById('herramientas'), contC = document.getElementById('colores');
  const nombreColor = document.getElementById('color-nombre');
  const bHerr = HERR.map((h) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'herramienta';
    b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${h.i}</svg>${h.n}`;
    b.setAttribute('aria-pressed', String(h.id === herr));
    b.addEventListener('click', () => { herr = h.id; bHerr.forEach((x, i) => x.setAttribute('aria-pressed', String(HERR[i].id === herr))); });
    contH.appendChild(b);
    return b;
  });
  const bCol = COLORES.map((c) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'color';
    b.style.setProperty('--c', c.c);
    b.title = c.n; b.setAttribute('aria-label', 'Color ' + c.n);
    b.setAttribute('aria-pressed', String(c.c === color));
    b.addEventListener('click', () => { color = c.c; nombreColor.textContent = c.n; bCol.forEach((x, i) => x.setAttribute('aria-pressed', String(COLORES[i].c === color))); });
    contC.appendChild(b);
    return b;
  });
  nombreColor.textContent = COLORES[0].n;
  const rango = document.getElementById('tam'), salida = document.getElementById('tam-valor');
  rango.addEventListener('input', () => { tam = +rango.value; salida.textContent = rango.value; });

  // ---------- pinceles ----------
  function seg(a, b) { px.beginPath(); px.moveTo(a.x, a.y); px.lineTo(b.x, b.y); px.stroke(); }
  function linea(a, b, w, c) { px.strokeStyle = c; px.lineWidth = w; px.lineCap = 'round'; px.lineJoin = 'round'; seg(a, b); }
  function punto(p, r, c) { px.fillStyle = c; px.beginPath(); px.arc(p.x, p.y, r, 0, 7); px.fill(); }
  function sombra(p) {
    const r = tam * 1.6, g = px.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
    g.addColorStop(0, rgba(color, 0.11)); g.addColorStop(1, rgba(color, 0));
    px.fillStyle = g; px.beginPath(); px.arc(p.x, p.y, r, 0, 7); px.fill();
  }
  function neon(a, b) {
    px.save(); px.lineCap = 'round';
    px.shadowColor = color; px.shadowBlur = tam * 1.2; px.strokeStyle = color; px.lineWidth = tam * 0.55; seg(a, b);
    px.shadowBlur = tam * 0.5; px.strokeStyle = mezclar(color, '#ffffff', 0.65); px.lineWidth = Math.max(1.5, tam * 0.18); seg(a, b);
    px.restore();
  }
  const gotas = [];
  let animandoGotas = false;
  function nuevaGota(x, y) {
    gotas.push({ x, y, w: Math.max(2, tam * A.azar(0.25, 0.45)), v: A.azar(0.6, 1.6), largo: A.azar(40, 160) * (0.5 + tam / 40), rec: 0, c: color });
    if (!animandoGotas) { animandoGotas = true; requestAnimationFrame(animarGotas); }
  }
  function animarGotas() {
    for (let i = gotas.length - 1; i >= 0; i--) {
      const g = gotas[i];
      const paso = g.v * (1 - g.rec / g.largo) + 0.15;
      punto(g, g.w / 2, g.c);
      g.y += paso; g.x += A.azar(-0.15, 0.15); g.rec += paso; g.w *= 0.997;
      if (g.rec >= g.largo) { punto({ x: g.x, y: g.y + 1 }, g.w * 0.85, g.c); gotas.splice(i, 1); }
    }
    if (gotas.length) requestAnimationFrame(animarGotas); else animandoGotas = false;
  }
  function salpicar(p, fuerza) {
    px.fillStyle = color;
    const n = Math.round(6 + tam * 0.6 * fuerza), alcance = tam * 4 * fuerza + 1;
    for (let i = 0; i < n; i++) {
      const ang = Math.random() * Math.PI * 2, dist = Math.pow(Math.random(), 1.8) * alcance;
      const r = Math.max(0.8, (1 - dist / alcance) * tam * 0.35 * Math.random() + 0.6);
      px.beginPath(); px.arc(p.x + Math.cos(ang) * dist, p.y + Math.sin(ang) * dist, r, 0, 7); px.fill();
    }
    px.beginPath(); px.arc(p.x, p.y, tam * 0.6 * fuerza, 0, 7); px.fill();
    if (fuerza > 1) nuevaGota(p.x, p.y);
  }
  let acum = 0;
  function cicatriz(a, b) {
    const d = Math.hypot(b.x - a.x, b.y - a.y); if (!d) return;
    px.save(); px.lineCap = 'round';
    px.strokeStyle = mezclar(color, '#000000', 0.2); px.lineWidth = Math.max(2, tam * 0.25); seg(a, b);
    const esp = Math.max(14, tam * 1.3), l = Math.max(8, tam * 0.9), ang = Math.atan2(b.y - a.y, b.x - a.x) + Math.PI / 2 + 0.25;
    let s = esp - acum;
    px.strokeStyle = '#14090c'; px.lineWidth = Math.max(1.6, tam * 0.14);
    while (s <= d) {
      const t = s / d, x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t;
      px.beginPath(); px.moveTo(x - Math.cos(ang) * l, y - Math.sin(ang) * l); px.lineTo(x + Math.cos(ang) * l, y + Math.sin(ang) * l); px.stroke();
      s += esp;
    }
    acum = d - (s - esp);
    px.restore();
  }
  function grieta(x, y, ang, largo, prof) {
    if (prof <= 0 || largo < 6) return;
    const pasos = Math.ceil(largo / 8), ramas = [];
    const pts = [[x, y]];
    let cx = x, cy = y;
    for (let i = 0; i < pasos; i++) {
      ang += A.azar(-0.45, 0.45); cx += Math.cos(ang) * 8; cy += Math.sin(ang) * 8; pts.push([cx, cy]);
      if (Math.random() < 0.22) ramas.push([cx, cy, ang + A.azar(-1.2, 1.2), largo * 0.5, prof - 1]);
    }
    px.save(); px.lineCap = 'round'; px.lineJoin = 'round';
    const trazar = (dx, dy) => { px.beginPath(); px.moveTo(pts[0][0] + dx, pts[0][1] + dy); pts.forEach(([a, b]) => px.lineTo(a + dx, b + dy)); px.stroke(); };
    px.strokeStyle = 'rgba(255,240,220,.22)'; px.lineWidth = Math.max(1, prof * 0.9 * (tam / 14)); trazar(1.2, 1.2);
    px.strokeStyle = color; trazar(0, 0);
    px.restore();
    ramas.forEach((r) => grieta(...r));
  }
  function pluma(x, y, ang, largo, ancho) {
    // Pluma de cuervo: vano en hoja con brillo violeta y raquis claro.
    px.save(); px.translate(x, y); px.rotate(ang);
    const g = px.createLinearGradient(0, -ancho, 0, ancho);
    g.addColorStop(0, mezclar(color, '#4b2a5e', 0.35)); g.addColorStop(0.5, color); g.addColorStop(1, mezclar(color, '#1a1430', 0.3));
    px.fillStyle = g;
    px.beginPath(); px.moveTo(0, 0);
    px.quadraticCurveTo(largo * 0.35, -ancho, largo, -ancho * 0.15);
    px.quadraticCurveTo(largo * 0.45, ancho * 0.9, 0, 0); px.fill();
    px.strokeStyle = 'rgba(166,61,255,.35)'; px.lineWidth = 1;
    for (let i = 1; i < 7; i++) { const t = i / 7; px.beginPath(); px.moveTo(largo * t, 0); px.lineTo(largo * (t + 0.08), -ancho * 0.7 * (1 - t * 0.6)); px.stroke(); }
    px.strokeStyle = 'rgba(220,210,190,.55)'; px.lineWidth = Math.max(1, ancho * 0.1);
    px.beginPath(); px.moveTo(0, 0); px.quadraticCurveTo(largo * 0.5, -ancho * 0.12, largo, -ancho * 0.15); px.stroke();
    px.restore();
  }

  // ---------- puntero ----------
  const historial = [];
  function guardarEstado() { try { historial.push(px.getImageData(0, 0, W, H)); if (historial.length > 14) historial.shift(); } catch (e) { /* sin memoria: no se guarda */ } }
  let pintando = false, ult = null, previo = null, anchoSuave = 0, dist = 0;
  const pos = (e) => { const r = capa.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height, t: performance.now() }; };
  capa.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    try { capa.setPointerCapture(e.pointerId); } catch (err) { /* puntero sintético */ }
    guardarEstado();
    pintando = true; ult = previo = pos(e); acum = 0; dist = 0; anchoSuave = tam;
    if (herr === 'pincel') punto(ult, tam / 2, color);
    else if (herr === 'borrar') { px.save(); px.globalCompositeOperation = 'destination-out'; punto(ult, tam * 0.7, '#000'); px.restore(); }
    else if (herr === 'sombra') sombra(ult);
    else if (herr === 'sangre') salpicar(ult, 1.6);
    else if (herr === 'grietas') grieta(ult.x, ult.y, A.azar(0, Math.PI * 2), tam * 3 + 30, 4);
    else if (herr === 'pluma') pluma(ult.x, ult.y, A.azar(-2.6, -0.5), tam * 5 + 40, tam * 0.9 + 8);
  });
  capa.addEventListener('pointermove', (e) => {
    if (!pintando) return;
    const p = pos(e), d = Math.hypot(p.x - ult.x, p.y - ult.y);
    if (d < 0.6) return;
    switch (herr) {
      case 'pincel': {
        const v = d / Math.max(1, p.t - ult.t);
        anchoSuave = anchoSuave * 0.7 + tam * Math.max(0.45, 1.15 - v * 0.35) * 0.3;
        const m1 = { x: (previo.x + ult.x) / 2, y: (previo.y + ult.y) / 2 }, m2 = { x: (ult.x + p.x) / 2, y: (ult.y + p.y) / 2 };
        px.strokeStyle = color; px.lineWidth = anchoSuave; px.lineCap = 'round'; px.lineJoin = 'round';
        px.beginPath(); px.moveTo(m1.x, m1.y); px.quadraticCurveTo(ult.x, ult.y, m2.x, m2.y); px.stroke();
        break;
      }
      case 'sombra': { const n = Math.max(1, Math.ceil(d / (tam * 0.3))); for (let i = 1; i <= n; i++) sombra({ x: ult.x + (p.x - ult.x) * i / n, y: ult.y + (p.y - ult.y) * i / n }); break; }
      case 'neon': neon(ult, p); break;
      case 'borrar': px.save(); px.globalCompositeOperation = 'destination-out'; linea(ult, p, tam * 1.4, '#000'); px.restore(); break;
      case 'sangre': linea(ult, p, tam * 0.7, color); dist += d; if (Math.random() < 0.25) salpicar(p, 0.6); if (dist > 60) { dist = 0; nuevaGota(p.x, p.y); } break;
      case 'puntadas': cicatriz(ult, p); break;
      case 'grietas': dist += d; if (dist > 45) { dist = 0; grieta(p.x, p.y, Math.atan2(p.y - ult.y, p.x - ult.x) + A.azar(-1, 1), tam * 2 + 20, 3); } break;
      case 'pluma': dist += d; if (dist > tam * 1.6 + 14) { dist = 0; pluma(p.x, p.y, Math.atan2(p.y - ult.y, p.x - ult.x) - Math.PI / 2 + A.azar(-0.4, 0.4), tam * 4 + 30, tam * 0.8 + 6); } break;
    }
    previo = ult; ult = p;
  });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((t) => capa.addEventListener(t, () => { pintando = false; }));

  // ---------- looks de inspiración ----------
  function con(h, c, t, fn) { const s = [herr, color, tam]; herr = h; color = c; tam = t; fn(); [herr, color, tam] = s; }
  function anillo(cx, cy, rx, ry, n, fn) { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; fn(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry); } }
  function neonAnillo(cx, cy, rx, ry, n) { let prev = null; anillo(cx, cy, rx, ry, n, (x, y) => { const p = { x, y }; if (prev) neon(prev, p); prev = p; }); neon(prev, { x: cx + rx, y: cy }); }
  function ruta(pts, fn) { for (let i = 1; i < pts.length; i++) fn({ x: pts[i - 1][0], y: pts[i - 1][1] }, { x: pts[i][0], y: pts[i][1] }); }
  const LOOKS = [
    { n: 'Reina vampira', f() {
      con('sombra', '#1a0a10', 20, () => OJOS.forEach(([x, y]) => { for (let k = 0; k < 3; k++) anillo(x + (x < 360 ? -4 : 4), y - 3, 40, 20, 30, (a, b) => sombra({ x: a, y: b })); }));
      con('sombra', '#9e1029', 16, () => OJOS.forEach(([x, y]) => { for (let k = 0; k < 2; k++) anillo(x + (x < 360 ? -6 : 6), y - 14, 34, 8, 20, (a, b) => sombra({ x: a, y: b })); }));
      px.save(); px.strokeStyle = '#0b0709'; px.lineCap = 'round'; px.lineWidth = 5;
      [[253, 397, 224, 376], [467, 397, 496, 376]].forEach(([x1, y1, x2, y2]) => { px.beginPath(); px.moveTo(x1, y1); px.quadraticCurveTo((x1 + x2) / 2, y1 - 2, x2, y2); px.stroke(); });
      px.fillStyle = '#4a0410'; trazarLabios(px); px.fill(); px.restore();
      con('sangre', '#8a0618', 10, () => { nuevaGota(322, 548); nuevaGota(396, 550); nuevaGota(360, 563); salpicar({ x: 470, y: 520 }, 0.5); });
    } },
    { n: 'Muñeca rota', f() {
      con('sombra', '#b0304a', 34, () => [[262, 478], [458, 478]].forEach(([x, y]) => { for (let k = 0; k < 14; k++) sombra({ x: x + A.azar(-14, 14), y: y + A.azar(-10, 10) }); }));
      con('grietas', '#140a0d', 10, () => { grieta(250, 250, 0.9, 90, 4); grieta(470, 300, 2.3, 80, 4); grieta(330, 610, -1.8, 60, 3); });
      con('puntadas', '#5a0a16', 12, () => { acum = 0; ruta([[398, 540], [425, 522], [452, 505], [480, 490]], cicatriz); });
      con('sangre', '#0b0709', 8, () => { nuevaGota(285, 414); nuevaGota(435, 414); });
      px.save(); px.strokeStyle = '#0b0709'; px.lineWidth = 2.5; px.lineCap = 'round';
      OJOS.forEach(([x, y]) => { for (let k = -3; k <= 3; k++) { const x0 = x + k * 11, y0 = y + 14 - Math.abs(k) * 1.5; px.beginPath(); px.moveTo(x0, y0); px.lineTo(x0 + k * 1.5, y0 + 14); px.stroke(); } });
      px.restore();
    } },
    { n: 'Calavera neón', f() {
      con('sombra', '#0b0709', 40, () => OJOS.forEach(([x, y]) => { for (let k = 0; k < 4; k++) anillo(x, y, 40, 32, 30, (a, b) => sombra({ x: a, y: b })); for (let k = 0; k < 10; k++) sombra({ x, y }); }));
      con('neon', '#2de2e6', 8, () => OJOS.forEach(([x, y]) => neonAnillo(x, y, 58, 46, 48)));
      px.save(); px.fillStyle = '#0b0709'; px.beginPath(); px.moveTo(360, 430); px.lineTo(340, 478); px.quadraticCurveTo(360, 488, 380, 478); px.closePath(); px.fill(); px.restore();
      con('neon', '#a63dff', 5, () => { neon({ x: 300, y: 533 }, { x: 420, y: 533 }); for (let x = 310; x <= 410; x += 14) neon({ x, y: 515 }, { x, y: 552 }); });
      con('neon', '#a63dff', 6, () => { let prev = null; for (let t = 0; t <= 1.0001; t += 0.05) { const a = Math.PI * (0.15 + 0.7 * t); const p = { x: 360 + Math.cos(a) * 150, y: 430 + Math.sin(a) * 190 }; if (prev) neon(prev, p); prev = p; } });
      con('neon', '#c9a24a', 5, () => { neon({ x: 360, y: 250 }, { x: 360, y: 300 }); neon({ x: 342, y: 266 }, { x: 378, y: 266 }); });
    } },
    { n: 'Ala de cuervo', f() {
      con('sombra', '#14101c', 20, () => OJOS.forEach(([x, y]) => { for (let k = 0; k < 3; k++) anillo(x + (x < 360 ? -4 : 4), y - 4, 40, 20, 30, (a, b) => sombra({ x: a, y: b })); }));
      con('pluma', '#3a2c58', 16, () => {
        [[-1, 256], [1, 464]].forEach(([lado, x0]) => {
          for (let k = 0; k < 5; k++) {
            const ang = lado < 0 ? Math.PI + 0.35 + k * 0.2 : -0.35 - k * 0.2;
            pluma(x0 + lado * k * 2, 392 - k * 6, ang, 46 + k * 7, 11 + k * 1.2);
          }
        });
      });
      px.save(); px.fillStyle = '#120a14'; trazarLabios(px); px.fill(); px.restore();
      con('neon', '#a63dff', 3, () => { neon({ x: 318, y: 533 }, { x: 402, y: 533 }); });
    } }
  ];
  let iLook = 0;
  const nota = document.getElementById('nota-look');
  document.getElementById('look').addEventListener('click', () => {
    guardarEstado(); px.clearRect(0, 0, W, H); gotas.length = 0;
    const l = LOOKS[iLook]; iLook = (iLook + 1) % LOOKS.length;
    l.f(); nota.textContent = `Look de inspiración: ${l.n}. Píntale encima lo que quieras.`;
  });
  document.getElementById('deshacer').addEventListener('click', () => { const s = historial.pop(); gotas.length = 0; if (s) px.putImageData(s, 0, 0); });
  document.getElementById('limpiar').addEventListener('click', () => { guardarEstado(); gotas.length = 0; px.clearRect(0, 0, W, H); });
  document.getElementById('guardar').addEventListener('click', () => {
    const c = document.createElement('canvas'); c.width = W; c.height = H + 92;
    const x = c.getContext('2d');
    x.fillStyle = '#070509'; x.fillRect(0, 0, c.width, c.height);
    x.drawImage(base, 0, 0); x.drawImage(capa, 0, 0);
    x.fillStyle = '#c9a24a'; x.fillRect(0, H, W, 2);
    x.fillStyle = '#ede1cc'; x.font = '42px "UnifrakturMaguntia", serif'; x.textAlign = 'center';
    x.fillText('El retrato · de Alina', W / 2, H + 54);
    x.font = '17px "Share Tech Mono", monospace'; x.fillStyle = '#8d806e';
    x.fillText(new Date().toLocaleDateString('es-HN', { day: 'numeric', month: 'long', year: 'numeric' }), W / 2, H + 80);
    A.descargar(c, 'alina-el-retrato.png');
  });
})();
