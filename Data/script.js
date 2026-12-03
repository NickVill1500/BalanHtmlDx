/*BALAN v0.7.1.1 - script.js - JavaScript de game.html*/

const audiopartidaref = document.getElementById('audiopartida');
const audioderrotaref = document.getElementById('audioderrota');
const audiovictoriaref = document.getElementById('audiovictoria');
const audiorondacompletaref = document.getElementById('audiorondacompleta');
let temporgover = null;
let temporonda = null;
let volumenfondoronda = null;
const dimensionfx = [
'A', 'K', 'Q', 'J', '10','9', '8', '7', '6', '5','4', '3', '2'];
const valordimensionfx = {
  A: 11,K: 10,Q: 10,J: 10,
  '10': 10,'9': 9,'8': 8,'7': 7,'6': 6,'5': 5,'4': 4,'3': 3,'2': 2};
const aparienciafx = [
  {id: 'espadas',sym: '♠',label: 'Espadas'},
  {id: 'corazones',sym: '♥',label: 'Corazones'},
  {id: 'treboles',sym: '♣',label: 'Tréboles'},
  {id: 'diamantes',sym: '♦',label: 'Diamantes'}
];

/*Baraja completa*/
const mazoentero = aparienciafx.flatMap(suit =>dimensionfx.map(rank => ({
  rank,
  suit: suit.id,
  sym: suit.sym,
  code: `${rank}-${suit.id}`
}))
);

const costomejorafx = 1;
const cartaextrafx = 'Carta Extra';
const descartemejorafx = 'Mascarte';
const jugadamejorafx = 'Guantazo';
const espaciomejorafx = 'Espacio';
const stockmejorafx = 'Nuevo Stock';
const tokensinicialesfx = 4;
const datojugadafx = {
  'Carta Alta': { fichas: 5, multi: 1, aumentoFichas: 10, aumentoMulti: 1 },
  'Par': { fichas: 10, multi: 2, aumentoFichas: 15, aumentoMulti: 1 },
  'Doble Par': { fichas: 20, multi: 2, aumentoFichas: 20, aumentoMulti: 1 },
  'Trío': { fichas: 30, multi: 3, aumentoFichas: 20, aumentoMulti: 2 },
  'Escalera': { fichas: 30, multi: 4, aumentoFichas: 30, aumentoMulti: 3 },
  'Color': { fichas: 35, multi: 4, aumentoFichas: 15, aumentoMulti: 2 },
  'Full': { fichas: 40, multi: 4, aumentoFichas: 25, aumentoMulti: 2 },
  'Póker': { fichas: 60, multi: 7, aumentoFichas: 30, aumentoMulti: 3 },
  'Escalera Color': { fichas: 100, multi: 8, aumentoFichas: 40, aumentoMulti: 4 }
};
let nivelesjugadas = Object.fromEntries(Object.keys(datojugadafx).map(nombre => [nombre, 1]));
let tokens = tokensinicialesfx;
let costoreroll = 1;
let ofertastienda = [];
let mejoraseleccionada = null;
let tiendaocupada = false;
let cartasextrapendientes = 0;
let cartasextraparainicio = 0;
let maxjugadas = 4;
let maxdescartes = 3;
let maxmano = 8;
let stocktienda = 3;
let stockscomprados = 0;
let ofertasstockpendientes = 0;
let victoriasderonda = 0;
let infinitoactivo = false;
let ofertasgratis = new Set();

/*Estado de juego*/ 
let deck = [];
let hand = [];
let discarded = [];
let ordenseleccionado = [];
let mododeorden = 'categoria';
let playing = false;

/*Puntuación acumulada entre niveles y puntaje de este nivel*/ 
let puntajebase = 0;
let puntajepartida = 0;
let puntajetransferido = 0;
let jugadaspartidatotal = 0;
let descartespartidatotal = 0;
let frecuenciajugadapartida = {};
let iniciotiempototalpartida = null;

/*Límites de la ronda*/ 
let jugadasrestantes = 4;
let descartesrestantes = 3;

/*Progresión*/ 
let nivelactual = 1;
let objetivonivel = 300;

/*Mano*/ 
const manomaximafx = 8;
const objetivoinicialfx = 300;
const rondamaximafx = 10;
const hesoyamfx = 'HESOYAM';
let mejorllamahesoyam = '';
let codigovictorialisto = false;

/*Cronómetro continuo de la partida; se pausa entre niveles y al finalizar*/ 
let segundospartida = 0;
let intervalocronometro = null;
let marcatiempocronometro = null;
let historialmusicarondas = [];

/*Elementos de DOM*/
const zonamanoref =
document.getElementById('zonamano');

const zonajugadaref =
document.getElementById('zonajugada');

const panelinformacionref =
document.getElementById('panelinformacion');

const nombrejugadaref =
document.getElementById('nombrejugada');

const niveljugadaref =
document.getElementById('niveljugada');

const rondanivelref =
document.getElementById('rondanivel');

const fichasjugadaref =
document.getElementById('fichasjugada');

const multiplicadorjugadaref =
document.getElementById('multiplicadorjugada');

const resultadopuntajeref =
document.getElementById('resultadopuntaje');

const puntajetotalref =
document.getElementById('puntajetotal');

const puntajeobjetivoref =
document.getElementById('puntajeobjetivo');

const jugadadisponibleref =
document.getElementById('jugadadisponible');

const descartedisponibleref =
document.getElementById('descartedisponible');

const cantidadtokenref =
document.getElementById('cantidadtoken');

const tiempopartidaref =
document.getElementById('tiempopartida');

const cancelarseleccionref =
document.getElementById('cancelarseleccion');

/*Modales*/ 
const ventanabarajaref =
document.getElementById('ventanabaraja');

const contenidobarajaref =
document.getElementById('contenidobaraja');

const panelderrotaref = document.getElementById('panelderrota');
const panelvictoriaref = document.getElementById('panelvictoria');

const zonajuegoref =
document.getElementById('zonajuego');

const panelrondacompletaref =
document.getElementById('panelrondacompleta');

const botoncontinuarref =
document.getElementById('botoncontinuar');

const paneltiendaref = document.getElementById('paneltienda');
const ofertamejoraref = document.getElementById('ofertamejora');
const repetirofertaref = document.getElementById('repetiroferta');
const costerepetirref = document.getElementById('costerepetir');
const compramejoraref = document.getElementById('compramejora');
const costemejoraref = document.getElementById('costemejora');
const descripciontiendaref = document.getElementById('descripciontienda');
const siguienterondaref = document.getElementById('siguienteronda');

/*Utilidades*/ 
function aleatoriofuente(array) {
  const copia = [...array];
  for (
    let i = copia.length - 1;
    i > 0;
    i--)
  {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i],copia[j]] = [copia[j],copia[i]];
  }
  return copia;
}
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
function agregafaltantecarta(code) {
  return mazoentero.find(card => card.code === code) || null;
}

function acumuladopreviopuntaje() {
  return puntajebase + puntajepartida;
}

function calcularnuevobjetivo(nivel = nivelactual, base = puntajebase) {
  return Math.ceil(base + objetivoinicialfx * (1.5 ** (nivel - 1)));
}

function registraresultadotiempo(segundos) {
  const totalmilisegundos = Math.max(0, Math.floor(segundos * 1000));
  const minutos = Math.floor(totalmilisegundos / 60000);
  const restosegundos = Math.floor((totalmilisegundos % 60000) / 1000);
  const milisegundos = totalmilisegundos % 1000;
  return `${String(minutos).padStart(2, '0')}:${String(restosegundos).padStart(2, '0')}.${String(milisegundos).padStart(3, '0')}`;
}

function tiempofuente() {
  if (tiempopartidaref) tiempopartidaref.textContent = `Tiempo: ${registraresultadotiempo(segundospartida)}`;
}

