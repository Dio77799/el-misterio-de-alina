/* El misterio de Alina · Capítulo V: el veredicto (mazo, sentencias y registro ordenado) */
(function () {
  'use strict';
  const A = window.Alina;
  const btn = document.getElementById('mazo');
  if (!btn) return;
  const exp = document.getElementById('expediente');
  const fallo = document.getElementById('fallo');
  const lector = document.getElementById('fallo-lector');
  const lista = document.getElementById('registro');
  const pergamino = document.getElementById('pergamino');

  const FALLOS = [
    'Se falla: culpable de ser demasiado linda. Pena: escuchar su disco favorito a todo volumen.',
    'Se declara con lugar la demanda de su sonrisa contra los días grises.',
    'Por unanimidad: su delineado es más preciso que cualquier código procesal.',
    'Sentencia firme: la criatura del río queda bajo su custodia permanente.',
    'Se ordena al desorden abandonar su escritorio de inmediato.',
    'Fallo: su estilo no tiene jurisprudencia. Es el primero de su tipo.',
    'Medida cautelar: queda prohibido dudar de lo increíble que es.',
    'Se admite la prueba: todo lo que pinta tiene alma.',
    'Cosa juzgada: nadie combina mejor lo gótico con lo dulce.',
    'Queda absuelta de todo cargo, menos del de ser hermosa.',
    'Se condena al mal día a retirarse en cuanto ella sonría.',
    'Resolución: su risa tiene efecto inmediato y no admite apelación.',
    'Se declara patrimonio protegido su manera de ordenar las cosas.',
    'El tribunal reconoce que el metal suena mejor cuando ella lo escucha.',
    'Testigo de cargo: un cuervo. Declaró que nunca ha visto un rostro más bonito.',
    'Peritaje de la calavera: sonríe más desde que la conoce.'
  ];
  let n = A.leer('expediente', 0);
  const registro = A.leer('registro', []);
  let bolsa = [];
  const siguiente = () => { if (!bolsa.length) bolsa = A.barajar(FALLOS.length); return FALLOS[bolsa.pop()]; };

  function pintarRegistro() {
    lista.innerHTML = '';
    registro.forEach((r) => {
      const li = document.createElement('li');
      const b = document.createElement('b'); b.textContent = `N.º ${r.n}`;
      li.appendChild(b); li.appendChild(document.createTextNode(r.t));
      lista.appendChild(li);
    });
  }
  pintarRegistro();

  let tecla = null;
  function escribir(t) {
    clearInterval(tecla);
    lector.textContent = t;
    if (A.reducido) { fallo.textContent = t; return; }
    fallo.textContent = '';
    let i = 0;
    tecla = setInterval(() => { fallo.textContent = t.slice(0, ++i); if (i >= t.length) clearInterval(tecla); }, 22);
  }

  btn.addEventListener('click', () => {
    btn.classList.remove('golpe'); void btn.offsetWidth; btn.classList.add('golpe');
    A.audio.iniciar();
    setTimeout(() => {
      A.audio.mazo(); A.latido(0.7);
      pergamino.classList.remove('sacudida'); void pergamino.offsetWidth; pergamino.classList.add('sacudida');
    }, 180);
    n++; A.guardar('expediente', n);
    const num = String(n).padStart(3, '0');
    const texto = siguiente();
    exp.textContent = `Expediente N.º ${num}-2026 · Sentencia firme`;
    escribir(texto);
    registro.push({ n: num, t: texto });
    while (registro.length > 12) registro.shift();
    A.guardar('registro', registro);
    pintarRegistro();
  });
})();
