/* El misterio de Alina · Capítulo VI: el espejo empañado, el latido y el desenlace */
(function () {
  'use strict';
  const A = window.Alina;
  const vidrio = document.getElementById('espejo-vidrio');
  if (!vidrio) return;
  const $ = (id) => document.getElementById(id);
  const niebla = $('espejo-niebla'), nx = niebla.getContext('2d');
  const fraseEl = $('espejo-frase'), video = $('espejo-video');
  const bCam = $('camara'), bFoto = $('foto'), filtros = $('filtros'), nota = $('nota-espejo');
  const estadoEl = $('espejo-estado'), desenlace = $('desenlace');

  const FRASES = ['La más linda del reino.', 'La respuesta a todo el misterio.', 'Belleza: hecho notorio. No requiere prueba.', 'Ni el delineado más perfecto te supera.', 'La criatura del río y el cuervo lo aprueban.', 'Si la belleza fuera ley, serías la Constitución.'];
  let fi = 0;
  fraseEl.textContent = FRASES[0];

  let W = 0, H = 0, dpr = 1, revelado = false, frac = 0, ultimoFrote = 0, proximoLatido = 0, medido = false;

  function medir() {
    const r = vidrio.getBoundingClientRect();
    if (!r.width) return false;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    niebla.width = Math.round(W * dpr); niebla.height = Math.round(H * dpr);
    nx.setTransform(dpr, 0, 0, dpr, 0, 0);
    medido = true;
    return true;
  }
  function empanar() {
    revelado = false; frac = 0;
    vidrio.classList.remove('revelado');
    nx.globalCompositeOperation = 'source-over';
    nx.clearRect(0, 0, W, H);
    const g = nx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, 'rgba(196,200,212,.93)'); g.addColorStop(1, 'rgba(148,150,166,.93)');
    nx.fillStyle = g; nx.fillRect(0, 0, W, H);
    for (let i = 0; i < 70; i++) {
      const x = Math.random() * W, y = Math.random() * H, r = A.azar(20, 90);
      const c = Math.random() < 0.5 ? '255,255,255' : '110,110,128';
      const rg = nx.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, `rgba(${c},.12)`); rg.addColorStop(1, `rgba(${c},0)`);
      nx.fillStyle = rg; nx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    // gotitas de condensación
    for (let i = 0; i < 120; i++) { nx.fillStyle = `rgba(255,255,255,${A.azar(0.08, 0.25).toFixed(2)})`; nx.beginPath(); nx.arc(Math.random() * W, Math.random() * H, A.azar(0.6, 2.2), 0, 7); nx.fill(); }
    // «límpiame», escrito con el dedo en el vaho
    nx.globalCompositeOperation = 'destination-out';
    nx.font = `${Math.round(W * 0.12)}px "UnifrakturMaguntia", serif`;
    nx.textAlign = 'center'; nx.fillStyle = 'rgba(0,0,0,.55)';
    nx.fillText('límpiame', W / 2, H * 0.24);
    nx.globalCompositeOperation = 'source-over';
    estadoEl.textContent = 'Vaho: 100 %';
  }
  function limpiar(x, y) {
    nx.globalCompositeOperation = 'destination-out';
    const r = Math.max(26, W * 0.085);
    const g = nx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.6, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    nx.fillStyle = g; nx.beginPath(); nx.arc(x, y, r, 0, 7); nx.fill();
    nx.globalCompositeOperation = 'source-over';
    ultimoFrote = performance.now();
  }
  function medirVaho() {
    let tot = 0, limpio = 0;
    try {
      const d = nx.getImageData(0, 0, niebla.width, niebla.height).data;
      // solo dentro de la elipse visible del espejo
      const w = niebla.width, h = niebla.height;
      for (let y = 4; y < h; y += 9) for (let x = 4; x < w; x += 9) {
        const ex = (x / w - 0.5) * 2, ey = (y / h - 0.5) * 2;
        if (ex * ex + ey * ey > 1) continue;
        tot++; if (d[(y * w + x) * 4 + 3] < 90) limpio++;
      }
    } catch (e) { return frac; }
    return tot ? limpio / tot : 0;
  }
  let ult = null;
  const punto = (e) => { const r = niebla.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  function frotar(p) {
    if (ult) { const d = Math.hypot(p.x - ult.x, p.y - ult.y), k = Math.max(1, Math.ceil(d / 8)); for (let i = 1; i <= k; i++) limpiar(ult.x + (p.x - ult.x) * i / k, ult.y + (p.y - ult.y) * i / k); }
    else limpiar(p.x, p.y);
    ult = p;
  }
  niebla.addEventListener('pointerdown', (e) => { e.preventDefault(); A.audio.iniciar(); ult = null; frotar(punto(e)); });
  niebla.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' && !e.buttons) return; frotar(punto(e)); });
  niebla.addEventListener('pointerleave', () => { ult = null; });
  niebla.addEventListener('pointerup', () => { ult = null; });

  // Bucle: latido que se acelera mientras se limpia, medición y revelación.
  let activo = false, ultimaMedida = 0;
  function cuadro(now) {
    if (!activo) return;
    const frotando = now - ultimoFrote < 400;
    if (frotando && now - ultimaMedida > 300) {
      ultimaMedida = now; frac = medirVaho();
      estadoEl.textContent = `Vaho: ${Math.max(0, Math.round((1 - frac) * 100))} %`;
      if (!revelado && frac > 0.55) revelar();
    }
    if (frotando && !revelado && now > proximoLatido) {
      A.audio.corazon(frac); A.latido(0.25 + frac * 0.5);
      proximoLatido = now + Math.max(330, 950 - frac * 900);
    }
    requestAnimationFrame(cuadro);
  }
  function revelar() {
    revelado = true;
    vidrio.classList.add('revelado');
    estadoEl.textContent = 'El misterio está resuelto.';
    A.audio.organo(); A.latido(1);
    if (A.relampago) A.relampago(false);
    if (A.narrador) A.narrador.decir('Siempre fue ella. Siempre fuiste tú.', 6000);
    if (desenlace.hidden) { desenlace.hidden = false; setTimeout(() => desenlace.scrollIntoView({ behavior: A.reducido ? 'auto' : 'smooth', block: 'start' }), 1600); }
  }
  $('soplo').addEventListener('click', () => {
    A.audio.iniciar(); A.audio.soplo();
    let k = 0;
    const t = setInterval(() => {
      for (let i = 0; i < 5; i++) limpiar(A.azar(0.1, 0.9) * W, A.azar(0.08, 0.92) * H);
      if (++k % 4 === 0) { A.audio.corazon(k / 40); }
      if (k > 44) { clearInterval(t); frac = medirVaho(); if (!revelado) revelar(); }
    }, 40);
  });
  $('empanar').addEventListener('click', () => { fi = (fi + 1) % FRASES.length; fraseEl.textContent = FRASES[fi]; empanar(); });

  // ---------- cámara (opcional) ----------
  let stream = null;
  async function encender() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { nota.textContent = 'Este navegador no deja usar la cámara aquí. El espejo funciona igual sin ella.'; return; }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 960 }, height: { ideal: 1280 } }, audio: false });
      video.srcObject = stream; await video.play();
      vidrio.classList.add('con-camara');
      bCam.textContent = 'Apagar la cámara'; bCam.setAttribute('aria-pressed', 'true');
      filtros.hidden = false; bFoto.disabled = false;
      nota.textContent = 'La imagen se queda en tu equipo. Nada se sube ni se guarda solo.';
    } catch (e) {
      stream = null;
      nota.textContent = 'No se pudo encender la cámara (permiso negado o no disponible). El espejo funciona igual sin ella.';
    }
  }
  function apagar() {
    if (!stream) return;
    stream.getTracks().forEach((t) => t.stop());
    stream = null; video.srcObject = null;
    vidrio.classList.remove('con-camara');
    bCam.textContent = 'Encender la cámara'; bCam.setAttribute('aria-pressed', 'false');
    filtros.hidden = true; bFoto.disabled = true;
  }
  bCam.addEventListener('click', () => (stream ? apagar() : encender()));
  const CANVAS_FILTRO = { natural: 'contrast(1.03) saturate(1.05)', gotico: 'grayscale(1) contrast(1.25) brightness(.92)', sangre: 'sepia(.4) saturate(1.5) hue-rotate(-20deg) contrast(1.1)', neon: 'contrast(1.15) saturate(1.35)' };
  filtros.querySelectorAll('[data-filtro]').forEach((b) => b.addEventListener('click', () => {
    vidrio.dataset.filtro = b.dataset.filtro;
    filtros.querySelectorAll('[data-filtro]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  }));
  bFoto.addEventListener('click', () => {
    if (!stream || !video.videoWidth) return;
    const cw = 900, ch = 1200, c = document.createElement('canvas'); c.width = cw; c.height = ch;
    const x = c.getContext('2d');
    x.fillStyle = '#070509'; x.fillRect(0, 0, cw, ch);
    const ox = cw / 2, oy = ch * 0.45, rx = cw * 0.4, ry = ch * 0.36;
    x.save(); x.beginPath(); x.ellipse(ox, oy, rx, ry, 0, 0, Math.PI * 2); x.clip();
    const vw = video.videoWidth, vh = video.videoHeight, esc = Math.max(rx * 2 / vw, ry * 2 / vh);
    x.filter = CANVAS_FILTRO[vidrio.dataset.filtro] || 'none';
    x.translate(ox, oy); x.scale(-1, 1); x.drawImage(video, -vw * esc / 2, -vh * esc / 2, vw * esc, vh * esc);
    x.setTransform(1, 0, 0, 1, 0, 0); x.filter = 'none';
    const f = vidrio.dataset.filtro;
    const vg = x.createRadialGradient(ox, oy, rx * 0.4, ox, oy, ry * 1.05);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, f === 'gotico' ? 'rgba(110,7,21,.6)' : f === 'sangre' ? 'rgba(70,0,8,.75)' : 'rgba(0,0,0,.5)');
    x.fillStyle = vg; x.fillRect(0, 0, cw, ch);
    if (f === 'neon') { x.globalCompositeOperation = 'screen'; const lg = x.createLinearGradient(0, 0, cw, ch); lg.addColorStop(0, 'rgba(166,61,255,.4)'); lg.addColorStop(0.5, 'rgba(0,0,0,0)'); lg.addColorStop(1, 'rgba(45,226,230,.32)'); x.fillStyle = lg; x.fillRect(0, 0, cw, ch); x.globalCompositeOperation = 'source-over'; }
    x.restore();
    x.strokeStyle = '#c9a24a'; x.lineWidth = 12; x.beginPath(); x.ellipse(ox, oy, rx + 6, ry + 6, 0, 0, Math.PI * 2); x.stroke();
    x.lineWidth = 2; x.beginPath(); x.ellipse(ox, oy, rx + 22, ry + 22, 0, 0, Math.PI * 2); x.stroke();
    x.textAlign = 'center'; x.fillStyle = '#ede1cc'; x.font = '76px "UnifrakturMaguntia", serif';
    x.fillText('Eres tú.', cw / 2, ch * 0.905);
    let fs = 30; x.font = `italic ${fs}px "Cormorant Garamond", serif`;
    while (x.measureText(fraseEl.textContent).width > cw * 0.86 && fs > 16) { fs -= 2; x.font = `italic ${fs}px "Cormorant Garamond", serif`; }
    x.fillStyle = '#c2b49d'; x.fillText(fraseEl.textContent, cw / 2, ch * 0.955);
    A.descargar(c, 'alina-el-espejo.png');
  });

  // Si cambia el tamaño (barra del navegador en el celular, girar la pantalla), se conserva el vaho y solo se reescala.
  function ajustarTamano() {
    const r = vidrio.getBoundingClientRect();
    if (!r.width || (Math.abs(r.width - W) < 2 && Math.abs(r.height - H) < 2)) return;
    const tmp = document.createElement('canvas');
    tmp.width = niebla.width; tmp.height = niebla.height;
    tmp.getContext('2d').drawImage(niebla, 0, 0);
    medir();
    nx.save(); nx.setTransform(1, 0, 0, 1, 0, 0);
    nx.clearRect(0, 0, niebla.width, niebla.height);
    nx.drawImage(tmp, 0, 0, niebla.width, niebla.height);
    nx.restore();
  }
  window.addEventListener('resize', () => { if (activo && medido) ajustarTamano(); });
  A.enHoja('espejo', {
    abrir() {
      activo = true;
      if (!medido) { if (medir()) empanar(); }
      else ajustarTamano();
      requestAnimationFrame(cuadro);
    },
    cerrar() { activo = false; apagar(); }
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (activo && medido && !revelado) empanar(); });
})();