function iniciatiempo() {
  if (intervalocronometro !== null) return;
  marcatiempocronometro = performance.now();
  intervalocronometro = setInterval(() => {
    const ahora = performance.now();
    segundospartida += (ahora - marcatiempocronometro) / 1000;
    marcatiempocronometro = ahora;
    tiempofuente();
  }, 33);
}

function detienetiempo() {
  if (intervalocronometro === null) return;
  segundospartida += (performance.now() - marcatiempocronometro) / 1000;
  clearInterval(intervalocronometro);
  intervalocronometro = null;
  marcatiempocronometro = null;
  tiempofuente();
}

function tiempototalpartida() {
  if (iniciotiempototalpartida === null) return segundospartida;
  return (performance.now() - iniciotiempototalpartida) / 1000;
}

function jugadamasusada() {
  const frecuencias = Object.entries(frecuenciajugadapartida);
  if (frecuencias.length === 0) return '—';
  const [nombre, cantidad] = frecuencias.reduce((mayor, actual) => actual[1] > mayor[1] ? actual : mayor);
  return `${nombre} (${cantidad})`;
}

function musicaronda() {
  if (!audiopartidaref) return;
  detenermusicacierreonda(true);
  const pistasdisponibles = ['mgame1', 'mgame2', 'mgame3', 'mgame4'];
  let pista;
  if (nivelactual === 1) {
    historialmusicarondas = [];
    pista = 'mgame1';
  } else {
    const ultimasdos = new Set(historialmusicarondas.slice(-2));
    const candidatas = pistasdisponibles.filter(nombre => !ultimasdos.has(nombre));
    pista = candidatas[Math.floor(Math.random() * candidatas.length)];
  }
  historialmusicarondas.push(pista);
  historialmusicarondas = historialmusicarondas.slice(-2);
  audiopartidaref.pause();
  audiopartidaref.src = `Music/${pista}.mp3`;
  audiopartidaref.load();
  const volumenguardado = localStorage.getItem('volumencontrol') ?? localStorage.getItem('volSlider');
  audiopartidaref.volume = volumenguardado !== null ? Number(volumenguardado) / 100 : 0.5;
  audiopartidaref.play().catch(() => {
    console.log(`No se pudo iniciar ${pista}.mp3; comprueba que esté en Data/Music.`);
  });
}

function cambiarvolumenfondoronda(destino, duracion = 900) {
  if (!audiopartidaref) return;
  if (temporonda !== null) {
    clearInterval(temporonda);
    temporonda = null;
  }
  const inicio = audiopartidaref.volume;
  const momentoinicio = performance.now();
  temporonda = setInterval(() => {
    const progreso = Math.min(1, (performance.now() - momentoinicio) / duracion);
    audiopartidaref.volume = inicio + (destino - inicio) * progreso;
    if (progreso >= 1) {
      clearInterval(temporonda);
      temporonda = null;
    }
  }, 30);
}

function musicacierreonda() {
  if (!audiorondacompletaref || !audiopartidaref) return;
  detenermusicacierreonda(true);
  volumenfondoronda = audiopartidaref.volume;
  const volumenguardado = localStorage.getItem('volumencontrol') ?? localStorage.getItem('volSlider');
  audiorondacompletaref.volume = volumenguardado !== null ? Number(volumenguardado) / 100 : 0.5;
  audiorondacompletaref.loop = false;
  audiorondacompletaref.src = 'Music/mvictory2.mp3';
  audiorondacompletaref.currentTime = 0;
  audiorondacompletaref.load();
  cambiarvolumenfondoronda(volumenfondoronda * 0.25);
  audiorondacompletaref.play().catch(() => {
    console.log('No se pudo iniciar mvictory2.mp3; comprueba que esté en Data/Music.');
    detenermusicacierreonda();
  });
}

function detenermusicacierreonda(inmediato = false) {
  if (temporonda !== null) {
    clearInterval(temporonda);
    temporonda = null;
  }
  if (audiorondacompletaref) {
    audiorondacompletaref.pause();
    audiorondacompletaref.currentTime = 0;
  }
  if (volumenfondoronda !== null && audiopartidaref) {
    if (inmediato) audiopartidaref.volume = volumenfondoronda;
    else cambiarvolumenfondoronda(volumenfondoronda);
  }
  volumenfondoronda = null;
}

audiorondacompletaref?.addEventListener('ended', detenermusicacierreonda);

function musicagover() {
  if (!audiopartidaref || !audioderrotaref) return;
  detenermusicacierreonda();
  detenermusicavictoria();
  reiniciamusicagover();
  audiopartidaref.pause();
  audioderrotaref.loop = false;
  audioderrotaref.src = 'Music/mgover.mp3';
  audioderrotaref.currentTime = 0;
  audioderrotaref.load();
  audioderrotaref.play().catch(() => {
    console.log('No se pudo iniciar mgover.mp3; comprueba que esté en Data/Music.');
  });
}

function musicavictoria() {
  if (!audiovictoriaref) return;
  detenermusicacierreonda();
  reiniciamusicagover();
  audiopartidaref?.pause();
  if (audiopartidaref) audiopartidaref.currentTime = 0;
  audiovictoriaref.pause();
  audiovictoriaref.loop = false;
  audiovictoriaref.src = 'Music/mvictory.mp3';
  audiovictoriaref.currentTime = 0;
  const volumenguardado = localStorage.getItem('volumencontrol') ?? localStorage.getItem('volSlider');
  audiovictoriaref.volume = volumenguardado !== null ? Number(volumenguardado) / 100 : 0.5;
  audiovictoriaref.load();
  audiovictoriaref.play().catch(() => {
    console.log('No se pudo iniciar mvictory.mp3; comprueba que esté en Data/Music.');
  });
}

function detenermusicavictoria() {
  if (!audiovictoriaref) return;
  audiovictoriaref.pause();
  audiovictoriaref.currentTime = 0;
}

function reiniciamusicagover() {
  if (temporgover !== null) {
    clearTimeout(temporgover);
    temporgover = null;
  }
  if (window.detenerAvivaPastoral) window.detenerAvivaPastoral();
  if (audioderrotaref) {
    audioderrotaref.pause();
    audioderrotaref.currentTime = 0;
  }
}

audioderrotaref?.addEventListener('ended', () => {
  if (panelderrotaref.hidden) return;
  temporgover = setTimeout(() => {
    if (!panelderrotaref.hidden && window.iniciarAvivaPastoral) {
      window.iniciarAvivaPastoral().catch(error => {
        console.error('No se pudo iniciar Aviva Pastoral:', error);
      });
    }
  }, 60_000);
});

const interactuarpastoralaudio = () => window.prepararAvivaPastoral?.();
window.addEventListener('pointerdown', interactuarpastoralaudio, { once: true });
window.addEventListener('keydown', interactuarpastoralaudio, { once: true });

/*Inicio y Reinicio de Ronda*/ 
function start() {
  reiniciamusicagover();
  detenermusicavictoria();
  if (iniciotiempototalpartida === null) iniciotiempototalpartida = performance.now();
  mejorllamahesoyam = '';
  codigovictorialisto = false;
  document.body.classList.remove('game-over-state');
  playing = false;
  zonajuegoref.hidden = false;
  panelrondacompletaref.hidden = true;
  panelderrotaref.hidden = true;
  panelvictoriaref.hidden = true;
  deck = aleatoriofuente(mazoentero);
  hand = [];
  discarded = [];
  ordenseleccionado = [];
  const cartasextradeestaronda = cartasextraparainicio;
  cartasextraparainicio = 0;
  puntajepartida = 0;
  detienetiempo();
  zonajugadaref.innerHTML = '';
  resultadopuntajeref.textContent = '';
  resultadopuntajeref.style.opacity = '0';
  limpiarjugadapanel();
  revisacartamano();
  for (let i = 0; i < cartasextradeestaronda; i++) {
    const cartaextra = agregacartamano();
    if (!cartaextra) break;
    hand.push(cartaextra);
  }
  acumuladototalpuntaje();
  muestraronda();
  muestracantidadaccion();
  muestracantidadtoken();
  muestrainformacion();
  ingresacartafuente();
  muestrajugadapanel();
  tiempofuente();
  iniciatiempo();
  musicaronda();
}

