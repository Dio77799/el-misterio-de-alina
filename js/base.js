/* El misterio de Alina · base: utilidades compartidas y sonidos sintetizados (Web Audio, sin archivos) */
(function () {
  'use strict';
  const A = window.Alina = window.Alina || {};

  // Registro de errores visible en el DOM (sirve para revisar la página sin consola).
  A.errores = [];
  window.addEventListener('error', (e) => {
    A.errores.push(String(e.message || e));
    document.documentElement.setAttribute('data-errores', A.errores.join(' | '));
  });

  A.reducido = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  A.pulso = 0;
  A.latido = (v) => { if (v > A.pulso) A.pulso = Math.min(1, v); };
  A.azar = (a, b) => a + Math.random() * (b - a);
  A.elegir = (arr) => arr[Math.floor(Math.random() * arr.length)];
  A.barajar = (n) => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  A.guardar = (k, v) => { try { localStorage.setItem('alina:' + k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento: no pasa nada */ } };
  A.leer = (k, def) => { try { const v = localStorage.getItem('alina:' + k); return v === null ? def : JSON.parse(v); } catch (e) { return def; } };
  A.descargar = (canvas, nombre) => {
    canvas.toBlob((b) => {
      if (!b) return;
      const url = URL.createObjectURL(b);
      const a = document.createElement('a');
      a.href = url; a.download = nombre;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 3000);
    }, 'image/png');
  };

  // Ganchos por página: cada módulo se entera cuando su hoja se abre o se cierra.
  const ganchos = {};
  A.enHoja = (id, fns) => { (ganchos[id] = ganchos[id] || []).push(fns); };
  A._avisarHoja = (id, tipo) => { (ganchos[id] || []).forEach((f) => { if (f[tipo]) { try { f[tipo](); } catch (e) { A.errores.push(String(e)); document.documentElement.setAttribute('data-errores', A.errores.join(' | ')); } } }); };

  // =================== AUDIO ===================
  const au = A.audio = { ctx: null, master: null, bus: null, analyser: null, ruido: null, mudo: !!A.leer('mudo', false) };

  au.iniciar = function () {
    if (au.ctx) { if (au.ctx.state === 'suspended') au.ctx.resume(); return au.ctx; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    const ctx = au.ctx = new AC();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.knee.value = 10; comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.2;
    au.master = ctx.createGain();
    au.master.gain.value = au.mudo ? 0 : 0.8;
    au.analyser = ctx.createAnalyser(); au.analyser.fftSize = 2048; au.analyser.smoothingTimeConstant = 0.78;
    au.bus = ctx.createGain();
    au.bus.connect(comp); comp.connect(au.master); au.master.connect(ctx.destination);
    comp.connect(au.analyser);
    const len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    au.ruido = buf;
    return ctx;
  };
  au.listo = () => !!au.ctx;
  au.setMudo = function (m) {
    au.mudo = m; A.guardar('mudo', m);
    if (au.master) { const t = au.ctx.currentTime; au.master.gain.cancelScheduledValues(t); au.master.gain.setTargetAtTime(m ? 0 : 0.8, t, 0.03); }
  };
  au.fuenteRuido = function () { const s = au.ctx.createBufferSource(); s.buffer = au.ruido; return s; };
  au.hz = (n) => 440 * Math.pow(2, (n - 69) / 12);
  au.curvaDist = function (k) { const n = 2048, c = new Float32Array(n); for (let i = 0; i < n; i++) { const x = i * 2 / n - 1; c[i] = (1 + k) * x / (1 + k * Math.abs(x)); } return c; };

  // Acorde de órgano al abrir el libro (re menor).
  au.organo = function () {
    const ctx = au.iniciar(); if (!ctx) return;
    const t = ctx.currentTime;
    const sal = ctx.createGain();
    sal.gain.setValueAtTime(0.0001, t); sal.gain.exponentialRampToValueAtTime(0.34, t + 0.09);
    sal.gain.setValueAtTime(0.34, t + 1.3); sal.gain.exponentialRampToValueAtTime(0.0001, t + 4.2);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200;
    const dl = ctx.createDelay(1); dl.delayTime.value = 0.23;
    const fb = ctx.createGain(); fb.gain.value = 0.38; dl.connect(fb); fb.connect(dl);
    [38, 50, 53, 57, 62].forEach((n) => {
      [1, 2, 4].forEach((h, j) => {
        const o = ctx.createOscillator(); o.type = 'sine';
        o.frequency.value = au.hz(n) * h; o.detune.value = (Math.random() - 0.5) * 8;
        const g = ctx.createGain(); g.gain.value = [0.5, 0.25, 0.1][j] / 5;
        o.connect(g); g.connect(lp); o.start(t); o.stop(t + 4.4);
      });
    });
    lp.connect(sal); sal.connect(au.bus); sal.connect(dl); dl.connect(au.bus);
    setTimeout(() => { try { dl.disconnect(); fb.disconnect(); } catch (e) { /* ya liberado */ } }, 7000);
  };

  // Rugido del espinosaurio.
  au.rugido = function () {
    const ctx = au.iniciar(); if (!ctx) return;
    const t = ctx.currentTime;
    const sal = ctx.createGain();
    sal.gain.setValueAtTime(0.0001, t); sal.gain.exponentialRampToValueAtTime(0.9, t + 0.12);
    sal.gain.exponentialRampToValueAtTime(0.5, t + 0.7); sal.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
    const dist = ctx.createWaveShaper(); dist.curve = au.curvaDist(30); dist.oversample = '4x';
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 4;
    lp.frequency.setValueAtTime(900, t); lp.frequency.linearRampToValueAtTime(1800, t + 0.3); lp.frequency.exponentialRampToValueAtTime(300, t + 1.5);
    [55, 57.5, 82].forEach((f, i) => {
      const o = ctx.createOscillator(); o.type = i === 2 ? 'square' : 'sawtooth';
      o.frequency.setValueAtTime(f * 1.6, t); o.frequency.exponentialRampToValueAtTime(f * 2.1, t + 0.25); o.frequency.exponentialRampToValueAtTime(f * 0.9, t + 1.5);
      const lfo = ctx.createOscillator(); lfo.frequency.value = 28 + i * 3;
      const lg = ctx.createGain(); lg.gain.value = f * 0.25; lfo.connect(lg); lg.connect(o.frequency);
      lfo.start(t); lfo.stop(t + 1.7); o.connect(dist); o.start(t); o.stop(t + 1.7);
    });
    const r = au.fuenteRuido(); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 700; bp.Q.value = 0.8;
    const rg = ctx.createGain(); rg.gain.value = 0.6; r.connect(bp); bp.connect(rg); rg.connect(dist); r.start(t); r.stop(t + 1.7);
    dist.connect(lp); lp.connect(sal); sal.connect(au.bus);
  };

  // Graznido de cuervo: dos «crá» ásperos.
  au.graznido = function () {
    const ctx = au.iniciar(); if (!ctx) return;
    const t0 = ctx.currentTime;
    [0, 0.27].forEach((off, k) => {
      const t = t0 + off;
      const o = ctx.createOscillator(); o.type = 'sawtooth';
      o.frequency.setValueAtTime(560 - k * 40, t); o.frequency.linearRampToValueAtTime(700 - k * 40, t + 0.05); o.frequency.exponentialRampToValueAtTime(380, t + 0.21);
      const lfo = ctx.createOscillator(); lfo.frequency.value = 55;
      const lg = ctx.createGain(); lg.gain.value = 60; lfo.connect(lg); lg.connect(o.frequency);
      const dist = ctx.createWaveShaper(); dist.curve = au.curvaDist(12);
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1300; bp.Q.value = 2.2;
      const bp2 = ctx.createBiquadFilter(); bp2.type = 'bandpass'; bp2.frequency.value = 2600; bp2.Q.value = 3;
      const r = au.fuenteRuido(); const rg = ctx.createGain(); rg.gain.value = 0.25;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.55, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.25, t + 0.12); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
      o.connect(dist); r.connect(rg); rg.connect(dist); dist.connect(bp); dist.connect(bp2); bp.connect(g); bp2.connect(g); g.connect(au.bus);
      o.start(t); lfo.start(t); r.start(t, Math.random()); o.stop(t + 0.26); lfo.stop(t + 0.26); r.stop(t + 0.26);
    });
  };

  // Trueno: estallido y retumbo largo.
  au.trueno = function (retraso) {
    const ctx = au.iniciar(); if (!ctx) return;
    const t = ctx.currentTime + (retraso || 0);
    const r = au.fuenteRuido(); r.loop = true;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(900, t); lp.frequency.exponentialRampToValueAtTime(110, t + 3);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.85, t + 0.08); g.gain.exponentialRampToValueAtTime(0.32, t + 0.6);
    g.gain.linearRampToValueAtTime(0.48, t + 0.95); g.gain.exponentialRampToValueAtTime(0.0001, t + 3.4);
    r.connect(lp); lp.connect(g); g.connect(au.bus); r.start(t); r.stop(t + 3.5);
    const r2 = au.fuenteRuido(); const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1500;
    const g2 = ctx.createGain(); g2.gain.setValueAtTime(0.45, t); g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
    r2.connect(hp); hp.connect(g2); g2.connect(au.bus); r2.start(t, 0.3); r2.stop(t + 0.3);
  };

  // Latido de corazón (lub-dub). fuerza 0..1.
  au.corazon = function (fuerza) {
    const ctx = au.iniciar(); if (!ctx) return;
    const t = ctx.currentTime; const v = 0.55 + 0.45 * (fuerza || 0);
    [[0, 1], [0.17, 0.7]].forEach(([off, amp]) => {
      const tt = t + off;
      const o = ctx.createOscillator(); o.type = 'triangle';
      o.frequency.setValueAtTime(95, tt); o.frequency.exponentialRampToValueAtTime(42, tt + 0.13);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 260;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, tt); g.gain.exponentialRampToValueAtTime(1.0 * amp * v, tt + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, tt + 0.22);
      o.connect(lp); lp.connect(g); g.connect(au.bus); o.start(tt); o.stop(tt + 0.24);
    });
  };

  // Hoja que se pasa.
  au.hoja = function () {
    const ctx = au.iniciar(); if (!ctx) return;
    const t = ctx.currentTime;
    const r = au.fuenteRuido(); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 0.9;
    bp.frequency.setValueAtTime(3200, t); bp.frequency.exponentialRampToValueAtTime(900, t + 0.5);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.26, t + 0.06); g.gain.setValueAtTime(0.2, t + 0.25); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
    r.connect(bp); bp.connect(g); g.connect(au.bus); r.start(t, Math.random()); r.stop(t + 0.65);
  };

  // Soplo para apagar la vela.
  au.soplo = function () {
    const ctx = au.iniciar(); if (!ctx) return;
    const t = ctx.currentTime;
    const r = au.fuenteRuido(); const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1800;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.3, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
    r.connect(hp); hp.connect(g); g.connect(au.bus); r.start(t, Math.random()); r.stop(t + 0.6);
  };

  // Golpe del mazo.
  au.mazo = function () {
    const ctx = au.iniciar(); if (!ctx) return;
    const t = ctx.currentTime;
    const r = au.fuenteRuido(); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = 1.4;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    r.connect(bp); bp.connect(g); g.connect(au.bus); r.start(t); r.stop(t + 0.1);
    const o = ctx.createOscillator(); const go = ctx.createGain(); o.type = 'sine';
    o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(70, t + 0.18);
    go.gain.setValueAtTime(0.8, t); go.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
    o.connect(go); go.connect(au.bus); o.start(t); o.stop(t + 0.3);
  };

  // Campana suave (para ordenar las pruebas).
  au.campana = function (nota, retraso) {
    const ctx = au.iniciar(); if (!ctx) return;
    const t = ctx.currentTime + (retraso || 0);
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), g2 = ctx.createGain();
    o.type = 'sine'; o2.type = 'triangle';
    o.frequency.value = au.hz(nota); o2.frequency.value = au.hz(nota) * 2.01;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
    g2.gain.value = 0.3;
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(au.bus);
    o.start(t); o2.start(t); o.stop(t + 1.3); o2.stop(t + 1.3);
  };
})();
