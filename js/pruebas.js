/* El misterio de Alina · Capítulo I: nueve pruebas tiradas sobre la mesa que hay que poner en orden */
(function () {
  'use strict';
  const A = window.Alina;
  const mesa = document.getElementById('mesa');
  if (!mesa) return;
  const btn = document.getElementById('ordenar');
  const estado = document.getElementById('estado-orden');
  const lecTit = document.getElementById('lectura-tit');
  const lecTxt = document.getElementById('lectura-texto');

  const ICONOS = {
    pincel: '<path d="M46 6l12 12-24 24-9 3 3-9z"/><path d="M40 12l12 12"/><path d="M25 36c-7-1-12 3-13 9-1 5-4 8-8 10 9 3 21 1 25-6 2-4 2-8-1-11"/>',
    balanza: '<path d="M32 8v46M20 56h24M10 18h44"/><circle cx="32" cy="12" r="3"/><path d="M10 18L3 36h14zM54 18l-7 18h14z"/><path d="M3 36a7 7 0 0 0 14 0M47 36a7 7 0 0 0 14 0"/>',
    orden: '<rect x="9" y="9" width="12" height="12" rx="1"/><rect x="26" y="9" width="12" height="12" rx="1"/><rect x="43" y="9" width="12" height="12" rx="1"/><rect x="9" y="26" width="12" height="12" rx="1"/><rect x="26" y="26" width="12" height="12" rx="1"/><rect x="43" y="26" width="12" height="12" rx="1"/><rect x="9" y="43" width="12" height="12" rx="1"/><rect x="26" y="43" width="12" height="12" rx="1"/><rect x="43" y="43" width="12" height="12" rx="1"/>',
    rayo: '<path d="M37 4L13 36h16l-4 24 26-34H35z"/>',
    onda: '<path d="M3 32h9l4-14 6 28 6-36 6 40 6-30 4 12h16"/>',
    cuervo: '<path fill="currentColor" stroke="none" d="M10 46c8-3 12-8 14-15 2-9 9-16 18-16 5 0 9 2 11 6l8 1-8 4c0 9-5 16-12 20l7 12-5 1-7-11c-4 1-8 1-12 0l-3 10-5-1 3-10c-4-1-7-1-9-1z"/>',
    calavera: '<path d="M32 6C18 6 10 16 10 28c0 7 3 12 8 15v7c0 2 2 4 4 4h20c2 0 4-2 4-4v-7c5-3 8-8 8-15C54 16 46 6 32 6z"/><circle cx="23" cy="29" r="5"/><circle cx="41" cy="29" r="5"/><path d="M32 36l-3 6h6z"/><path d="M26 54v-6M32 54v-6M38 54v-6"/>',
    dino: '<use href="#dino" x="2" y="11" width="60" height="42"/>',
    llave: '<circle cx="20" cy="20" r="11"/><circle cx="20" cy="20" r="3.5"/><path d="M28 28l27 27M45 45l6-6M51 51l6-6"/>'
  };
  const PRUEBAS = [
    { num: 'I', titulo: 'La artista', icono: 'pincel', texto: 'Pinta una cara hasta que el miedo se vuelve hermoso. Lo suyo no es maquillaje: es pintura con pulso.' },
    { num: 'II', titulo: 'La jurista', icono: 'balanza', texto: 'Estudia leyes porque sabe que el orden también es una forma de justicia. Futura abogada; presente imbatible.' },
    { num: 'III', titulo: 'El orden', icono: 'orden', texto: 'Cada cosa en su lugar y cada lugar con su motivo. Hasta el caos le pide permiso antes de entrar.' },
    { num: 'IV', titulo: 'El metal', icono: 'rayo', texto: 'Riffs pesados, doble bombo y el volumen donde tiene que estar: arriba.' },
    { num: 'V', titulo: 'La electrónica', icono: 'onda', texto: 'Bajos que se sienten en el pecho y sintetizadores que suenan a neón bajo la lluvia.' },
    { num: 'VI', titulo: 'Las aves', icono: 'cuervo', texto: 'Cuervos, búhos, todo lo que vuela de noche. Los cuervos recuerdan los rostros: el de ella no lo olvidarían nunca.' },
    { num: 'VII', titulo: 'La calavera', icono: 'calavera', texto: 'Le gustan las calaveras porque entiende lo que dicen: la vida es corta y hay que vivirla con estilo.' },
    { num: 'VIII', titulo: 'El espinosaurio', icono: 'dino', texto: 'Su criatura favorita: enorme, única y con vela propia. Nadie igual en todo el Cretácico.' },
    { num: 'IX', titulo: 'El misterio', icono: 'llave', texto: 'Nunca muestra todo de una vez. Por eso cada página con ella da ganas de leer la siguiente.' }
  ];
  const NOTAS = [62, 64, 65, 67, 69, 70, 72, 74, 77];
  const leidas = new Set();

  const cartas = PRUEBAS.map((p, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'carta';
    b.setAttribute('aria-label', `Prueba ${p.num}: ${p.titulo}. Toca para voltearla.`);
    b.innerHTML = `<span class="carta-interior">
        <span class="cara"><span class="carta-num">${p.num}</span><svg class="carta-icono" viewBox="0 0 64 64" aria-hidden="true">${ICONOS[p.icono]}</svg><span class="carta-titulo">${p.titulo}</span></span>
        <span class="dorso"><span class="dorso-num">Prueba ${p.num}</span><span class="dorso-texto">${p.texto}</span></span>
      </span>`;
    b.addEventListener('click', () => {
      const volteada = b.classList.toggle('volteada');
      A.audio.campana(NOTAS[i] + 12, 0);
      if (volteada) {
        leidas.add(i);
        lecTit.textContent = `Prueba ${p.num} · ${p.titulo}`;
        lecTxt.textContent = p.texto;
        if (leidas.size === PRUEBAS.length && ordenada) cerrarCaso();
      }
    });
    mesa.appendChild(b);
    return b;
  });

  let ordenada = false, casoCerrado = false;
  function cerrarCaso() {
    if (casoCerrado) return;
    casoCerrado = true;
    estado.textContent = 'Caso casi resuelto: las nueve pruebas señalan a la misma persona. Falta la prueba definitiva.';
    estado.classList.add('ok');
    A.latido(0.8);
    if (A.relampago) A.relampago(true);
  }
  function desordenar() {
    ordenada = false;
    cartas.forEach((c) => {
      c.style.transitionDelay = '0ms';
      c.style.setProperty('--x', A.azar(-58, 58).toFixed(1) + '%');
      c.style.setProperty('--y', A.azar(-24, 24).toFixed(1) + '%');
      c.style.setProperty('--r', A.azar(-28, 28).toFixed(1) + 'deg');
      c.style.setProperty('--z', String(1 + Math.floor(Math.random() * 9)));
    });
    btn.textContent = 'Poner la evidencia en orden';
    estado.textContent = '9 pruebas fuera de lugar';
    estado.classList.remove('ok');
    casoCerrado = false;
  }
  function ordenar() {
    ordenada = true;
    A.audio.iniciar();
    cartas.forEach((c, i) => {
      c.style.transitionDelay = (i * 110) + 'ms';
      c.style.setProperty('--x', '0%'); c.style.setProperty('--y', '0%'); c.style.setProperty('--r', '0deg'); c.style.setProperty('--z', '1');
      A.audio.campana(NOTAS[i], i * 0.11 + 0.2);
    });
    btn.textContent = 'Desordenar';
    let k = 0;
    const t = setInterval(() => {
      k++;
      if (k < 9) estado.textContent = `${9 - k} ${9 - k === 1 ? 'prueba' : 'pruebas'} fuera de lugar`;
      else {
        clearInterval(t);
        estado.textContent = leidas.size === 9 ? '' : 'Todo en su lugar, como a ella le gusta. Ahora voltéalas.';
        estado.classList.add('ok');
        A.latido(0.6);
        if (leidas.size === 9) cerrarCaso();
      }
    }, 110);
  }
  btn.addEventListener('click', () => (ordenada ? desordenar() : ordenar()));
  desordenar();
})();