/*Reponer Mano*/
function revisacartamano() {
  while (hand.length < maxmano && deck.length > 0) {
    hand.push(agregacartamano());
  }
}

function agregacartamano() {
  return deck.length > 0 ? deck.shift() : null;
}

/*Actualización de Interfaz*/ 
function acumuladototalpuntaje() {
  puntajetotalref.textContent = String(acumuladopreviopuntaje());
}
function muestraronda() {
  rondanivelref.textContent = String(nivelactual);
  puntajeobjetivoref.textContent = `Objetivo: ${objetivonivel}`;
  document.getElementById('limiterondas').textContent = infinitoactivo ? '/∞' : '/10';
}
function muestracantidadaccion(previsualizacion = null) {
  jugadadisponibleref.textContent = String(jugadasrestantes) + (previsualizacion === jugadamejorafx ? '+1' : '');
  descartedisponibleref.textContent = String(descartesrestantes) + (previsualizacion === descartemejorafx ? '+1' : previsualizacion === jugadamejorafx ? '-2' : '');
}
function muestracantidadtoken() {
  if (cantidadtokenref) cantidadtokenref.textContent = String(tokens);
}
function muestrainformacion() {
  panelinformacionref.textContent = `Seleccionadas: ${ordenseleccionado.length} / 5 • ` + 
  `Mazo: ${deck.length} • ` + 
  `Descartadas: ${discarded.length} • ` + 
  `Mano: ${hand.length}/${maxmano}`;
}

/*Orden*/ 
function cambiaordenacarta(cards) {
  const dimensiondeindex = rank => dimensionfx.indexOf(rank);
  const suitindex = suit => aparienciafx.findIndex(item => item.id === suit);
  return [...cards].sort((a, b) => {
    if (mododeorden === 'categoria') {
      return (dimensiondeindex(a.rank) - dimensiondeindex(b.rank)) || (suitindex(a.suit) - suitindex(b.suit));}
      return (suitindex(a.suit) - suitindex(b.suit)) || (dimensiondeindex(a.rank) - dimensiondeindex(b.rank));
    });
}
/*Renderizado de Mano*/ 
function ingresacartafuente() {
  zonamanoref.innerHTML = '';
  const ordered = cambiaordenacarta(hand);
  const fragment = document.createDocumentFragment();
  for (const card of ordered) {
    const element = document.createElement('div');
    element.className = `card ${card.suit}`;
    element.dataset.code = card.code;
    element.innerHTML = `<div>${card.rank}</div> <div class="suit">${card.sym}</div> <div>${card.rank}</div>`;
    const indiceorden = ordenseleccionado.indexOf(card.code);
    if (indiceorden !== -1) {
      element.classList.add('selected');
      const badge = document.createElement('div');
      badge.className = 'order-badge';
      badge.textContent = String(indiceorden + 1);
      element.appendChild(badge);
    }
    if (!playing) {
      element.onclick = () => seleccionacartafuente(card.code);
    }
    fragment.appendChild(element);
  }
  zonamanoref.appendChild(fragment);
  agregajuegoestilo();
}

/*Selección*/
function seleccionacartafuente(code) {
  if (playing) {
    return;
  }
const index = ordenseleccionado.indexOf(code);
if (index !== -1) {
  ordenseleccionado.splice(index, 1);
}
else
{
if (ordenseleccionado.length >= 5) {
  return;
}
ordenseleccionado.push(code);
}
ingresacartafuente();
muestrainformacion();
muestrajugadapanel();
}
cancelarseleccionref.onclick = () => {
  if (playing) {
    return;
  }
  ordenseleccionado = [];
  ingresacartafuente();
  muestrainformacion();
  muestrajugadapanel();
};
/*boton +carta*/ 
document.getElementById('agregacarta').onclick=()=>{
  if (playing || deck.length === 0 || hand.length >= maxmano) return;
  hand.push(agregacartamano());
  ingresacartafuente();
  muestrainformacion();
  muestrajugadapanel();
};

/*Boton Ordenar*/ 
document.getElementById('botonordenar').onclick = () => {
  if (playing) {
    return;
  }
  mododeorden = mododeorden === 'categoria' ? 'palo': 'categoria';
  document.getElementById('botonordenar').textContent = mododeorden === 'categoria' ? 'Categoria' : 'Palo';
  ingresacartafuente();
};

/*Modal de la Baraja*/ 
document.getElementById('botonbaraja').onclick = () => {
  detienetiempo();
  muestrabaraja('actual');
};
document.getElementById('cerrarbaraja').onclick = () => {
  ventanabarajaref.classList.remove('open');
  ventanabarajaref.setAttribute('aria-hidden', 'true');
  iniciatiempo();
};
document.getElementById('vistaactual').onclick = () => {
  muestracartasbaraja('actual');
};
document.getElementById('vistacompleta').onclick = () => {
  muestracartasbaraja('full');
};
function muestrabaraja(mode) {
  ventanabarajaref.classList.add('open');
  ventanabarajaref.setAttribute('aria-hidden', 'false');
  muestracartasbaraja(mode);
}
function muestracartasbaraja(mode) {
  contenidobarajaref.innerHTML = '';
  document.getElementById('vistaactual').classList.toggle('deck-view-active', mode === 'actual');
  document.getElementById('vistaactual').setAttribute('aria-pressed', String(mode === 'actual'));
  document.getElementById('vistacompleta').classList.toggle('deck-view-active', mode === 'full');
  document.getElementById('vistacompleta').setAttribute('aria-pressed', String(mode === 'full'));
  for (const suit of aparienciafx) {
    const row = document.createElement('div');
    row.className = 'deck-row';
    const label = document.createElement('div');
    label.className = `deck-suit-label ${suit.id}`;
    label.textContent = suit.label;
    row.appendChild(label);
    const cards = document.createElement('div');
    cards.className = 'deck-cards';
    for (const rank of dimensionfx) {
      const code = `${rank}-${suit.id}`;
      const card = document.createElement('div');
      card.className = `deck-card ${suit.id}`;
      card.setAttribute('aria-label', `${rank} de ${suit.label}`);
      card.innerHTML = `<span class="deck-card-rank">${rank}</span><span class="deck-card-suit">${suit.sym}</span><span class="deck-card-rank">${rank}</span>`;
      if (mode === 'actual') {
        if (hand.some(item => item.code === code)) {
          card.classList.add('in-hand');
        } else if (discarded.some(item => item.code === code)) {
          card.classList.add('discarded');
        }
      }
      cards.appendChild(card);
    }
    row.appendChild(cards);
    contenidobarajaref.appendChild(row);
  }
}

/*Panel de la Jugada*/ 
function limpiarjugadapanel() {
  nombrejugadaref.textContent = '';
  niveljugadaref.textContent = '';
  fichasjugadaref.textContent = '';
  multiplicadorjugadaref.textContent = '';
}
function muestrajugadapanel() {
  if (ordenseleccionado.length === 0) {
    limpiarjugadapanel();
    return;
  }
  const seleccion = ordenseleccionado.map(code => hand.find(card => card.code === code)).filter(Boolean);
  const resultado = detectajugadapanel(seleccion);
  nombrejugadaref.textContent = resultado.name || '';
  niveljugadaref.textContent = resultado.level || '';
  fichasjugadaref.textContent = resultado.value || '';
  multiplicadorjugadaref.textContent = resultado.multi || '';
}

