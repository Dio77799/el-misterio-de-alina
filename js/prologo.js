/* El misterio de Alina · Prólogo: naturaleza muerta (calavera, cuervo, libros de leyes, vela, tintero) */
(function () {
  'use strict';
  const A = window.Alina, D = A.dibujos;
  const svg = document.getElementById('vanitas');
  if (!svg) return;

  const libro = (x, y, w, h, color, titulo, giro) => `
    <g transform="rotate(${giro} ${x + w / 2} ${y + h / 2})">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${color}" stroke="rgba(0,0,0,.6)" stroke-width="1.5"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h * 0.32}" rx="5" fill="rgba(255,255,255,.06)"/>
      <rect x="${x + 16}" y="${y + 3}" width="3" height="${h - 6}" fill="#c9a24a" opacity=".8"/>
      <rect x="${x + 23}" y="${y + 3}" width="1.5" height="${h - 6}" fill="#c9a24a" opacity=".6"/>
      <rect x="${x + w - 19}" y="${y + 3}" width="3" height="${h - 6}" fill="#c9a24a" opacity=".8"/>
      <rect x="${x + w - 24.5}" y="${y + 3}" width="1.5" height="${h - 6}" fill="#c9a24a" opacity=".6"/>
      <text x="${x + w / 2}" y="${y + h / 2 + 1}" text-anchor="middle" dominant-baseline="central" font-family="Cinzel, Georgia, serif" font-size="${Math.min(15, h * 0.36)}" letter-spacing="3.5" fill="#e3c77d">${titulo}</text>
    </g>`;

  svg.innerHTML = `
    <defs>
      <radialGradient id="gv-luz" cx="100" cy="262" r="330" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#ffb35c" stop-opacity=".32"/>
        <stop offset=".45" stop-color="#ff7a2e" stop-opacity=".1"/>
        <stop offset="1" stop-color="#ff7a2e" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="gv-llama" cx="50%" cy="72%" r="60%">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset=".28" stop-color="#ffe08a"/>
        <stop offset=".62" stop-color="#ff8a2b"/>
        <stop offset="1" stop-color="#ff3c14" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="gv-halo"><stop offset="0" stop-color="#ffb35c" stop-opacity=".55"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient>
      <linearGradient id="gv-cera" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9a98e"/><stop offset=".4" stop-color="#f1e6d0"/><stop offset=".75" stop-color="#d6c6aa"/><stop offset="1" stop-color="#9d8d73"/></linearGradient>
      <linearGradient id="gv-mesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2416"/><stop offset=".12" stop-color="#24160e"/><stop offset="1" stop-color="#0d0806"/></linearGradient>
      <linearGradient id="gv-noche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2540" stop-opacity=".75"/><stop offset="1" stop-color="#0a0c14" stop-opacity=".55"/></linearGradient>
      <radialGradient id="gv-luna"><stop offset="0" stop-color="#e8dcd0" stop-opacity=".45"/><stop offset="1" stop-color="#e8dcd0" stop-opacity="0"/></radialGradient>
      <linearGradient id="gv-tinta" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0b0a14"/><stop offset=".5" stop-color="#2a2540"/><stop offset="1" stop-color="#0b0a14"/></linearGradient>
    </defs>
    <circle class="luz-vela" cx="100" cy="262" r="330" fill="url(#gv-luz)"/>
    <g>
      <path d="M232 336V150Q232 70 320 34Q408 70 408 150V336Z" fill="url(#gv-noche)" stroke="rgba(201,162,74,.24)" stroke-width="3"/>
      <circle cx="364" cy="94" r="30" fill="url(#gv-luna)"/>
      <circle cx="364" cy="94" r="10" fill="#efe3d6" opacity=".55"/>
      <path d="M320 34V336M232 196H408" stroke="rgba(201,162,74,.2)" stroke-width="2"/>
      <circle cx="320" cy="122" r="26" fill="none" stroke="rgba(201,162,74,.2)" stroke-width="2"/>
    </g>
    <rect x="0" y="466" width="600" height="54" fill="url(#gv-mesa)"/>
    <path d="M0 466 H600" stroke="rgba(255,190,120,.25)" stroke-width="1.5"/>
    ${libro(130, 414, 340, 52, '#4a0c16', 'CÓDIGO CIVIL', 0)}
    ${libro(150, 372, 300, 42, '#1c2a3c', 'DERECHO PENAL', -1.2)}
    ${libro(172, 336, 258, 36, '#2d1d10', 'CONSTITUCIÓN', 1)}
    <g id="vn-calavera" transform="translate(305 229)">${D.calavera()}</g>
    <g id="vn-cuervo" transform="translate(300 147) scale(.92)">${D.cuervo()}</g>
    <g class="vela-g" id="vn-vela">
      <ellipse cx="100" cy="466" rx="40" ry="7" fill="#5b4420"/>
      <path d="M64 462 Q100 452 136 462 L132 468 Q100 474 68 468 Z" fill="#c9a24a"/>
      <rect x="86" y="288" width="28" height="172" rx="4" fill="url(#gv-cera)"/>
      <path d="M86 296 Q90 300 89 318 Q88 330 92 332 Q95 318 95 300 Z" fill="#efe3cd"/>
      <path d="M108 292 Q112 300 111 310 Q110 318 113 320 Q115 310 114 296 Z" fill="#e5d8bf"/>
      <path d="M100 290 V278" stroke="#2a1d14" stroke-width="2.5" stroke-linecap="round"/>
      <circle class="luz-vela" cx="100" cy="258" r="54" fill="url(#gv-halo)"/>
      <path class="llama" d="M100 230C109 246 113 258 108 269C105 277 95 277 92 269C87 258 91 246 100 230Z" fill="url(#gv-llama)"/>
      <path class="humo" d="M100 276C94 262 106 254 99 240C94 230 104 222 100 210" fill="none" stroke="rgba(200,200,210,.6)" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g>
      <path d="M150 470C190 466 230 468 268 472" fill="none" stroke="#21401f" stroke-width="3" stroke-linecap="round"/>
      <path d="M205 468C212 456 226 454 232 460C224 466 214 468 205 468Z" fill="#244a22"/>
      <g transform="translate(150 462)">
        <ellipse cx="0" cy="0" rx="16" ry="12" fill="#5e0716"/>
        <ellipse cx="-5" cy="-3" rx="10" ry="8" fill="#8a0d22" transform="rotate(-20)"/>
        <ellipse cx="5" cy="-2" rx="9" ry="7" fill="#a3122a" transform="rotate(25)"/>
        <path d="M-6 -2C-2 -8 6 -6 5 0C4 4 -2 4 -3 1C-3 -1 0 -2 1 -1" fill="none" stroke="#3a030b" stroke-width="1.6" stroke-linecap="round"/>
      </g>
    </g>
    <g>
      <path d="M528 466 V446 Q528 436 540 434 H552 Q564 436 564 446 V466 Z" fill="url(#gv-tinta)" stroke="#c9a24a" stroke-width="1.5"/>
      <rect x="534" y="428" width="24" height="7" rx="2" fill="#c9a24a"/>
      <path d="M546 432C552 404 566 370 594 322C584 364 572 400 552 434Z" fill="#0d0a14" stroke="rgba(130,120,230,.5)" stroke-width="1"/>
      <path d="M548 434C560 398 574 362 594 322" fill="none" stroke="#cdbd9e" stroke-width="1.2"/>
      <path d="M556 410l10 -6M562 392l11 -7M569 374l10 -7M576 356l9 -6" stroke="rgba(130,120,230,.35)" stroke-width="1"/>
    </g>`;

  const dice = document.getElementById('vanitas-dice');
  let tDice = null;
  const decir = (txt) => {
    dice.textContent = txt; dice.classList.add('visible');
    clearTimeout(tDice); tDice = setTimeout(() => dice.classList.remove('visible'), 4200);
  };
  const turno = (lista) => { let i = -1; return () => { i = (i + 1) % lista.length; return lista[i]; }; };

  // Cuervo
  const cuervo = new D.Cuervo(svg.querySelector('#vn-cuervo .cuervo'));
  (A.cuervos = A.cuervos || []).push({ c: cuervo, activo: () => A.hojaActual === 'prologo' });
  const lineaCuervo = turno(['Crá. Yo estuve ahí esa noche.', 'Nunca más… verás algo tan bonito como ella.', 'Los cuervos recordamos rostros. El de ella, para siempre.']);
  svg.querySelector('#vn-cuervo').addEventListener('click', (e) => { e.stopPropagation(); cuervo.graznar(); A.latido(0.4); decir(lineaCuervo()); });

  // Calavera
  const calavera = svg.querySelector('#vn-calavera .calavera');
  const mandibula = calavera.querySelector('.cal-mandibula');
  const pupilas = calavera.querySelector('.cal-pupilas');
  const lineaCalavera = turno(['Memento mori… pero hoy te ves divina.', 'No me mires así. Yo también estudié leyes.', 'Llevo siglos sonriendo. Ella me enseñó a hacerlo con estilo.', 'Psst… el espejo sabe la respuesta.']);
  let castaneando = false;
  function castanear() {
    if (castaneando) return;
    castaneando = true; calavera.classList.add('despierta');
    const ctx = A.audio.iniciar();
    for (let i = 0; i < 6; i++) {
      setTimeout(() => mandibula.setAttribute('transform', 'translate(0 7)'), i * 130);
      setTimeout(() => mandibula.setAttribute('transform', 'translate(0 0)'), i * 130 + 65);
      if (ctx) {
        const t = ctx.currentTime + i * 0.13 + 0.06;
        const r = A.audio.fuenteRuido(); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = 4;
        const g = ctx.createGain(); g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
        r.connect(bp); bp.connect(g); g.connect(A.audio.bus); r.start(t, Math.random()); r.stop(t + 0.05);
      }
    }
    setTimeout(() => { castaneando = false; calavera.classList.remove('despierta'); }, 1700);
  }
  svg.querySelector('#vn-calavera').addEventListener('click', (e) => { e.stopPropagation(); castanear(); A.latido(0.5); decir(lineaCalavera()); });

  // Vela que nunca se apaga
  const vela = svg.querySelector('#vn-vela');
  let apagada = false;
  vela.addEventListener('click', (e) => {
    e.stopPropagation();
    if (apagada) return;
    apagada = true; vela.classList.add('apagada'); A.audio.soplo();
    setTimeout(() => {
      if (A.relampago) A.relampago(true);
      vela.classList.remove('apagada'); apagada = false;
      decir('La vela nunca se apaga. Nadie sabe por qué.');
    }, 1700);
  });

  // Las pupilas de la calavera siguen el cursor
  let px = 0, py = 0, ox = 0, oy = 0;
  window.addEventListener('pointermove', (e) => {
    if (A.hojaActual !== 'prologo') return;
    const r = calavera.getBoundingClientRect(); if (!r.width) return;
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.45);
    const d = Math.hypot(dx, dy) || 1;
    ox = dx / d * 3.2; oy = dy / d * 2.6;
  }, { passive: true });
  (function mover() {
    if (A.hojaActual === 'prologo') {
      px += (ox - px) * 0.15; py += (oy - py) * 0.15;
      pupilas.setAttribute('transform', `translate(${px.toFixed(2)} ${py.toFixed(2)})`);
    }
    requestAnimationFrame(mover);
  })();

  // Rotador de títulos de la protagonista
  const rot = document.getElementById('rotador');
  const FRASES = ['la más linda del reino', 'artista del terror', 'futura abogada', 'reina del orden', 'alma de metal', 'corazón electrónico', 'amiga de los cuervos', 'coleccionista de calaveras', 'domadora de espinosaurios', 'el misterio mejor guardado'];
  let ri = 0;
  setInterval(() => {
    if (A.hojaActual !== 'prologo') return;
    rot.classList.add('cambio');
    setTimeout(() => { ri = (ri + 1) % FRASES.length; rot.textContent = FRASES[ri]; rot.classList.remove('cambio'); }, 450);
  }, 2700);
})();
