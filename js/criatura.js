/* El misterio de Alina · Capítulo II: la criatura del río (espinosaurio interactivo) */
(function () {
  'use strict';
  const A = window.Alina, D = A.dibujos;
  const svg = document.getElementById('espino-svg');
  if (!svg) return;
  const $ = (id) => document.getElementById(id);
  const escenario = $('escenario');
  let construido = false, activo = false, saludado = false;

  function construir() {
    if (construido) return;
    construido = true;
    // Estrellas
    const est = $('estrellas');
    for (let i = 0; i < 46; i++) {
      const c = D.crear('circle', { cx: (Math.random() * 800).toFixed(1), cy: (Math.random() * 230).toFixed(1), r: (Math.random() * 1.1 + 0.35).toFixed(2), fill: '#f3e9dc', class: 'estrella' }, est);
      c.style.animationDelay = (-Math.random() * 3).toFixed(2) + 's';
      c.style.animationDuration = (2 + Math.random() * 3).toFixed(2) + 's';
    }
    // Ruinas góticas en el horizonte (semilla fija: siempre el mismo perfil)
    let s = 7;
    const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    const ru = $('ruinas');
    let x = 0;
    while (x < 800) {
      const w = 14 + rnd() * 30, h = 18 + rnd() * 60, base = 324;
      let d = `M${x} ${base} L${x} ${base - h} `;
      const tipo = rnd();
      if (tipo < 0.45) d += `L${x + w / 2} ${base - h - w * 0.9} L${x + w} ${base - h} `;
      else if (tipo < 0.7) d += `L${x + w * 0.4} ${base - h} L${x + w / 2} ${base - h - w * 2.2} L${x + w * 0.6} ${base - h} L${x + w} ${base - h} `;
      else d += `L${x + w * 0.25} ${base - h} L${x + w * 0.25} ${base - h + 5} L${x + w * 0.5} ${base - h + 5} L${x + w * 0.5} ${base - h} L${x + w * 0.75} ${base - h} L${x + w * 0.75} ${base - h + 5} L${x + w} ${base - h + 5} `;
      d += `L${x + w} ${base} Z`;
      D.crear('path', { d, fill: '#140d18' }, ru);
      if (rnd() < 0.5) {
        const v = D.crear('rect', { x: (x + w / 2 - 1.2).toFixed(1), y: (base - h + 8).toFixed(1), width: 2.4, height: 5, fill: '#e3183f', opacity: .6, class: 'ventanita' }, ru);
        v.style.animationDelay = (-Math.random() * 2).toFixed(2) + 's';
      }
      x += w + rnd() * 24;
    }
    // Olas (periodo 80 para que el desplazamiento sea continuo)
    const ola = (y, amp, fase) => { let d = `M0 ${y}`; for (let xx = 0; xx <= 960; xx += 8) d += ` L${xx} ${(y + Math.sin((xx + fase) / 80 * Math.PI * 2) * amp).toFixed(2)}`; return d; };
    const cerrar = (d) => d + ' L960 420 L0 420 Z';
    const of = $('olas-fondo');
    D.crear('path', { d: cerrar(ola(326, 2, 20)), fill: 'rgba(12,42,48,.55)' }, of);
    D.crear('path', { d: ola(326, 2, 20), fill: 'none', stroke: 'rgba(45,226,230,.22)', 'stroke-width': 1 }, of);
    const ofr = $('olas');
    D.crear('path', { d: cerrar(ola(336, 3, 0)), fill: 'rgba(6,26,32,.72)' }, ofr);
    D.crear('path', { d: ola(336, 3, 0), fill: 'none', stroke: 'rgba(45,226,230,.5)', 'stroke-width': 1.3 }, ofr);
    D.crear('path', { d: cerrar(ola(352, 2.5, 40)), fill: 'rgba(4,12,16,.85)' }, ofr);
    D.crear('path', { d: ola(352, 2.5, 40), fill: 'none', stroke: 'rgba(166,61,255,.35)', 'stroke-width': 1 }, ofr);
    // Espinas de la vela y de la cola
    const borde = $('vela-borde'), esp = $('espinas');
    const L = borde.getTotalLength();
    for (let i = 1; i < 22; i++) {
      const p = borde.getPointAtLength(L * i / 22);
      const by = 199 + (p.x - 318) / 230 * -6;
      D.crear('line', { x1: p.x.toFixed(1), y1: (by + 1).toFixed(1), x2: p.x.toFixed(1), y2: (p.y + 2).toFixed(1) }, esp);
    }
    const tope = $('tope-aleta'), espc = $('espinas-cola');
    const Lt = tope.getTotalLength();
    for (let i = 1; i < 14; i++) {
      const p = tope.getPointAtLength(Lt * i / 14);
      const by = 200 + (282 - p.x) / 256 * 20;
      D.crear('line', { x1: p.x.toFixed(1), y1: by.toFixed(1), x2: p.x.toFixed(1), y2: (p.y + 1.5).toFixed(1) }, espc);
    }
    // Dientes
    const dientes = (g, x0, y0, x1, y1, n, dir) => {
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1), xx = x0 + (x1 - x0) * t, yy = y0 + (y1 - y0) * t;
        const h = dir * (4 + Math.random() * 2.5) * (1 - t * 0.25);
        D.crear('path', { d: `M${(xx - 2.2).toFixed(1)} ${yy.toFixed(1)} L${xx.toFixed(1)} ${(yy + h).toFixed(1)} L${(xx + 2.2).toFixed(1)} ${yy.toFixed(1)} Z` }, g);
      }
    };
    dientes($('dientes-sup'), 670, 185, 776, 176.5, 12, 1);
    dientes($('dientes-inf'), 678, 188.6, 770, 183.3, 11, -1);
  }

  // Mirada y cabeceo
  const cabeza = $('cabeza'), pupila = $('pupila-espino'), ojo = $('ojo-espino');
  const mira = { x: 700, y: 170 };
  let ultimoMov = 0, angulo = 0, ppx = 0, ppy = 0;
  window.addEventListener('pointermove', (e) => {
    if (!activo) return;
    const r = svg.getBoundingClientRect(); if (!r.width) return;
    mira.x = (e.clientX - r.left) / r.width * 800;
    mira.y = (e.clientY - r.top) / r.height * 420;
    ultimoMov = performance.now();
  }, { passive: true });
  function cuadro(now) {
    if (!activo) return;
    if (now - ultimoMov > 2600) { mira.x = 700 + Math.sin(now / 1300) * 90; mira.y = 175 + Math.sin(now / 1700) * 60; }
    const dx = mira.x - 646, dy = mira.y - 159;
    const obj = Math.max(-12, Math.min(14, Math.atan2(dy, Math.max(60, Math.abs(dx))) * 180 / Math.PI * 0.55));
    angulo += (obj - angulo) * 0.1;
    cabeza.setAttribute('transform', `rotate(${(angulo + A.pulso * 9).toFixed(2)} 600 185)`);
    const d = Math.hypot(dx, dy) || 1;
    ppx += (dx / d * 2.3 - ppx) * 0.2; ppy += (dy / d * 1.4 - ppy) * 0.2;
    pupila.setAttribute('transform', `translate(${ppx.toFixed(2)} ${ppy.toFixed(2)})`);
    requestAnimationFrame(cuadro);
  }
  function parpadear() {
    if (activo) { ojo.classList.add('cerrado'); setTimeout(() => ojo.classList.remove('cerrado'), 140); }
    setTimeout(parpadear, 2500 + Math.random() * 4000);
  }
  setTimeout(parpadear, 3000);

  // Nombre, burbuja y rugido
  const inp = $('nombre-espino');
  inp.value = A.leer('nombre-espino', '');
  const nombre = () => inp.value.trim() || 'Spino';
  const burbuja = $('burbuja'), bq = $('burbuja-quien'), bt = $('burbuja-texto');
  let tB = null;
  function decir(txt, ms) {
    bq.textContent = nombre() + ' dice';
    bt.textContent = txt;
    burbuja.classList.add('visible');
    clearTimeout(tB); tB = setTimeout(() => burbuja.classList.remove('visible'), ms || 5200);
  }
  inp.addEventListener('input', () => A.guardar('nombre-espino', inp.value));
  inp.addEventListener('change', () => { if (inp.value.trim()) decir(`¿${nombre()}? Me encanta. Desde hoy me llamo así.`); });

  const FRASES = [
    'RAAAWR. (En espinosaurio eso significa: «qué linda eres, Alina».)',
    'Llevo 95 millones de años esperando a alguien con tu estilo.',
    'Ni en todo el Cretácico hubo algo tan bonito.',
    'Mi vela brilla más cuando tú apareces.',
    'Soy de los carnívoros más grandes que existieron, y aun así me ganas en todo.',
    'Yo pesco peces. Tú pescas miradas.',
    'Rugido oficial: tu delineado es ley.',
    'Prometo cuidar tu orden. Solo rujo en los mosh pits.',
    'Futura abogada y yo, tu guardián. Nadie nos gana un caso.',
    'El cuervo dice que guarda un secreto. Yo también: te quiero mucho.'
  ];
  let bolsa = [];
  const frase = () => { if (!bolsa.length) bolsa = A.barajar(FRASES.length); return FRASES[bolsa.pop()]; };
  let rugiendo = false, rugidos = A.leer('rugidos', 0);
  const cont = $('contador-rugidos');
  const pintarCont = () => { cont.textContent = `Rugidos de cariño: ${rugidos}`; };
  pintarCont();
  function rugir() {
    if (rugiendo) return;
    rugiendo = true;
    svg.classList.add('rugiendo'); escenario.classList.add('temblor');
    A.audio.rugido(); A.latido(1);
    decir(frase());
    rugidos++; A.guardar('rugidos', rugidos); pintarCont();
    setTimeout(() => { svg.classList.remove('rugiendo'); escenario.classList.remove('temblor'); rugiendo = false; }, 1250);
  }
  $('espino').addEventListener('click', rugir);
  $('rugir').addEventListener('click', rugir);

  // Colores de la vela
  const VELAS = [
    { id: 'sangre', n: 'Sangre', a: '#3a0510', b: '#e3183f', g: 'rgba(227,24,63,.85)' },
    { id: 'veneno', n: 'Veneno', a: '#04281a', b: '#5dff9b', g: 'rgba(93,255,155,.75)' },
    { id: 'violeta', n: 'Ultravioleta', a: '#1c0533', b: '#a63dff', g: 'rgba(166,61,255,.85)' },
    { id: 'hielo', n: 'Hielo neón', a: '#03262e', b: '#2de2e6', g: 'rgba(45,226,230,.8)' },
    { id: 'oro', n: 'Oro gótico', a: '#2a1a05', b: '#e9cd85', g: 'rgba(233,205,133,.7)' }
  ];
  const chips = $('chips-vela');
  const botones = VELAS.map((v) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip';
    b.style.setProperty('--c', v.b);
    b.title = v.n; b.setAttribute('aria-label', 'Vela ' + v.n);
    b.addEventListener('click', () => { aplicarVela(v); decir(`¿Qué tal me veo en ${v.n.toLowerCase()}?`, 3000); });
    chips.appendChild(b);
    return b;
  });
  function aplicarVela(v) {
    svg.style.setProperty('--vela-a', v.a);
    svg.style.setProperty('--vela-b', v.b);
    svg.style.setProperty('--vela-brillo', v.g);
    botones.forEach((b, i) => b.setAttribute('aria-pressed', String(VELAS[i].id === v.id)));
    A.guardar('vela', v.id);
  }
  aplicarVela(VELAS.find((v) => v.id === A.leer('vela', 'sangre')) || VELAS[0]);

  A.enHoja('criatura', {
    abrir() {
      construir();
      activo = true;
      requestAnimationFrame(cuadro);
      if (!saludado) { saludado = true; setTimeout(() => decir('Hola, Alina. Soy la criatura del río. Tócame y rujo.'), 1400); }
    },
    cerrar() { activo = false; }
  });
})();