function calculavalorjugada(nombre) {
  const datos = datojugadafx[nombre];
  if (!datos) return null;
  const nivel = nivelesjugadas[nombre] || 1;
  return {
    nivel,
    fichas: datos.fichas + (nivel - 1) * datos.aumentoFichas,
    multi: datos.multi + (nivel - 1) * datos.aumentoMulti,
    aumentoFichas: datos.aumentoFichas,
    aumentoMulti: datos.aumentoMulti
  };
}

function actualizacostererol() {
  costerepetirref.innerHTML = `Coste: <span class="t-amarillo">$${costoreroll}</span>`;
  repetirofertaref.disabled = tiendaocupada || tokens < costoreroll;
}

function disponiblecompraboton() {
  const coste = costedemejora(mejoraseleccionada);
  costemejoraref.innerHTML = mejoraseleccionada
    ? `Coste: <span class="t-amarillo">${coste.texto}</span>`
    : 'Coste:';
  compramejoraref.disabled = tiendaocupada || !mejoraseleccionada || !puedecomprarmejora(mejoraseleccionada);
}

function costedemejora(nombre) {
  if (ofertasgratis.has(nombre)) return { tipo: 'gratis', valor: 0, texto: 'Gratis' };
  if (nombre === descartemejorafx) return { tipo: 'tokens', valor: 2, texto: '$2 Tokens' };
  if (nombre === jugadamejorafx) return { tipo: 'descartes', valor: 2, texto: '2 Descartes' };
  if (nombre === espaciomejorafx) return { tipo: 'jugadas', valor: 1, texto: '1 Jugada' };
  if (nombre === stockmejorafx) return { tipo: 'tokens', valor: 5 * (stockscomprados + 1), texto: `$${5 * (stockscomprados + 1)} Tokens` };
  return { tipo: 'tokens', valor: costomejorafx, texto: `$${costomejorafx} Token` };
}

function puedecomprarmejora(nombre) {
  const coste = costedemejora(nombre);
  if (coste.tipo === 'gratis') return true;
  if (coste.tipo === 'tokens') return tokens >= coste.valor;
  if (coste.tipo === 'descartes') return descartesrestantes >= coste.valor;
  return jugadasrestantes >= coste.valor;
}

function muestracuadrocompra(nombre) {
  mejoraseleccionada = nombre;
  if ([descartemejorafx, jugadamejorafx, espaciomejorafx, stockmejorafx, cartaextrafx].includes(nombre)) {
    limpiarjugadapanel();
    if (nombre === descartemejorafx) descripciontiendaref.textContent = 'Aumenta permanentemente los descartes por ronda hasta 5.';
    else if (nombre === jugadamejorafx) descripciontiendaref.textContent = 'Aumenta permanentemente las jugadas por ronda hasta 6.';
    else if (nombre === espaciomejorafx) descripciontiendaref.textContent = 'Aumenta permanentemente los espacios de mano, sin límite.';
    else if (nombre === stockmejorafx) descripciontiendaref.textContent = 'Aumenta las mejoras disponibles por actualización de tienda.';
    else descripciontiendaref.textContent = 'Añade una carta extra a la mano al inicio de la ronda.';
    muestracantidadaccion(nombre);
  } else if (nombre === cartaextrafx) {
    nombrejugadaref.textContent = cartaextrafx;
    niveljugadaref.textContent = '—';
    fichasjugadaref.textContent = '+1 carta';
    multiplicadorjugadaref.textContent = '—';
    descripciontiendaref.textContent = `Añade una carta extra a la mano al inicio de la ronda (Es acumulable)`;
  } else {
    const valores = calculavalorjugada(nombre);
    if (!valores) return;
    nombrejugadaref.textContent = nombre;
    niveljugadaref.textContent = `${valores.nivel} + 1`;
    fichasjugadaref.textContent = `${valores.fichas} + ${valores.aumentoFichas}`;
    multiplicadorjugadaref.textContent = `${valores.multi} + ${valores.aumentoMulti}`;
    descripciontiendaref.textContent = `Sube ${nombre} del nivel ${valores.nivel} al ${valores.nivel + 1}. Fichas: ${valores.fichas} + ${valores.aumentoFichas}. Multi: ${valores.multi} + ${valores.aumentoMulti}.`;
  }
  ofertamejoraref.querySelectorAll('.upgrade-card').forEach(card => {
    const seleccionado = card.dataset.handName === nombre;
    card.classList.toggle('selected', seleccionado);
    card.setAttribute('aria-pressed', String(seleccionado));
  });
  muestracantidadaccion([descartemejorafx, jugadamejorafx].includes(nombre) ? nombre : null);
  disponiblecompraboton();
}

function muestramejorastienda() {
  ofertamejoraref.replaceChildren();
  if (ofertastienda.length === 0) {
    const mensaje = document.createElement('p');
    mensaje.className = 'upgrade-offers-empty';
    mensaje.textContent = 'Vacio, puedes actualizar la tienda o continuar a la ronda siguiente';
    ofertamejoraref.appendChild(mensaje);
  }
  ofertastienda.forEach(nombre => {
    const carta = document.createElement('button');
    const escartaextra = nombre === cartaextrafx;
    const simbolo = escartaextra ? '+' : '↑';
    carta.type = 'button';
    carta.className = `upgrade-card${nombre === stockmejorafx ? ' upgrade-card-stock' : ''}${nombre === mejoraseleccionada ? ' selected' : ''}`;
    carta.dataset.handName = nombre;
    carta.setAttribute('aria-pressed', String(nombre === mejoraseleccionada));
    carta.setAttribute('aria-label', nombre === stockmejorafx ? 'Nuevo Stock' : escartaextra ? 'Carta extra en la mano para siguiente ronda' : `Subir Nivel a ${nombre}`);
    carta.innerHTML = nombre === stockmejorafx ? '<span class="upgrade-card-stock-plus">+</span>' : `<span class="upgrade-card-symbol">${simbolo}</span><span class="upgrade-card-name">${nombre}</span><span class="upgrade-card-symbol upgrade-card-symbol-bottom">${simbolo}</span>`;
    carta.addEventListener('click', () => {
      if (tiendaocupada) return;
      if (mejoraseleccionada === nombre) {
        mejoraseleccionada = null;
        nombrejugadaref.textContent = '';
        niveljugadaref.textContent = '';
        fichasjugadaref.textContent = '';
        multiplicadorjugadaref.textContent = '';
        descripciontiendaref.textContent = 'Selecciona un mejorador para saber sus estadisticas de mejora';
        ofertamejoraref.querySelectorAll('.upgrade-card').forEach(oferta => {
          oferta.classList.remove('selected');
          oferta.setAttribute('aria-pressed', 'false');
        });
        muestracantidadaccion();
        disponiblecompraboton();
        return;
      }
      muestracuadrocompra(nombre);
    });
    ofertamejoraref.appendChild(carta);
  });
  agregajuegoestilo();
  actualizacostererol();
  disponiblecompraboton();
}

function agregamejorastienda() {
  const pool = [...Object.keys(datojugadafx), cartaextrafx];
  if (maxdescartes < 5) pool.push(descartemejorafx);
  if (maxjugadas < 6) pool.push(jugadamejorafx);
  pool.push(espaciomejorafx);
  ofertastienda = aleatoriofuente(pool).slice(0, stocktienda);
  if (stockscomprados < 2 && ofertasstockpendientes > 0) ofertastienda.push(stockmejorafx);
  mejoraseleccionada = null;
  descripciontiendaref.textContent = 'Selecciona un mejorador para saber sus estadisticas de mejora';
  nombrejugadaref.textContent = '';
  niveljugadaref.textContent = '';
  fichasjugadaref.textContent = '';
  multiplicadorjugadaref.textContent = '';
  muestramejorastienda();
}

async function inflacionindec(elemento, valorInicial, aumento) {
  elemento.textContent = String(valorInicial);
  await delay(220);
  for (let valor = valorInicial + 1; valor <= valorInicial + aumento; valor++) {
    elemento.textContent = String(valor);
    await delay(55);
  }
}

