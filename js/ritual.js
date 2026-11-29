/* El misterio de Alina · Capítulo IV: el ritual (caja de ritmos de 16 pasos, metal o electrónica) */
(function () {
  'use strict';
  const A = window.Alina, au = A.audio;
  const rejilla = document.getElementById('rejilla');
  if (!rejilla) return;
  const $ = (id) => document.getElementById(id);

  const PISTAS = [
    { id: 'bombo', n: 'Bombo', c: '#e3183f' },
    { id: 'caja', n: 'Caja', c: '#ede1cc' },
    { id: 'platillo', n: 'Platillo', c: '#c9a24a' },
    { id: 'bajo', n: 'Bajo', c: '#a63dff' },
    { id: 'riff', n: 'Guitarra', c: '#2de2e6' }
  ];
  const NOTAS = {
    metal: { riff: [40, 40, 40, 40, 41, 40, 40, 40, 43, 40, 40, 46, 45, 43, 41, 40], bajo: [40, 40, 40, 40, 41, 40, 40, 40, 43, 40, 40, 46, 45, 43, 41, 40] },
    electro: { riff: [69, 72, 76, 72, 69, 72, 76, 79, 65, 69, 72, 69, 67, 71, 74, 71], bajo: [45, 45, 57, 45, 45, 45, 57, 45, 41, 41, 53, 41, 43, 43, 55, 43] },
    darksynth: { riff: [64, 67, 71, 74, 64, 67, 71, 76, 62, 65, 69, 72, 60, 64, 67, 71], bajo: [40, 40, 40, 40, 40, 40, 40, 40, 38, 38, 38, 38, 36, 36, 36, 36] }
  };
  const PRESETS = {
    metal: { bpm: 150, timbre: 'metal', notas: 'metal', p: { bombo: '1011101110111011', caja: '0000100000001000', platillo: '1010101010101010', bajo: '1011101110111011', riff: '1101101101101110' } },
    electro: { bpm: 126, timbre: 'electro', notas: 'electro', p: { bombo: '1000100010001000', caja: '0000100000001000', platillo: '0010001000100010', bajo: '0011001100110011', riff: '1010101110101011' } },
    darksynth: { bpm: 100, timbre: 'electro', notas: 'darksynth', p: { bombo: '1000001010000000', caja: '0000100000001000', platillo: '1010101010101010', bajo: '1110111011101110', riff: '1000100110001001' } }
  };
  function desdePreset(id) {
    const pr = PRESETS[id], p = {};
    PISTAS.forEach((t) => { p[t.id] = pr.p[t.id].split('').map((ch) => ch === '1'); });
    return { preset: id, bpm: pr.bpm, timbre: pr.timbre, notas: pr.notas, p };
  }
  function valido(e) { return e && e.p && PISTAS.every((t) => Array.isArray(e.p[t.id]) && e.p[t.id].length === 16) && NOTAS[e.notas] && (e.timbre === 'metal' || e.timbre === 'electro') && e.bpm >= 60 && e.bpm <= 200; }
  const guardado = A.leer('ritual', null);
  let estado = valido(guardado) ? guardado : desdePreset('metal');
  const guardar = () => A.guardar('ritual', estado);

  // ---------- rejilla ----------
  const columnas = Array.from({ length: 16 }, () => []);
  const botones = {};
  let nombreRiff = null;
  const regla = document.createElement('div');
  regla.className = 'pista';
  regla.innerHTML = '<span class="pista-nombre" aria-hidden="true"></span>';
  const rp = document.createElement('div'); rp.className = 'pasos';
  for (let g = 0; g < 4; g++) {
    const gr = document.createElement('div'); gr.className = 'grupo-pasos';
    for (let k = 0; k < 4; k++) { const i = g * 4 + k; const s = document.createElement('span'); s.className = 'marca'; s.textContent = i + 1; gr.appendChild(s); columnas[i].push(s); }
    rp.appendChild(gr);
  }
  regla.appendChild(rp); rejilla.appendChild(regla);

  let arrastre = null;
  window.addEventListener('pointerup', () => { arrastre = null; });
  PISTAS.forEach((t) => {
    const fila = document.createElement('div'); fila.className = 'pista'; fila.style.setProperty('--color', t.c);
    const nom = document.createElement('span'); nom.className = 'pista-nombre'; nom.textContent = t.n;
    if (t.id === 'riff') nombreRiff = nom;
    fila.appendChild(nom);
    const cont = document.createElement('div'); cont.className = 'pasos'; cont.setAttribute('role', 'group'); cont.setAttribute('aria-label', t.n);
    botones[t.id] = [];
    for (let g = 0; g < 4; g++) {
      const gr = document.createElement('div'); gr.className = 'grupo-pasos';
      for (let k = 0; k < 4; k++) {
        const i = g * 4 + k;
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'paso';
        b.setAttribute('aria-label', `${t.n}, paso ${i + 1}`);
        b.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          try { b.releasePointerCapture(e.pointerId); } catch (err) { /* nada que soltar */ }
          arrastre = { valor: !estado.p[t.id][i] };
          aplicar(t.id, i, arrastre.valor);
        });
        b.addEventListener('pointerenter', () => { if (arrastre) aplicar(t.id, i, arrastre.valor); });
        b.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); aplicar(t.id, i, !estado.p[t.id][i]); } });
        gr.appendChild(b); botones[t.id].push(b); columnas[i].push(b);
      }
      cont.appendChild(gr);
    }
    fila.appendChild(cont); rejilla.appendChild(fila);
  });
  function pintarPaso(id, i) { const b = botones[id][i], on = estado.p[id][i]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }
  function pintarTodo() {
    PISTAS.forEach((t) => { for (let i = 0; i < 16; i++) pintarPaso(t.id, i); });
    bpm.value = estado.bpm; bpmOut.textContent = estado.bpm;
    bTimbre.textContent = `Timbre: ${estado.timbre === 'metal' ? 'Metal' : 'Electrónico'}`;
    nombreRiff.textContent = estado.timbre === 'metal' ? 'Guitarra' : 'Sinte';
    document.querySelectorAll('[data-preset]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.preset === estado.preset)));
    if (retardo) retardo.delayTime.value = dur16() * 3;
  }
  function aplicar(id, i, v) {
    if (estado.p[id][i] === v) return;
    estado.p[id][i] = v; pintarPaso(id, i); guardar();
    if (v && !sonando) { const ctx = au.iniciar(); if (ctx) { preparar(); tocarUno(id, i, ctx.currentTime + 0.01); } }
  }

  // ---------- sonido ----------
  let sal = null, guitarra = null, lead = null, retardo = null;
  const dur16 = () => 60 / estado.bpm / 4;
  function preparar() {
    if (sal) return;
    const ctx = au.ctx;
    sal = ctx.createGain(); sal.gain.value = 0.85; sal.connect(au.bus);
    guitarra = ctx.createGain();
    const pre = ctx.createBiquadFilter(); pre.type = 'highpass'; pre.frequency.value = 90;
    const dist = ctx.createWaveShaper(); dist.curve = au.curvaDist(180); dist.oversample = '2x';
    const cab = ctx.createBiquadFilter(); cab.type = 'lowpass'; cab.frequency.value = 3600; cab.Q.value = 0.9;
    const med = ctx.createBiquadFilter(); med.type = 'peaking'; med.frequency.value = 700; med.Q.value = 1; med.gain.value = -5;
    const gg = ctx.createGain(); gg.gain.value = 0.16;
    guitarra.connect(pre); pre.connect(dist); dist.connect(cab); cab.connect(med); med.connect(gg); gg.connect(sal);
    lead = ctx.createGain(); lead.gain.value = 0.6; lead.connect(sal);
    retardo = ctx.createDelay(1.5); retardo.delayTime.value = dur16() * 3;
    const fb = ctx.createGain(); fb.gain.value = 0.35;
    const wet = ctx.createGain(); wet.gain.value = 0.35;
    lead.connect(retardo); retardo.connect(fb); fb.connect(retardo); retardo.connect(wet); wet.connect(sal);
  }
  const metal = () => estado.timbre === 'metal';
  function bombo(t) {
    const ctx = au.ctx, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(metal() ? 180 : 150, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.11);
    g.gain.setValueAtTime(1, t); g.gain.exponentialRampToValueAtTime(0.001, t + (metal() ? 0.28 : 0.5));
    o.connect(g); g.connect(sal); o.start(t); o.stop(t + 0.55);
    if (metal()) {
      const r = au.fuenteRuido(), hp = ctx.createBiquadFilter(), gc = ctx.createGain();
      hp.type = 'highpass'; hp.frequency.value = 2500;
      gc.gain.setValueAtTime(0.35, t); gc.gain.exponentialRampToValueAtTime(0.0001, t + 0.02);
      r.connect(hp); hp.connect(gc); gc.connect(sal); r.start(t, Math.random()); r.stop(t + 0.03);
    }
  }
  function caja(t) {
    const ctx = au.ctx, r = au.fuenteRuido(), hp = ctx.createBiquadFilter(), g = ctx.createGain();
    hp.type = 'highpass'; hp.frequency.value = metal() ? 1200 : 900;
    const largo = metal() ? 0.2 : 0.28;
    if (metal()) { g.gain.setValueAtTime(0.75, t); }
    else { g.gain.setValueAtTime(0.7, t); g.gain.linearRampToValueAtTime(0.12, t + 0.01); g.gain.setValueAtTime(0.7, t + 0.012); g.gain.linearRampToValueAtTime(0.12, t + 0.022); g.gain.setValueAtTime(0.7, t + 0.024); }
    g.gain.exponentialRampToValueAtTime(0.0001, t + largo);
    r.connect(hp); hp.connect(g); g.connect(sal); r.start(t, Math.random()); r.stop(t + largo + 0.02);
    const o = ctx.createOscillator(), go = ctx.createGain();
    o.type = 'triangle'; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(140, t + 0.08);
    go.gain.setValueAtTime(0.5, t); go.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    o.connect(go); go.connect(sal); o.start(t); o.stop(t + 0.14);
  }
  function platillo(t) {
    const ctx = au.ctx, r = au.fuenteRuido(), hp = ctx.createBiquadFilter(), g = ctx.createGain();
    hp.type = 'highpass'; hp.frequency.value = 7500;
    const largo = metal() ? 0.05 : 0.09;
    g.gain.setValueAtTime(0.32, t); g.gain.exponentialRampToValueAtTime(0.0001, t + largo);
    r.connect(hp); hp.connect(g); g.connect(sal); r.start(t, Math.random() * 1.5); r.stop(t + largo + 0.02);
  }
  function bajo(t, n, d) {
    const ctx = au.ctx, o = ctx.createOscillator(), o2 = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(), g2 = ctx.createGain();
    o.type = 'sawtooth'; o.frequency.value = au.hz(n);
    o2.type = 'square'; o2.frequency.value = au.hz(n - 12);
    f.type = 'lowpass'; f.Q.value = 5; f.frequency.setValueAtTime(metal() ? 900 : 1400, t); f.frequency.exponentialRampToValueAtTime(180, t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.45, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    g2.gain.value = 0.5;
    o.connect(f); o2.connect(g2); g2.connect(f); f.connect(g); g.connect(sal);
    o.start(t); o2.start(t); o.stop(t + d + 0.02); o2.stop(t + d + 0.02);
  }
  function riff(t, n, d) {
    const ctx = au.ctx;
    if (metal()) {
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t); env.gain.exponentialRampToValueAtTime(1, t + 0.005); env.gain.setValueAtTime(1, t + d * 0.7); env.gain.exponentialRampToValueAtTime(0.0001, t + d);
      env.connect(guitarra);
      [0, 7, 12].forEach((iv) => [-7, 7].forEach((det) => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = au.hz(n + iv); o.detune.value = det; o.connect(env); o.start(t); o.stop(t + d + 0.02); }));
    } else {
      const f = ctx.createBiquadFilter(), env = ctx.createGain();
      f.type = 'lowpass'; f.Q.value = 7;
      f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(4200, t + 0.02); f.frequency.exponentialRampToValueAtTime(600, t + d);
      env.gain.setValueAtTime(0.0001, t); env.gain.exponentialRampToValueAtTime(0.35, t + 0.008); env.gain.exponentialRampToValueAtTime(0.0001, t + d);
      f.connect(env); env.connect(lead);
      ['sawtooth', 'square'].forEach((tp, i) => { const o = ctx.createOscillator(), og = ctx.createGain(); o.type = tp; o.frequency.value = au.hz(n); o.detune.value = i ? -9 : 9; og.gain.value = i ? 0.5 : 0.7; o.connect(og); og.connect(f); o.start(t); o.stop(t + d + 0.03); });
    }
  }
  function tocarUno(id, i, t) {
    const n = NOTAS[estado.notas], d = dur16();
    if (id === 'bombo') bombo(t);
    else if (id === 'caja') caja(t);
    else if (id === 'platillo') platillo(t);
    else if (id === 'bajo') bajo(t, n.bajo[i], d * 0.95);
    else if (id === 'riff') riff(t, n.riff[i], metal() ? d * 0.9 : d * 0.8);
  }

  // ---------- reloj ----------
  let sonando = false, timer = null, sig = 0, tSig = 0, ultimo = -1;
  const cola = [];
  function programar() {
    const ctx = au.ctx;
    while (tSig < ctx.currentTime + 0.12) {
      PISTAS.forEach((t) => { if (estado.p[t.id][sig]) tocarUno(t.id, sig, tSig); });
      cola.push({ i: sig, t: tSig });
      tSig += dur16(); sig = (sig + 1) % 16;
    }
  }
  const bPlay = $('play');
  function tocar() {
    const ctx = au.iniciar(); if (!ctx) return;
    preparar();
    sig = 0; tSig = ctx.currentTime + 0.08;
    programar(); timer = setInterval(programar, 25);
    sonando = true;
    bPlay.setAttribute('aria-pressed', 'true'); bPlay.setAttribute('aria-label', 'Parar');
    bPlay.querySelector('use').setAttribute('href', '#ico-stop');
    arrancar();
  }
  function parar() {
    clearInterval(timer); timer = null; sonando = false; cola.length = 0;
    if (ultimo >= 0) columnas[ultimo].forEach((e) => e.classList.remove('ahora'));
    ultimo = -1;
    bPlay.setAttribute('aria-pressed', 'false'); bPlay.setAttribute('aria-label', 'Tocar');
    bPlay.querySelector('use').setAttribute('href', '#ico-play');
  }
  bPlay.addEventListener('click', () => (sonando ? parar() : tocar()));
  A.ritual = { sonando: () => sonando };

  // ---------- controles ----------
  const bpm = $('bpm'), bpmOut = $('bpm-valor'), bTimbre = $('timbre');
  bpm.addEventListener('input', () => { estado.bpm = +bpm.value; bpmOut.textContent = bpm.value; if (retardo) retardo.delayTime.value = dur16() * 3; guardar(); });
  bTimbre.addEventListener('click', () => {
    estado.timbre = metal() ? 'electro' : 'metal';
    estado.notas = metal() ? 'metal' : (estado.notas === 'darksynth' ? 'darksynth' : 'electro');
    estado.preset = 'libre'; pintarTodo(); guardar();
  });
  document.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => { estado = desdePreset(b.dataset.preset); pintarTodo(); guardar(); }));
  $('vaciar').addEventListener('click', () => { PISTAS.forEach((t) => { estado.p[t.id] = Array(16).fill(false); }); estado.preset = 'libre'; pintarTodo(); guardar(); });
  $('azar').addEventListener('click', () => {
    const r = (p) => Math.random() < p, P = {};
    P.bombo = Array.from({ length: 16 }, (_, i) => i % 8 === 0 || (i % 4 === 0 ? r(0.5) : r(0.18)));
    P.caja = Array.from({ length: 16 }, (_, i) => i === 4 || i === 12 || (i % 2 === 1 && r(0.06)));
    P.platillo = Array.from({ length: 16 }, (_, i) => (metal() ? i % 2 === 0 : (i % 4 === 2 || r(0.25))));
    P.bajo = Array.from({ length: 16 }, (_, i) => P.bombo[i] || r(0.25));
    P.riff = Array.from({ length: 16 }, (_, i) => i % 4 === 0 || r(0.45));
    estado.p = P; estado.preset = 'libre'; pintarTodo(); guardar();
  });

  // ---------- visualizador y pulso ----------
  const vis = $('visual'), vx = vis.getContext('2d');
  let dpr = 1, grad = null, visible = false, bucle = false;
  const frec = new Uint8Array(1024), onda = new Uint8Array(2048);
  function medir() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = vis.clientWidth, h = vis.clientHeight;
    if (!w) return;
    vis.width = Math.round(w * dpr); vis.height = Math.round(h * dpr);
    grad = vx.createLinearGradient(0, 0, vis.width, 0);
    grad.addColorStop(0, '#e3183f'); grad.addColorStop(0.5, '#a63dff'); grad.addColorStop(1, '#2de2e6');
  }
  window.addEventListener('resize', () => { if (visible) medir(); });
  function dibujar(now) {
    const w = vis.width, h = vis.height, mid = h / 2;
    if (!w || !grad) return;
    vx.fillStyle = 'rgba(6,4,8,.38)'; vx.fillRect(0, 0, w, h);
    if (sonando && au.analyser) {
      au.analyser.getByteFrequencyData(frec);
      const barras = 72, bw = w / barras;
      vx.fillStyle = grad;
      for (let i = 0; i < barras; i++) {
        const idx = Math.floor(Math.pow(i / barras, 1.7) * frec.length * 0.7);
        const bh = frec[idx] / 255 * h * 0.46;
        vx.fillRect(i * bw + 1, mid - bh, bw - 2, bh * 2);
      }
      au.analyser.getByteTimeDomainData(onda);
      vx.strokeStyle = 'rgba(237,225,204,.85)'; vx.lineWidth = 1.5 * dpr;
      vx.beginPath();
      for (let i = 0; i < onda.length; i += 4) { const x = i / onda.length * w, y = mid + (onda[i] - 128) / 128 * h * 0.4; if (i) vx.lineTo(x, y); else vx.moveTo(x, y); }
      vx.stroke();
    } else {
      vx.strokeStyle = 'rgba(45,226,230,.55)'; vx.lineWidth = 1.2 * dpr;
      vx.beginPath();
      for (let x = 0; x <= w; x += 6) { const y = mid + Math.sin(x / (40 * dpr) + now / 600) * 3 * dpr * Math.sin(now / 1800); if (x) vx.lineTo(x, y); else vx.moveTo(x, y); }
      vx.stroke();
      vx.fillStyle = 'rgba(141,128,110,.8)'; vx.font = `${13 * dpr}px "Share Tech Mono", monospace`; vx.textAlign = 'center';
      vx.fillText('el sótano está en silencio · toca ▶', w / 2, mid - 14 * dpr);
    }
  }
  function cuadro(now) {
    if (!sonando && !visible) { bucle = false; return; }
    if (au.ctx) {
      const t = au.ctx.currentTime;
      while (cola.length && cola[0].t <= t) {
        const { i } = cola.shift();
        if (ultimo >= 0) columnas[ultimo].forEach((e) => e.classList.remove('ahora'));
        columnas[i].forEach((e) => e.classList.add('ahora'));
        ultimo = i;
        if (estado.p.bombo[i]) A.latido(0.85); else if (estado.p.caja[i]) A.latido(0.45);
      }
    }
    if (visible) dibujar(now);
    requestAnimationFrame(cuadro);
  }
  function arrancar() { if (!bucle) { bucle = true; requestAnimationFrame(cuadro); } }

  A.enHoja('ritual', {
    abrir() { visible = true; medir(); arrancar(); },
    cerrar() { visible = false; }
  });
  pintarTodo();
})();
