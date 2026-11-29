/* El misterio de Alina · dibujos compartidos: calavera, cuervo y rosetón (SVG generado) */
(function () {
  'use strict';
  const A = window.Alina, NS = 'http://www.w3.org/2000/svg';
  const D = A.dibujos = {};

  D.crear = function (tag, at, padre) {
    const e = document.createElementNS(NS, tag);
    for (const k in at) e.setAttribute(k, at[k]);
    if (padre) padre.appendChild(e);
    return e;
  };

  // ---------- Calavera de frente. Origen (0,0) a la altura de los ojos; mide ~124 x 194. ----------
  D.calavera = function () {
    const dientes = (y, h) => {
      let s = '';
      for (let i = 0; i < 8; i++) s += `<rect x="${(-26 + i * 6.6).toFixed(1)}" y="${y}" width="5.6" height="${h}" rx="2"/>`;
      return s;
    };
    return `
    <g class="calavera">
      <path d="M-60 0C-66 -52 -36 -86 0 -86C36 -86 66 -52 60 0C58 14 52 22 50 30C54 38 50 48 40 50C34 56 30 62 28 70L-28 70C-30 62 -34 56 -40 50C-50 48 -54 38 -50 30C-52 22 -58 14 -60 0Z" fill="url(#g-hueso)" stroke="#5a4a38" stroke-width="1.5"/>
      <path d="M-52 -30C-50 -50 -38 -68 -18 -76" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="3" stroke-linecap="round"/>
      <path d="M-50 30C-44 22 -40 14 -42 4M50 30C44 22 40 14 42 4" fill="none" stroke="rgba(90,70,50,.45)" stroke-width="2"/>
      <path d="M-18 -82L-12 -66L-20 -54L-13 -42" fill="none" stroke="#4a3b2c" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M-40 0C-40 -16 -26 -22 -12 -18C-4 -14 -4 2 -10 12C-16 20 -34 20 -40 10Z" fill="#140a0b"/>
      <path d="M40 0C40 -16 26 -22 12 -18C4 -14 4 2 10 12C16 20 34 20 40 10Z" fill="#140a0b"/>
      <g class="cal-ojos">
        <circle class="cal-brillo" cx="-23" cy="0" r="10" fill="url(#g-ojo)"/>
        <circle class="cal-brillo" cx="23" cy="0" r="10" fill="url(#g-ojo)"/>
        <g class="cal-pupilas"><circle cx="-23" cy="0" r="2.6" fill="#ffd0d6"/><circle cx="23" cy="0" r="2.6" fill="#ffd0d6"/></g>
      </g>
      <path d="M0 22C-4 30 -12 40 -8 46C-5 49 -2 47 0 44C2 47 5 49 8 46C12 40 4 30 0 22Z" fill="#140a0b"/>
      <g fill="#efe5d0" stroke="#6b5a44" stroke-width="1">${dientes(60, 12)}</g>
      <g class="cal-mandibula">
        <path d="M-40 66C-42 80 -36 96 -22 102C-10 107 10 107 22 102C36 96 42 80 40 66C32 70 30 76 24 78L-24 78C-30 76 -32 70 -40 66Z" fill="url(#g-hueso)" stroke="#5a4a38" stroke-width="1.5"/>
        <g fill="#efe5d0" stroke="#6b5a44" stroke-width="1">${dientes(72, 10)}</g>
      </g>
    </g>`;
  };

  // ---------- Cuervo de perfil, mirando a la izquierda. Patas en (0,0); mide ~134 x 120. ----------
  D.cuervo = function () {
    return `
    <g class="cuervo">
      <g class="cuervo-lado">
        <path d="M-4 -14L-7 0M5 -16L4 0" stroke="#2b2420" stroke-width="3.2" stroke-linecap="round" fill="none"/>
        <path d="M-7 0l-9 2M-7 0l-3 5M-7 0l5 2M4 0l-7 3M4 0l7 1M4 0l2 5" stroke="#2b2420" stroke-width="2.2" stroke-linecap="round" fill="none"/>
        <path d="M18 -30C30 -24 46 -14 64 -2L58 4C44 -4 30 -12 14 -20Z" fill="#0b090e"/>
        <path d="M-44 -100C-40 -112 -20 -116 -8 -108C6 -98 14 -80 22 -62C30 -46 40 -30 60 -6L54 0C38 -14 26 -22 16 -24C8 -14 -4 -10 -14 -14C-30 -22 -40 -44 -38 -66C-38 -78 -44 -86 -46 -92Z" fill="url(#g-pluma)"/>
        <path d="M-22 -80C0 -86 20 -70 32 -46C40 -30 46 -18 52 -8C30 -16 10 -24 -6 -34C-18 -46 -24 -62 -22 -80Z" fill="url(#g-ala)" stroke="rgba(130,120,230,.35)" stroke-width="1.2"/>
        <path d="M-4 -60C10 -50 26 -34 40 -18M2 -70C16 -58 30 -42 46 -16M-12 -48C4 -40 20 -28 34 -16" fill="none" stroke="rgba(150,140,240,.22)" stroke-width="1.2"/>
        <path d="M-8 -104C4 -94 12 -78 20 -62" fill="none" stroke="rgba(120,130,230,.4)" stroke-width="2" stroke-linecap="round"/>
        <path d="M-40 -86l-4 7l6 -1l-4 7l6 -2l-3 7" fill="none" stroke="#17131d" stroke-width="2" stroke-linejoin="round"/>
        <g class="cuervo-cabeza">
          <path d="M-48 -96C-48 -110 -32 -119 -17 -113C-6 -108 -4 -96 -10 -88C-18 -81 -38 -82 -48 -96Z" fill="url(#g-pluma)"/>
          <path d="M-44 -104C-54 -104 -62 -99 -70 -92C-60 -94 -52 -94 -44 -93Z" fill="#1b1720" stroke="#2f2a37" stroke-width="1"/>
          <g class="cuervo-pico"><path d="M-44 -93C-52 -93 -60 -92 -67 -91C-58 -88 -50 -87 -44 -88Z" fill="#131017" stroke="#2f2a37" stroke-width="1"/></g>
          <circle cx="-31" cy="-101" r="3.4" fill="#0a0a0c" stroke="rgba(201,162,74,.8)" stroke-width="1"/>
          <circle cx="-32.2" cy="-102.2" r="1" fill="#fff" opacity=".85"/>
        </g>
      </g>
    </g>`;
  };

  // Control de un cuervo: voltea hacia el cursor, inclina la cabeza y grazna.
  D.Cuervo = class {
    constructor(g) {
      this.g = g;
      this.lado = g.querySelector('.cuervo-lado');
      this.cab = g.querySelector('.cuervo-cabeza');
      this.pico = g.querySelector('.cuervo-pico');
      this.dir = 1; this.dirObj = 1;
      this.ang = 0; this.angObj = 0; this.extra = 0;
      this.ladeo = 0; this.ladeoObj = 0; this.sig = performance.now() + 1800;
      this.pA = 0; this.pObj = 0;
    }
    mirar(x, y) {
      const r = this.g.getBoundingClientRect();
      if (!r.width) return;
      const cx = r.left + r.width / 2, cy = r.top + r.height * 0.18;
      const dx = x - cx, dy = y - cy;
      if (Math.abs(dx) > 14) this.dirObj = dx < 0 ? 1 : -1;
      this.angObj = Math.max(-30, Math.min(24, -Math.atan2(dy, Math.max(50, Math.abs(dx))) * 180 / Math.PI * 0.7));
    }
    graznar() {
      A.audio.graznido();
      [[0, -26], [140, 0], [270, -24], [410, 0]].forEach(([ms, v]) => setTimeout(() => { this.pObj = v; }, ms));
      this.extra = 14; setTimeout(() => { this.extra = 0; }, 540);
    }
    tick(now) {
      this.dir += (this.dirObj - this.dir) * 0.16;
      let sx = this.dir; if (Math.abs(sx) < 0.08) sx = sx < 0 ? -0.08 : 0.08;
      this.lado.setAttribute('transform', `scale(${sx.toFixed(3)} 1)`);
      if (now > this.sig) { this.ladeoObj = Math.random() < 0.55 ? A.azar(-16, 16) : 0; this.sig = now + A.azar(1200, 3600); }
      this.ladeo += (this.ladeoObj - this.ladeo) * 0.08;
      this.ang += (this.angObj + this.extra - this.ang) * 0.14;
      this.cab.setAttribute('transform', `rotate(${(this.ang + this.ladeo * 0.6).toFixed(2)} -22 -88)`);
      this.pA += (this.pObj - this.pA) * 0.45;
      this.pico.setAttribute('transform', `rotate(${this.pA.toFixed(2)} -44 -90.5)`);
    }
  };

  // ---------- Rosetón gótico: se dibuja dentro de un <g> de un SVG con viewBox -200 -200 400 400. ----------
  D.roseton = function (g, svg) {
    const P = (r, a) => (r * Math.cos(a)).toFixed(2) + ' ' + (r * Math.sin(a)).toFixed(2);
    const VID = ['#9e1029', '#4b1a7a', '#17357a', '#b07a22', '#6d0f3a', '#1d5f66'];
    const pre = 'rv' + Math.random().toString(36).slice(2, 6);
    const defs = D.crear('defs', {}, svg);
    VID.forEach((c, i) => {
      const rg = D.crear('radialGradient', { id: pre + i, cx: '50%', cy: '50%', r: '70%' }, defs);
      D.crear('stop', { offset: '0', 'stop-color': '#ffffff', 'stop-opacity': '.45' }, rg);
      D.crear('stop', { offset: '.35', 'stop-color': c }, rg);
      D.crear('stop', { offset: '1', 'stop-color': '#08040a' }, rg);
    });
    const vidrio = (el) => { el.setAttribute('class', 'vidrio'); el.style.animationDelay = (-Math.random() * 6).toFixed(2) + 's'; return el; };
    D.crear('circle', { r: 197, fill: 'none', stroke: '#c9a24a', 'stroke-width': 2.5, opacity: .75 }, g);
    D.crear('circle', { r: 188, fill: '#0b070c', stroke: '#21141b', 'stroke-width': 5 }, g);
    const N = 12, paso = Math.PI * 2 / N, plomo = '#120a0f';
    for (let i = 0; i < N; i++) {
      const a = i * paso - Math.PI / 2, w = paso * 0.43;
      const d = `M${P(80, a - w * 0.6)} L${P(148, a - w)} Q${P(178, a - w * 0.8)} ${P(184, a)} Q${P(178, a + w * 0.8)} ${P(148, a + w)} L${P(80, a + w * 0.6)} Q${P(72, a)} ${P(80, a - w * 0.6)} Z`;
      vidrio(D.crear('path', { d, fill: `url(#${pre}${i % 6})`, stroke: plomo, 'stroke-width': 3.2, 'stroke-linejoin': 'round' }, g));
      D.crear('path', { d: `M${P(84, a)} L${P(176, a)}`, stroke: plomo, 'stroke-width': 2.2 }, g);
      vidrio(D.crear('circle', { cx: (128 * Math.cos(a)).toFixed(2), cy: (128 * Math.sin(a)).toFixed(2), r: 11, fill: `url(#${pre}${(i + 3) % 6})`, stroke: plomo, 'stroke-width': 2.2 }, g));
      const b = a + paso / 2;
      vidrio(D.crear('circle', { cx: (166 * Math.cos(b)).toFixed(2), cy: (166 * Math.sin(b)).toFixed(2), r: 12, fill: `url(#${pre}${(i + 1) % 6})`, stroke: plomo, 'stroke-width': 2.5 }, g));
      vidrio(D.crear('path', { d: `M${P(44, a - 0.17)} Q${P(76, a - 0.34)} ${P(72, a)} Q${P(76, a + 0.34)} ${P(44, a + 0.17)} Z`, fill: `url(#${pre}${(i + 2) % 6})`, stroke: plomo, 'stroke-width': 2 }, g));
    }
    D.crear('circle', { r: 74, fill: 'none', stroke: '#c9a24a', 'stroke-width': 1.5, opacity: .6 }, g);
    for (let i = 0; i < 48; i++) {
      const a = i / 48 * Math.PI * 2;
      D.crear('circle', { cx: (193 * Math.cos(a)).toFixed(2), cy: (193 * Math.sin(a)).toFixed(2), r: 1.6, fill: '#c9a24a', opacity: .8 }, g);
    }
  };
})();