async function cierraventatienda() {
  if (tiendaocupada || !mejoraseleccionada || !puedecomprarmejora(mejoraseleccionada)) return;
  const nombre = mejoraseleccionada;
  const coste = costedemejora(nombre);
  const reemplazastock = nombre === stockmejorafx;
  const escartaextra = nombre === cartaextrafx;
  const valoresanteriores = escartaextra ? null : calculavalorjugada(nombre);
  if (!escartaextra && ![descartemejorafx, jugadamejorafx, espaciomejorafx, stockmejorafx].includes(nombre) && !valoresanteriores) return;

  tiendaocupada = true;
  if (coste.tipo === 'tokens') tokens -= coste.valor;
  if (coste.tipo === 'descartes') descartesrestantes -= coste.valor;
  if (coste.tipo === 'jugadas') jugadasrestantes -= coste.valor;
  muestracantidadtoken();
  actualizacostererol();
  disponiblecompraboton();
  siguienterondaref.disabled = true;

  if (nombre === descartemejorafx) { maxdescartes = Math.min(5, maxdescartes + 1); descartesrestantes++; }
  else if (nombre === jugadamejorafx) { maxjugadas = Math.min(6, maxjugadas + 1); jugadasrestantes++; }
  else if (nombre === espaciomejorafx) maxmano++;
  else if (nombre === stockmejorafx) {
    stocktienda = Math.min(5, stocktienda + 1);
    stockscomprados++;
    ofertasstockpendientes--;
    {
      const poolgratis = [...Object.keys(datojugadafx), cartaextrafx].filter(opcion => !ofertastienda.includes(opcion));
      if (poolgratis.length) {
        const gratis = aleatoriofuente(poolgratis)[0];
        ofertastienda.push(gratis);
        ofertasgratis.add(gratis);
      }
    }
  }
  else if (escartaextra) {
    cartasextrapendientes++;
    descripciontiendaref.textContent = `Carta Extra comprada, en la siguiente ronda, recibiras ${cartasextrapendientes} cartas en tu mano.`;
    await delay(300);
  } else {
    await inflacionindec(fichasjugadaref, valoresanteriores.fichas, valoresanteriores.aumentoFichas);
    await inflacionindec(multiplicadorjugadaref, valoresanteriores.multi, valoresanteriores.aumentoMulti);
    niveljugadaref.textContent = String(valoresanteriores.nivel);
    await delay(220);
    nivelesjugadas[nombre] = valoresanteriores.nivel + 1;
    niveljugadaref.textContent = String(nivelesjugadas[nombre]);
    nombrejugadaref.textContent = nombre;
  }

  ofertastienda = ofertastienda.filter(oferta => oferta !== nombre);
  ofertasgratis.delete(nombre);
  if (nombre === stockmejorafx && ofertasstockpendientes > 0 && stockscomprados < 2) ofertastienda.push(stockmejorafx);
  mejoraseleccionada = null;
  muestracantidadaccion();
  if (!escartaextra && !reemplazastock && ![descartemejorafx, jugadamejorafx, espaciomejorafx].includes(nombre)) descripciontiendaref.textContent = `Has mejorado la Jugada de ${nombre}. Elige otra jugada para mejorar, actualizar tienda o continuar a la siguiente ronda`;
  tiendaocupada = false;
  siguienterondaref.disabled = false;
  muestramejorastienda();
}

function abrirtiendafuente() {
  panelrondacompletaref.hidden = true;
  paneltiendaref.hidden = false;
  agregamejorastienda();
}

function abrirsiguienteronda() {
  paneltiendaref.hidden = true;
  zonajuegoref.hidden = false;
  puntajebase = puntajetransferido;
  cartasextraparainicio = cartasextrapendientes;
  cartasextrapendientes = 0;
  nivelactual++;
  objetivonivel = calcularnuevobjetivo();
  jugadasrestantes = maxjugadas;
  descartesrestantes = maxdescartes;
  start();
}

repetirofertaref.addEventListener('click', () => {
  if (tiendaocupada || tokens < costoreroll) return;
  tokens -= costoreroll;
  costoreroll++;
  muestracantidadtoken();
  agregamejorastienda();
});
compramejoraref.addEventListener('click', cierraventatienda);
siguienterondaref.addEventListener('click', () => {
  if (!tiendaocupada) abrirsiguienteronda();
});

// Descartar
document.getElementById('ejecutadescarte').onclick = async () => {
  if (playing) {
    return;
  }
  if (descartesrestantes <= 0) {
    return;
  }
  if (ordenseleccionado.length===0) {
    return;
  }
  playing=true;
  descartesrestantes--;
  descartespartidatotal++;
  muestracantidadaccion();
  const paradescartar=[...ordenseleccionado];
  ordenseleccionado=[];
  for (const code of paradescartar) {
    await delay(200);
    const index=hand.findIndex( card=> card.code === code);
    if (index !== -1) {
      const card = hand.splice(index, 1)[0];
      discarded.push(card);
      ingresacartafuente();
      muestrainformacion();
    }
  }
  revisacartamano();
  ingresacartafuente();
  muestrainformacion();
  muestrajugadapanel();
  playing = false;
  cancelarseleccionref.click();
};

/*Jugar*/
document.getElementById('ejecutajugada').onclick = async () => {
  if (playing) {
    return;
  }
  if (jugadasrestantes <= 0) {
    return;
  }
  if (ordenseleccionado.length === 0) {
    if (codigovictorialisto && localStorage.getItem('controlesHabilitados') === 'false') {
      codigovictorialisto = false;
      mejorllamahesoyam = '';
      jugadasrestantes--;
      jugadaspartidatotal++;
      muestracantidadaccion();
      puntajepartida += Math.max(0, objetivonivel - acumuladopreviopuntaje());
      acumuladototalpuntaje();
      abrirondacompletada();
    }
    return;
  }
  codigovictorialisto = false;
  mejorllamahesoyam = '';
  playing = true;
  /*Se descuenta una jugada porque la jugada efectivamente comienza*/ 
  jugadasrestantes--;
  jugadaspartidatotal++;
  muestracantidadaccion();
  const playedcards = [];
  zonajugadaref.innerHTML = '';
  const ordenparajugar = [...ordenseleccionado];
  /*Sacar cartas de la mano*/ 
  for (const code of ordenparajugar) {const index = hand.findIndex(card => card.code === code);
  if (index === -1) {
    continue;
  }
  const card = hand.splice(index, 1)[0];
  const elementocarta = zonamanoref.querySelector(`[data-code="${code}"]`);
  if (elementocarta) {
    elementocarta.remove();
  }
  await delay(100);
  const playedelement = document.createElement('div');
  playedelement.className = `card ${card.suit}`;
  playedelement.dataset.code = card.code;
  playedelement.innerHTML = `<div>${card.rank}</div> <div class="suit">${card.sym}</div> <div>${card.rank}</div>`;
  zonajugadaref.appendChild(playedelement);
  agregajuegoestilo();
  playedcards.push(card);
  await delay(100);
  }
  ordenseleccionado = [];
  ingresacartafuente();
  muestrainformacion();

  /*Detectar jugada*/ 
  const resultado = detectajugadapanel(playedcards);
  if (resultado.name && resultado.name !== 'Ninguna') {
    frecuenciajugadapartida[resultado.name] = (frecuenciajugadapartida[resultado.name] || 0) + 1;
  }
  const cvs = resultado.cvs;
  const valorbase = resultado.value || 0;
  const multiplicador = resultado.multi || 1;
  nombrejugadaref.textContent = resultado.name || '';
  niveljugadaref.textContent = resultado.level || 1;
  multiplicadorjugadaref.textContent = String(multiplicador);
  let valoractual = valorbase;
  fichasjugadaref.textContent = String(valoractual);

  /*Contar cartas*/ 
  for (const card of playedcards) {
    await delay(200);
    if (cvs.has(card.code)) {
      valoractual += valordimensionfx[card.rank] || 0;
      fichasjugadaref.textContent = String(valoractual);
    }
  }

  /*Resultado final*/ 
  const resultadofinal = valoractual * multiplicador;
  puntajepartida += resultadofinal;
  acumuladototalpuntaje();
  resultadopuntajeref.textContent = String(resultadofinal);
  resultadopuntajeref.style.opacity = '1';
  await delay(500);
  resultadopuntajeref.style.opacity = '0';

  /*Mandar cartas al descarte*/ 
  const nodes = Array.from(zonajugadaref.children);
  for (const node of nodes) {
    await delay(200);
    const code = node.dataset.code;
    node.remove();
    const card = playedcards.find(item => item.code === code);
    if (card) {
      discarded.push(card);
    }
  }

  /*Reponer mano*/ 
  revisacartamano();
  ordenseleccionado = [];
  ingresacartafuente();
  muestrainformacion();
  muestrajugadapanel();
  muestracantidadaccion();
  /*Liberar el juego*/ 
  playing = false;
  cancelarseleccionref.click();
  /*Comprobar resultado de la ronda*/ 
  if (acumuladopreviopuntaje() >= objetivonivel) {
    abrirondacompletada();
    return;
  }
  if (jugadasrestantes <= 0) {
    abrirgover();
    return;
  }
};

/*Detector de jugadas*/ 
function detectajugadapanel(sel) {
  if (sel.length === 0) {
    return {
      name: 'Ninguna',
      level: 1,
      value: 0,
      multi: 1,
      cvs: new Set()
    };
  }
  const counts = {};
  sel.forEach(card => {
    counts[card.rank] = (counts[card.rank] || 0) + 1;
  });
  const values = Object.values(counts);
  const mismopalo = sel.length > 0 && sel.every(card => card.suit === sel[0].suit);
  const conjuntoindices = new Set(sel.map(card => dimensionfx.indexOf(card.rank)));
  /*Escaleras*/ 
  function detectasecuenciajugada(set) {
    if (set.size < sel.length) {
      return false;
    }
    for (let start = 0; start < 13; start++) {
      let valid = true;
      for (
        let i = 0; i < sel.length; i++) {const position = (start + i) % 13;
        if (!set.has(position)) {
          valid = false;
          break;
        }
      }
      if (valid) {
        return true;
      }
    }
    return false;
  }
  const haysecuencia = detectasecuenciajugada(conjuntoindices);
  let name = '';
  let level = 1;
  let value = 0;
  let multi = 1;
  const cvs = new Set();
  /*Escalera Color*/ 
  if (sel.length === 5 && mismopalo && haysecuencia) {
    name = 'Escalera Color';
    value = 100;
    multi = 8;
    sel.forEach(card => cvs.add(card.code));
  }
  /*Escalera*/ 
  else if (sel.length === 5 && haysecuencia) {
    name = 'Escalera';
    value = 30;
    multi = 4;
    sel.forEach(card => cvs.add(card.code));
  }
  /*Color*/ 
  else if (sel.length === 5 && mismopalo) {
    name = 'Color';
    value = 35;
    multi = 4;
    sel.forEach(card => cvs.add(card.code));
  }
  /*Poker*/ 
  else if (values.includes(4)) {
    name = 'Póker';
    value = 60;
    multi = 7;
    const rangopoker = Object.keys(counts).find(rank => counts[rank] === 4);
    sel.forEach(card => {
      if (card.rank === rangopoker) {
        cvs.add(card.code);
      }
    });
  }
  /*Full*/
  else if (values.includes(3) && values.includes(2)) {
    name = 'Full';
    value = 40;
    multi = 4;
    sel.forEach(card => cvs.add(card.code));
  }
  /*Trio*/
  else if (values.includes(3)) {
    name = 'Trío';
    value = 30;
    multi = 3;
    const triorank = Object.keys(counts).find(rank => counts[rank] === 3);
    sel.forEach(card => {
      if (card.rank === triorank) {
        cvs.add(card.code);
      }
    });
  }
  /*Doble Par*/
  else if (values.filter(value => value === 2).length === 2) {
    name = 'Doble Par';
    value = 20;
    multi = 2;
    sel.forEach(card => {
      if (
        counts[card.rank] === 2) {
        cvs.add(card.code);
      }
    });
  }
  /*Par*/
  else if (values.includes(2)) {
    name = 'Par';
    value = 10;
    multi = 2;
    const rangopar = Object.keys(counts).find(rank =>counts[rank] === 2);
    sel.forEach(card => {
      if (card.rank === rangopar) {
        cvs.add(card.code);
      }
    });
  }
  /*Carta Alta*/ 
  else {
    name = 'Carta Alta';
    value = 5;
    multi = 1;
    let indicemejor = Infinity;
    let codigomejor = null;
    for (const card of sel) {
      const index = dimensionfx.indexOf(card.rank);
      if (index < indicemejor) {
        indicemejor = index;
        codigomejor = card.code;
      }
    }
    if (codigomejor) {
      cvs.add(codigomejor);
    }
  }
  const estadisticasjugada = datojugadafx[name];
  level = nivelesjugadas[name] || 1;
  if (estadisticasjugada) {
    value = estadisticasjugada.fichas + (level - 1) * estadisticasjugada.aumentoFichas;
    multi = estadisticasjugada.multi + (level - 1) * estadisticasjugada.aumentoMulti;
  }
  return {
    name,
    level,
    value,
    multi,
    cvs
  };
};

/*Nivel completado*/
function abrirondacompletada() {
  detienetiempo();
  const tokensporjugadas = jugadasrestantes * 2;
  const tokenspordescartes = descartesrestantes;
  const tokensganados = 3 + tokensporjugadas + tokenspordescartes;
  puntajetransferido = acumuladopreviopuntaje();
  tokens += tokensganados;
  victoriasderonda++;
  if (victoriasderonda % 4 === 0 && stockscomprados < 2) ofertasstockpendientes++;
  muestracantidadtoken();
  const marcatokensjugadas = tokensporjugadas > 0 ? ` (<span class="t-amarillo">${'$'.repeat(tokensporjugadas)}</span>)` : '';
  const marcatokensdescartes = tokenspordescartes > 0 ? ` (<span class="t-amarillo">${'$'.repeat(tokenspordescartes)}</span>)` : '';
  document.getElementById('titulorondacompleta').textContent = `¡Ronda ${nivelactual} completada!`;
  document.getElementById('objetivorecompensa').innerHTML = `Objetivo: ${objetivonivel} (<span class="t-amarillo">${'$'.repeat(3)}</span>)`;
  document.getElementById('jugadarecompensa').innerHTML = `Jugadas restantes: <span class="t-azul">${jugadasrestantes}</span>${marcatokensjugadas}`;
  document.getElementById('descarterecompensa').innerHTML = `Descartes restantes: <span class="t-rojo">${descartesrestantes}</span>${marcatokensdescartes}`;
  document.getElementById('puntajeanterior').textContent = `Puntaje acumulado anterior: ${puntajebase}`;
  document.getElementById('puntajeronda').textContent = `Puntaje de esta partida: ${puntajepartida}`;
  document.getElementById('tiemporecompensa').textContent = `Tiempo: ${registraresultadotiempo(segundospartida)}`;
  document.getElementById('tokenrecompensa').textContent = `Tokens Conseguidos: ${tokensganados}`;
  if (nivelactual >= rondamaximafx && !infinitoactivo) {
      abrirvictoria();
      return;
  }
  musicacierreonda();
  zonajuegoref.hidden = true;
  paneltiendaref.hidden = true;
  panelrondacompletaref.hidden = false;
};

function abrirvictoria() {
  detienetiempo();
  zonajuegoref.hidden = true;
  panelrondacompletaref.hidden = true;
  paneltiendaref.hidden = true;
  panelderrotaref.hidden = true;
  panelvictoriaref.hidden = false;
  document.getElementById('infinito').hidden = infinitoactivo;
  document.getElementById('limiterondas').textContent = infinitoactivo ? '/∞' : '/10';
  document.body.classList.remove('game-over-state');
  musicavictoria();
  document.getElementById('victoriapuntaje').textContent = `Puntaje final: ${acumuladopreviopuntaje()}`;
  document.getElementById('victoriatiempo').textContent = `Tiempo total: ${registraresultadotiempo(tiempototalpartida())}`;
  document.getElementById('victoriajugadas').textContent = `Jugadas realizadas: ${jugadaspartidatotal}`;
  document.getElementById('victoriadescartes').textContent = `Descartes realizados: ${descartespartidatotal}`;
  document.getElementById('victoriamejorjugada').textContent = `Jugada más usada: ${jugadamasusada()}`;
}

/*Gover*/
function abrirgover() {
  detienetiempo();
  musicagover();
  zonajuegoref.hidden = true;
  panelrondacompletaref.hidden = true;
  paneltiendaref.hidden = true;
  panelderrotaref.hidden = false;
  panelvictoriaref.hidden = true;
  document.body.classList.add('game-over-state');
  const total = acumuladopreviopuntaje();
  document.getElementById('rondaderrota').textContent = `Rondas alcanzadas: ${nivelactual}`;
  document.getElementById('objetivoderrota').textContent = `Objetivo: ${objetivonivel}`;
  document.getElementById('puntajeanteriorderrota').textContent = `Puntaje acumulado anterior: ${puntajebase}`;
  document.getElementById('puntajerondaactual').textContent = `Puntaje de esta partida: ${puntajepartida}`;
  document.getElementById('puntajetotalderrota').textContent = `Puntaje total: ${total}`;
  document.getElementById('diferenciaobjetivo').textContent = `Diferencia: ${total - objetivonivel}`;
  document.getElementById('tiempoderrota').textContent = `Tiempo: ${registraresultadotiempo(segundospartida)}`;
  document.getElementById('tiempototalderrota').textContent = `Tiempo total: ${registraresultadotiempo(tiempototalpartida())}`;
  document.getElementById('jugadasderrota').textContent = `Jugadas realizadas: ${jugadaspartidatotal}`;
  document.getElementById('descartesderrota').textContent = `Descartes realizados: ${descartespartidatotal}`;
  document.getElementById('mejorjugadaderrota').textContent = `Jugada más usada: ${jugadamasusada()}`;
};

/*Continuar al siguiente nivel*/
botoncontinuarref.onclick = () => {
  panelrondacompletaref.hidden = true;
  abrirtiendafuente();
};

/*Reiniciar después de Gover*/
document.getElementById('reiniciarpartida').onclick = () => {
  reiniciamusicagover();
  detenermusicavictoria();
  segundospartida = 0;
  iniciotiempototalpartida = null;
  jugadaspartidatotal = 0;
  descartespartidatotal = 0;
  frecuenciajugadapartida = {};
  puntajebase = 0;
  puntajepartida = 0;
  puntajetransferido = 0;
  nivelactual = 1;
  infinitoactivo = false;
  victoriasderonda = 0;
  maxjugadas = 4;
  maxdescartes = 3;
  maxmano = manomaximafx;
  stocktienda = 3;
  stockscomprados = 0;
  ofertasstockpendientes = 0;
  ofertasgratis = new Set();
  objetivonivel = calcularnuevobjetivo(1, 0);
  jugadasrestantes = maxjugadas;
  descartesrestantes = maxdescartes;
  tokens = tokensinicialesfx;
  costoreroll = 1;
  nivelesjugadas = Object.fromEntries(Object.keys(datojugadafx).map(nombre => [nombre, 1]));
  cartasextrapendientes = 0;
  cartasextraparainicio = 0;
  paneltiendaref.hidden = true;
  start();
};

document.getElementById('accesomenu').onclick = () => {
  const buclepastoralactiva = window.avivaPastoralSonando === true;
  reiniciamusicagover();
  detenermusicavictoria();
  window.location.href = `../index.html${buclepastoralactiva ? '?avivaPastoral=1' : ''}`;
};

document.getElementById('reiniciardesdevictoria').onclick = () => document.getElementById('reiniciarpartida').click();
document.getElementById('menudesdevictoria').onclick = () => document.getElementById('accesomenu').click();
document.getElementById('infinito').onclick = () => {
  infinitoactivo = true;
  document.getElementById('limiterondas').textContent = '/∞';
  document.getElementById('infinito').hidden = true;
  panelvictoriaref.hidden = true;
  puntajebase = puntajetransferido;
  puntajepartida = 0;
  nivelactual++;
  objetivonivel = calcularnuevobjetivo();
  jugadasrestantes = maxjugadas;
  descartesrestantes = maxdescartes;
  start();
};

const controlesjuegofx = {
    PLAY: localStorage.getItem('keyPlay') || 'Enter',
    DISCARD: localStorage.getItem('keyDiscard') || 'Backspace',
    CANCEL: localStorage.getItem('keyCancel') || ' ',
    SORT: localStorage.getItem('keySort') || 'q',
    DECK: localStorage.getItem('keyDeck') || 'e'
};

/*Lector del teclado*/
document.addEventListener('keydown', (evento) => {
    if (document.getElementById('pantallacarga').style.visibility !== 'hidden' ||
        localStorage.getItem('controlesHabilitados') !== 'false' ||
        playing || ordenseleccionado.length > 0 || !panelrondacompletaref.hidden ||
        !paneltiendaref.hidden || !panelderrotaref.hidden || !panelvictoriaref.hidden) {
        mejorllamahesoyam = '';
        codigovictorialisto = false;
        return;
    }
    if (evento.key.length !== 1 || !/^[a-z]$/i.test(evento.key)) {
        mejorllamahesoyam = '';
        codigovictorialisto = false;
        return;
    }
    mejorllamahesoyam = (mejorllamahesoyam + evento.key.toUpperCase()).slice(-hesoyamfx.length);
    codigovictorialisto = mejorllamahesoyam === hesoyamfx;
});

document.addEventListener('keydown', (evento) => {
    if (document.getElementById('pantallacarga').style.visibility !== 'hidden') return;
    const tecladoactivo = localStorage.getItem('controlesHabilitados') !== 'false';
    if (!tecladoactivo) return;

    /*Si hay animaciones activas o un modal abierto (Baraja, Tienda, Gover), bloquear teclado*/
    if (playing || document.querySelector('.modal-back.open') || (panelrondacompletaref && !panelrondacompletaref.hidden) || (paneltiendaref && !paneltiendaref.hidden) || (panelderrotaref && !panelderrotaref.hidden)) return;

    const teclapresionada = evento.key.toLowerCase();

    /*Botón Jugar Mano*/
    if (teclapresionada === controlesjuegofx.PLAY.toLowerCase() || (controlesjuegofx.PLAY === 'Enter' && evento.key === 'Enter')) {
        evento.preventDefault();
        document.getElementById('ejecutajugada').click();
    }
    /*Botón Descartar (Evita retroceder de página en navegadores antiguos)*/
    else if (teclapresionada === controlesjuegofx.DISCARD.toLowerCase() || (controlesjuegofx.DISCARD === 'Backspace' && evento.key === 'Backspace')) {
        evento.preventDefault();
        document.getElementById('ejecutadescarte').click();
    }
    /*Botón X (Deseleccionar todo / Cancelar selección)*/
    else if (teclapresionada === controlesjuegofx.CANCEL.toLowerCase() || (controlesjuegofx.CANCEL === 'SPACE' && evento.code === 'Space')) {
        evento.preventDefault(); // Evita que el espacio haga scroll hacia abajo en la pantalla
        document.getElementById('cancelarseleccion').click();
    }
    /*Botón Ordenar por Categoría / Palo*/
    else if (teclapresionada === controlesjuegofx.SORT.toLowerCase()) {
        document.getElementById('botonordenar').click();
    }
    /*Botón Abrir Baraja*/
    else if (teclapresionada === controlesjuegofx.DECK.toLowerCase()) {
        document.getElementById('botonbaraja').click();
    }
});

document.addEventListener("DOMContentLoaded", () => {
  agregacargaestilo();
  const barra = document.getElementById("muestrabarracarga");
  const contador = document.getElementById("contador");
  const pantallacarga = document.getElementById("pantallacarga");
  const juegoestablecido = document.getElementById("tableropartida");
  const mensajeinicio = document.getElementById("muestrainiciarcarga");
  let progreso = 0;
  let cargacompleta = false;

  const intervalo = setInterval(() => {
    progreso += Math.floor(Math.random() * 4) + 1; 
    if (progreso >= 100) {
      progreso = 100;
      clearInterval(intervalo);
      cargacompleta = true;
      if (mensajeinicio) mensajeinicio.style.display = "block";
      document.addEventListener("keydown", removercargastart);
      document.addEventListener("click", removercargastart);
    }
    if (barra) barra.value = progreso;
    if (contador) contador.textContent = `${progreso}%`;
  }, 30);

  function removercargastart() {
    if (cargacompleta) {
      document.removeEventListener("keydown", removercargastart);
      document.removeEventListener("click", removercargastart);
      if (pantallacarga) {
        pantallacarga.style.opacity = "0";
        pantallacarga.style.visibility = "hidden";
      }
      if (juegoestablecido) juegoestablecido.style.display = "block"; 
      
      start();
      agregajuegoestilo();
    }
  }
});
function agregajuegoestilo() {
  const modofuente = localStorage.getItem("modoFuente") || "simplificado";
  const fuenteglobal = localStorage.getItem("fuenteGlobal") || "'Times New Roman', Times, serif";
  const fuentebotones = localStorage.getItem("fuenteBotones") || "'Times New Roman', Times, serif";
  const fuentetextos = localStorage.getItem("fuenteTextos") || "'Times New Roman', Times, serif";
  const fuentecuadros = localStorage.getItem("fuenteCuadros") || "'Times New Roman', Times, serif";
  const fuentecartas = localStorage.getItem("fuenteCartas") || "'Times New Roman', Times, serif";
  const tamanoglobal = localStorage.getItem("tamanoGlobal") || "14";
  const tamanobotones = localStorage.getItem("tamanoBotones") || "19.6";
  const tamanotextos = localStorage.getItem("tamanoTextos") || "14";
  const tamanocuadros = localStorage.getItem("tamanoCuadros") || "13";
  const boldglobal = localStorage.getItem("boldGlobal") === "true";
  const boldbotones = localStorage.getItem("boldBotones") === "true";
  const boldtextos = localStorage.getItem("boldTextos") === "true";
  const boldcuadros = localStorage.getItem("boldCuadros") === "true";
  const boldcartas = localStorage.getItem("boldCartas") !== "false";
  const textos = modofuente === "simplificado"
    ? { fuente: fuenteglobal, tamano: tamanoglobal, bold: boldglobal }
    : { fuente: fuentetextos, tamano: tamanotextos, bold: boldtextos };
  const botones = modofuente === "simplificado"
    ? textos
    : { fuente: fuentebotones, tamano: tamanobotones, bold: boldbotones };
  const cuadros = modofuente === "simplificado"
    ? textos
    : { fuente: fuentecuadros, tamano: tamanocuadros, bold: boldcuadros };
  const aplicar = (elemento, estilo) => {
    elemento.style.setProperty('font-family', estilo.fuente, 'important');
    elemento.style.setProperty('font-size', `${estilo.tamano}px`, 'important');
    elemento.style.setProperty('font-weight', estilo.bold ? 'bold' : 'normal', 'important');
  };
  const raizjuego = document.getElementById('tableropartida') || document.body;
  raizjuego.querySelectorAll('*').forEach(elemento => {
    if (elemento.closest('button')) aplicar(elemento, botones);
    else if (elemento.closest('.cuadrointerno, .visorenhueco, .visor-incrustado-9c, #cuadroejemploestilo')) aplicar(elemento, cuadros);
    else aplicar(elemento, textos);
  });
  aplicar(raizjuego, textos);
  const cartas = raizjuego.querySelectorAll('.card');
  const tamanocartas = localStorage.getItem("tamanoCartas") || "20";
  const palotamanoestilo = localStorage.getItem("palotamanoestilo") || "24";
  const anchotamanocarta = localStorage.getItem("anchotamanocarta") || "76";
  const altotamanocarta = localStorage.getItem("altotamanocarta") || "112";
  cartas.forEach(carta => {
    carta.style.setProperty('font-family', fuentecartas, 'important');
    carta.style.setProperty('font-size', `${tamanocartas}px`, 'important');
    carta.style.setProperty('font-weight', boldcartas ? 'bold' : 'normal', 'important');
    carta.style.setProperty('width', `${anchotamanocarta}px`, 'important');
    carta.style.setProperty('height', `${altotamanocarta}px`, 'important');
    carta.querySelectorAll(':scope > div:not(.suit):not(.order-badge)').forEach(letra => {
      letra.style.setProperty('font-family', fuentecartas, 'important');
      letra.style.setProperty('font-size', `${tamanocartas}px`, 'important');
      letra.style.setProperty('font-weight', boldcartas ? 'bold' : 'normal', 'important');
    });
    const palo = carta.querySelector('.suit');
    if (palo) {
      palo.style.setProperty('font-family', fuentecartas, 'important');
      palo.style.setProperty('font-size', `${palotamanoestilo}px`, 'important');
      palo.style.setProperty('font-weight', boldcartas ? 'bold' : 'normal', 'important');
    }
  });
}

function agregacargaestilo() {
  const modo = localStorage.getItem('modoFuente') || 'simplificado';
  const familia = modo === 'simplificado'
    ? (localStorage.getItem('fuenteGlobal') || "'Times New Roman', Times, serif")
    : (localStorage.getItem('fuenteTextos') || "'Times New Roman', Times, serif");
  const tamano = modo === 'simplificado'
    ? (localStorage.getItem('tamanoGlobal') || '14')
    : (localStorage.getItem('tamanoTextos') || '14');
  const negrita = modo === 'simplificado'
    ? localStorage.getItem('boldGlobal') === 'true'
    : localStorage.getItem('boldTextos') === 'true';
  document.querySelectorAll('#muestratextocarga, #muestratextocarga *, #muestrainiciarcarga').forEach(elemento => {
    elemento.style.setProperty('font-family', familia, 'important');
    elemento.style.setProperty('font-size', `${tamano}px`, 'important');
    elemento.style.setProperty('font-weight', negrita ? 'bold' : 'normal', 'important');
  });
}

function agregaexternoestilo() {
  const fuentes = JSON.parse(localStorage.getItem('fuentesexternas')) || [];
  fuentes.forEach(fuente => {
    if (fuente.metodo === 'archivo') {
      const cara = new FontFace(fuente.nombre, `url(${fuente.datos})`);
      cara.load().then(cargada => document.fonts.add(cargada)).catch(error => {
        console.warn('No se pudo cargar una fuente de carta:', error);
      });
    } else if (fuente.metodo === 'embed' || fuente.metodo === 'import') {
      let url;
      try {
        url = new URL(fuente.datos, document.baseURI).href;
      } catch {
        return;
      }
      const yaexiste = Array.from(document.querySelectorAll('link[data-fuente-externa]'))
        .some(enlace => enlace.href === url);
      if (!yaexiste) {
        const enlace = document.createElement('link');
        enlace.rel = 'stylesheet';
        enlace.href = url;
        enlace.dataset.fuenteExterna = 'true';
        document.head.appendChild(enlace);
      }
    }
  });
}

agregaexternoestilo();
/* fin del script */
