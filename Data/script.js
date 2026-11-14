/*BALAN v0.6.4 DX - script.js - JavaScript de game.html*/

const musicaJuego = document.getElementById('gameMusic');
const musicaGameOver = document.getElementById('gameOverMusic');
let temporizadorMelodiaGameOver = null;
const RANKS = [
'A', 'K', 'Q', 'J', '10','9', '8', '7', '6', '5','4', '3', '2'];
const RANK_VALUE = {
  A: 11,K: 10,Q: 10,J: 10,
  '10': 10,'9': 9,'8': 8,'7': 7,'6': 6,'5': 5,'4': 4,'3': 3,'2': 2};
const SUITS = [
  {id: 'espadas',sym: '♠',label: 'Espadas'},
  {id: 'corazones',sym: '♥',label: 'Corazones'},
  {id: 'treboles',sym: '♣',label: 'Tréboles'},
  {id: 'diamantes',sym: '♦',label: 'Diamantes'}
];

// Baraja completa
const fullDeck = SUITS.flatMap(suit =>RANKS.map(rank => ({
  rank,
  suit: suit.id,
  sym: suit.sym,
  code: `${rank}-${suit.id}`
}))
);

const COSTO_MEJORA = 1;
const CARTA_EXTRA = 'Carta Extra';
const TOKENS_INICIALES = 4;
const DATOS_JUGADAS = {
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
let nivelesJugadas = Object.fromEntries(Object.keys(DATOS_JUGADAS).map(nombre => [nombre, 1]));
let tokens = TOKENS_INICIALES;
let costoReroll = 1;
let ofertasTienda = [];
let mejoraSeleccionada = null;
let tiendaOcupada = false;
let cartasExtraPendientes = 0;
let cartasExtraParaInicio = 0;
let codigosCartaExtraApertura = new Set();
let limpiarExtrasEnPrimeraAccion = false;

// Estado de juego
let deck = [];
let hand = [];
let discarded = [];
let selectedOrder = [];
let sortMode = 'categoria';
let playing = false;

// Puntuación acumulada entre niveles y puntaje de este nivel
let puntajeBase = 0;
let puntajePartida = 0;
let puntajeTransferido = 0;

// Límites de la ronda
let jugadasRestantes = 4;
let descartesRestantes = 3;

// Progresión
let nivelActual = 1;
let objetivoNivel = 300;

// Mano
const MAX_MANO = 8;
const OBJETIVO_INICIAL = 300;

// Cronómetro continuo de la partida; se pausa entre niveles y al finalizar.
let segundosPartida = 0;
let intervaloCronometro = null;
let historialMusicaRondas = [];

//Elementos de DOM
const handEl =
document.getElementById('hand');

const playedArea =
document.getElementById('playedArea');

const infoEl =
document.getElementById('info');

const jugadaBox =
document.getElementById('jugadaBox');

const playLevelBox =
document.getElementById('playLevelBox');

const nivelBox =
document.getElementById('nivelBox');

const valorBox =
document.getElementById('valorBox');

const multiBox =
document.getElementById('multiBox');

const resultCurrent =
document.getElementById('resultCurrent');

const totalBox =
document.getElementById('totalBox');

const goalBox =
document.getElementById('goalBox');

const playsBox =
document.getElementById('playsBox');

const discardsBox =
document.getElementById('discardsBox');

const tokensBox =
document.getElementById('tokensBox');

const timerBox =
document.getElementById('timerBox');

const cancelBtn =
document.getElementById('cancelSelect');

// Modales
const modal =
document.getElementById('modal');

const deckView =
document.getElementById('deckView');

const gameOverPanel = document.getElementById('gameOverPanel');

const gameplayArea =
document.getElementById('gameplayArea');

const levelCompletePanel =
document.getElementById('levelCompletePanel');

const continueBtn =
document.getElementById('continueBtn');

const storePanel = document.getElementById('storePanel');
const upgradeOffersEl = document.getElementById('upgradeOffers');
const rerollBtn = document.getElementById('rerollBtn');
const rerollCostLabel = document.getElementById('rerollCostLabel');
const buyUpgradeBtn = document.getElementById('buyUpgradeBtn');
const storeDescription = document.getElementById('storeDescription');
const nextRoundBtn = document.getElementById('nextRoundBtn');

// Utilidades
function shuffle(array) {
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
function fullDeckFind(code) {
  return fullDeck.find(card => card.code === code) || null;
}

function puntajeTotal() {
  return puntajeBase + puntajePartida;
}

function calcularObjetivo(nivel = nivelActual, base = puntajeBase) {
  return Math.ceil(base + OBJETIVO_INICIAL * (1.5 ** (nivel - 1)));
}

function formatearTiempo(segundos) {
  const minutos = Math.floor(segundos / 60);
  const resto = segundos % 60;
  return `${String(minutos).padStart(2, '0')}:${String(resto).padStart(2, '0')}`;
}

function actualizarCronometro() {
  if (timerBox) timerBox.textContent = `Tiempo: ${formatearTiempo(segundosPartida)}`;
}

function iniciarCronometro() {
  if (intervaloCronometro !== null) return;
  intervaloCronometro = setInterval(() => {
    segundosPartida++;
    actualizarCronometro();
  }, 1000);
}

function detenerCronometro() {
  if (intervaloCronometro !== null) {
    clearInterval(intervaloCronometro);
    intervaloCronometro = null;
  }
}

function reproducirMusicaDeRonda() {
  if (!musicaJuego) return;
  const pistasDisponibles = ['mgame1', 'mgame2', 'mgame3', 'mgame4'];
  let pista;
  if (nivelActual === 1) {
    historialMusicaRondas = [];
    pista = 'mgame1';
  } else {
    const ultimasDos = new Set(historialMusicaRondas.slice(-2));
    const candidatas = pistasDisponibles.filter(nombre => !ultimasDos.has(nombre));
    pista = candidatas[Math.floor(Math.random() * candidatas.length)];
  }
  historialMusicaRondas.push(pista);
  historialMusicaRondas = historialMusicaRondas.slice(-2);
  musicaJuego.pause();
  musicaJuego.src = `Music/${pista}.mp3`;
  musicaJuego.load();
  const volumenGuardado = localStorage.getItem('volSlider');
  musicaJuego.volume = volumenGuardado !== null ? Number(volumenGuardado) / 100 : 0.5;
  musicaJuego.play().catch(() => {
    console.log(`No se pudo iniciar ${pista}.mp3; comprueba que esté en Data/Music.`);
  });
}

function reproducirMusicaGameOver() {
  if (!musicaJuego || !musicaGameOver) return;
  limpiarAudioGameOver();
  musicaJuego.pause();
  musicaGameOver.loop = false;
  musicaGameOver.src = 'Music/mgover.mp3';
  musicaGameOver.currentTime = 0;
  musicaGameOver.load();
  musicaGameOver.play().catch(() => {
    console.log('No se pudo iniciar mgover.mp3; comprueba que esté en Data/Music.');
  });
}

function limpiarAudioGameOver() {
  if (temporizadorMelodiaGameOver !== null) {
    clearTimeout(temporizadorMelodiaGameOver);
    temporizadorMelodiaGameOver = null;
  }
  if (window.detenerAvivaPastoral) window.detenerAvivaPastoral();
  if (musicaGameOver) {
    musicaGameOver.pause();
    musicaGameOver.currentTime = 0;
  }
}

musicaGameOver?.addEventListener('ended', () => {
  if (gameOverPanel.hidden) return;
  temporizadorMelodiaGameOver = setTimeout(() => {
    if (!gameOverPanel.hidden && window.iniciarAvivaPastoral) {
      window.iniciarAvivaPastoral().catch(error => {
        console.error('No se pudo iniciar Aviva Pastoral:', error);
      });
    }
  }, 60_000);
});

const prepararAudioPastoralPorInteraccion = () => window.prepararAvivaPastoral?.();
window.addEventListener('pointerdown', prepararAudioPastoralPorInteraccion, { once: true });
window.addEventListener('keydown', prepararAudioPastoralPorInteraccion, { once: true });

// Inicio y Reinicio de Ronda
function start() {
  limpiarAudioGameOver();
  document.body.classList.remove('game-over-state');
  playing = false;
  gameplayArea.hidden = false;
  levelCompletePanel.hidden = true;
  gameOverPanel.hidden = true;
  deck = shuffle(fullDeck);
  hand = [];
  discarded = [];
  selectedOrder = [];
  codigosCartaExtraApertura = new Set();
  limpiarExtrasEnPrimeraAccion = false;
  const cartasExtraDeEstaRonda = cartasExtraParaInicio;
  cartasExtraParaInicio = 0;
  puntajePartida = 0;
  detenerCronometro();
  playedArea.innerHTML = '';
  resultCurrent.textContent = '';
  resultCurrent.style.opacity = '0';
  limpiarPanelJugada();
  reponerMano();
  for (let i = 0; i < cartasExtraDeEstaRonda; i++) {
    const cartaExtra = robarCartaDelMazo();
    if (!cartaExtra) break;
    hand.push(cartaExtra);
    codigosCartaExtraApertura.add(cartaExtra.code);
  }
  limpiarExtrasEnPrimeraAccion = codigosCartaExtraApertura.size > 0;
  updateTotal();
  updateGoal();
  updateLimits();
  updateTokens();
  updateInfo();
  renderHand();
  updatePanel();
  actualizarCronometro();
  iniciarCronometro();
  reproducirMusicaDeRonda();
}

// Reponer Mano
function reponerMano() {
  while (hand.length < MAX_MANO && deck.length > 0) {
    hand.push(robarCartaDelMazo());
  }
}

function robarCartaDelMazo() {
  return deck.length > 0 ? deck.shift() : null;
}

function retirarExtrasDeApertura() {
  if (!limpiarExtrasEnPrimeraAccion) return;
  const extrasSinUsar = hand.filter(carta => codigosCartaExtraApertura.has(carta.code));
  hand = hand.filter(carta => !codigosCartaExtraApertura.has(carta.code));
  discarded.push(...extrasSinUsar);
  codigosCartaExtraApertura.clear();
  limpiarExtrasEnPrimeraAccion = false;
}

// Actualización de Interfaz
function updateTotal() {
  totalBox.textContent = String(puntajeTotal());
}
function updateGoal() {
  nivelBox.textContent = `Ronda ${nivelActual}`;
  goalBox.textContent = `Objetivo: ${objetivoNivel}`;
}
function updateLimits() {
  playsBox.textContent = String(jugadasRestantes);
  discardsBox.textContent = String(descartesRestantes);
}
function updateTokens() {
  if (tokensBox) tokensBox.textContent = String(tokens);
}
function updateInfo() {
  infoEl.textContent = `Seleccionadas: ${selectedOrder.length} / 5 • ` + 
  `Mazo: ${deck.length} • ` + 
  `Descartadas: ${discarded.length} • ` + 
  `Mano: ${hand.length}/${MAX_MANO}`;
}

// Orden
function orderHand(cards) {
  const rankIndex = rank => RANKS.indexOf(rank);
  const suitIndex = suit => SUITS.findIndex(item => item.id === suit);
  return [...cards].sort((a, b) => {
    if (sortMode === 'categoria') {
      return (rankIndex(a.rank) - rankIndex(b.rank)) || (suitIndex(a.suit) - suitIndex(b.suit));}
      return (suitIndex(a.suit) - suitIndex(b.suit)) || (rankIndex(a.rank) - rankIndex(b.rank));
    });
}

// Renderizado de Mano
function renderHand() {
  handEl.innerHTML = '';
  const ordered = orderHand(hand);
  const fragment = document.createDocumentFragment();
  for (const card of ordered) {
    const element = document.createElement('div');
    element.className = `card ${card.suit}`;
    element.dataset.code = card.code;
    element.innerHTML = `<div>${card.rank}</div> <div class="suit">${card.sym}</div> <div>${card.rank}</div>`;
    const selectionIndex = selectedOrder.indexOf(card.code);
    if (selectionIndex !== -1) {
      element.classList.add('selected');
      const badge = document.createElement('div');
      badge.className = 'order-badge';
      badge.textContent = String(selectionIndex + 1);
      element.appendChild(badge);
    }
    if (!playing) {
      element.onclick = () => toggleSelect(card.code);
    }
    fragment.appendChild(element);
  }
  handEl.appendChild(fragment);
  sincronizarTipografiasTablero();
}

// Selección
function toggleSelect(code) {
  if (playing) {
    return;
  }
const index = selectedOrder.indexOf(code);
if (index !== -1) {
  selectedOrder.splice(index, 1);
}
else
{
if (selectedOrder.length >= 5) {
  return;
}
selectedOrder.push(code);
}
renderHand();
updateInfo();
updatePanel();
}
cancelBtn.onclick = () => {
  if (playing) {
    return;
  }
  selectedOrder = [];
  renderHand();
  updateInfo();
  updatePanel();
};
// boton "+carta"
document.getElementById('addCardBtn').onclick=()=>{
  if (playing || deck.length === 0 || hand.length >= MAX_MANO) return;
  hand.push(robarCartaDelMazo());
  renderHand();
  updateInfo();
  updatePanel();
};

// Boton Ordenar
document.getElementById('sortBtn').onclick = () => {
  if (playing) {
    return;
  }
  sortMode = sortMode === 'categoria' ? 'palo': 'categoria';
  document.getElementById('sortBtn').textContent = sortMode === 'categoria' ? 'Categoria' : 'Palo';
  renderHand();
};

// Modal de la Baraja
document.getElementById('deckBtn').onclick = () => {
  detenerCronometro();
  openDeckModal('actual');
};
document.getElementById('closeModal').onclick = () => {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  iniciarCronometro();
};
document.getElementById('viewActual').onclick = () => {
  renderDeckView('actual');
};
document.getElementById('viewFull').onclick = () => {
  renderDeckView('full');
};
function openDeckModal(mode) {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  renderDeckView(mode);
}
function renderDeckView(mode) {
  deckView.innerHTML = '';
  document.getElementById('viewActual').classList.toggle('deck-view-active', mode === 'actual');
  document.getElementById('viewActual').setAttribute('aria-pressed', String(mode === 'actual'));
  document.getElementById('viewFull').classList.toggle('deck-view-active', mode === 'full');
  document.getElementById('viewFull').setAttribute('aria-pressed', String(mode === 'full'));
  for (const suit of SUITS) {
    const row = document.createElement('div');
    row.className = 'deck-row';
    const label = document.createElement('div');
    label.className = `deck-suit-label ${suit.id}`;
    label.textContent = suit.label;
    row.appendChild(label);
    const cards = document.createElement('div');
    cards.className = 'deck-cards';
    for (const rank of RANKS) {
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
    deckView.appendChild(row);
  }
}

// Panel de la Jugada
function limpiarPanelJugada() {
  jugadaBox.textContent = '';
  playLevelBox.textContent = '';
  valorBox.textContent = '';
  multiBox.textContent = '';
}
function updatePanel() {
  if (selectedOrder.length === 0) {
    limpiarPanelJugada();
    return;
  }
  const seleccion = selectedOrder.map(code => hand.find(card => card.code === code)).filter(Boolean);
  const resultado = detectarJugada(seleccion);
  jugadaBox.textContent = resultado.name || '';
  playLevelBox.textContent = resultado.level || '';
  valorBox.textContent = resultado.value || '';
  multiBox.textContent = resultado.multi || '';
}

function obtenerValoresJugada(nombre) {
  const datos = DATOS_JUGADAS[nombre];
  if (!datos) return null;
  const nivel = nivelesJugadas[nombre] || 1;
  return {
    nivel,
    fichas: datos.fichas + (nivel - 1) * datos.aumentoFichas,
    multi: datos.multi + (nivel - 1) * datos.aumentoMulti,
    aumentoFichas: datos.aumentoFichas,
    aumentoMulti: datos.aumentoMulti
  };
}

function actualizarCosteReroll() {
  rerollCostLabel.innerHTML = `Coste: <span class="t-amarillo">$${costoReroll}</span>`;
  rerollBtn.disabled = tiendaOcupada || tokens < costoReroll;
}

function actualizarBotonCompra() {
  buyUpgradeBtn.textContent = `COMPRAR · $${COSTO_MEJORA}`;
  buyUpgradeBtn.disabled = tiendaOcupada || !mejoraSeleccionada || tokens < COSTO_MEJORA;
}

function mostrarSeleccionMejora(nombre) {
  mejoraSeleccionada = nombre;
  if (nombre === CARTA_EXTRA) {
    jugadaBox.textContent = CARTA_EXTRA;
    playLevelBox.textContent = '—';
    valorBox.textContent = '+1 carta';
    multiBox.textContent = '—';
    storeDescription.textContent = `Añade una carta a la mano inicial de la próxima ronda. Las Cartas Extra se acumulan; después de la primera jugada o descarte, la mano vuelve a 8.`;
  } else {
    const valores = obtenerValoresJugada(nombre);
    if (!valores) return;
    jugadaBox.textContent = nombre;
    playLevelBox.textContent = `${valores.nivel} + 1`;
    valorBox.textContent = `${valores.fichas} + ${valores.aumentoFichas}`;
    multiBox.textContent = `${valores.multi} + ${valores.aumentoMulti}`;
    storeDescription.textContent = `Sube ${nombre} del nivel ${valores.nivel} al ${valores.nivel + 1}. Fichas: ${valores.fichas} + ${valores.aumentoFichas}. Multi: ${valores.multi} + ${valores.aumentoMulti}.`;
  }
  upgradeOffersEl.querySelectorAll('.upgrade-card').forEach(card => {
    const seleccionado = card.dataset.handName === nombre;
    card.classList.toggle('selected', seleccionado);
    card.setAttribute('aria-pressed', String(seleccionado));
  });
  actualizarBotonCompra();
}

function dibujarOfertasTienda() {
  upgradeOffersEl.replaceChildren();
  if (ofertasTienda.length === 0) {
    const mensaje = document.createElement('p');
    mensaje.className = 'upgrade-offers-empty';
    mensaje.textContent = 'No quedan mejoras en esta tienda. Puedes continuar a la siguiente ronda.';
    upgradeOffersEl.appendChild(mensaje);
  }
  ofertasTienda.forEach(nombre => {
    const carta = document.createElement('button');
    const esCartaExtra = nombre === CARTA_EXTRA;
    const simbolo = esCartaExtra ? '+' : '↑';
    carta.type = 'button';
    carta.className = `upgrade-card${nombre === mejoraSeleccionada ? ' selected' : ''}`;
    carta.dataset.handName = nombre;
    carta.setAttribute('aria-pressed', String(nombre === mejoraSeleccionada));
    carta.setAttribute('aria-label', esCartaExtra ? 'Carta Extra: añade cartas a la mano inicial de la próxima ronda' : `Mejora de nivel para ${nombre}`);
    carta.innerHTML = `<span class="upgrade-card-symbol">${simbolo}</span><span class="upgrade-card-name">${nombre}</span><span class="upgrade-card-symbol upgrade-card-symbol-bottom">${simbolo}</span>`;
    carta.addEventListener('click', () => {
      if (tiendaOcupada) return;
      if (mejoraSeleccionada === nombre) {
        mejoraSeleccionada = null;
        jugadaBox.textContent = '';
        playLevelBox.textContent = '';
        valorBox.textContent = '';
        multiBox.textContent = '';
        storeDescription.textContent = 'Selecciona una carta para ver su efecto.';
        upgradeOffersEl.querySelectorAll('.upgrade-card').forEach(oferta => {
          oferta.classList.remove('selected');
          oferta.setAttribute('aria-pressed', 'false');
        });
        actualizarBotonCompra();
        return;
      }
      mostrarSeleccionMejora(nombre);
    });
    upgradeOffersEl.appendChild(carta);
  });
  sincronizarTipografiasTablero();
  actualizarCosteReroll();
  actualizarBotonCompra();
}

function generarOfertasTienda() {
  ofertasTienda = shuffle([...Object.keys(DATOS_JUGADAS), CARTA_EXTRA]).slice(0, 3);
  mejoraSeleccionada = null;
  storeDescription.textContent = 'Selecciona una carta para ver su efecto.';
  jugadaBox.textContent = '';
  playLevelBox.textContent = '';
  valorBox.textContent = '';
  multiBox.textContent = '';
  dibujarOfertasTienda();
}

async function animarAumento(elemento, valorInicial, aumento) {
  elemento.textContent = String(valorInicial);
  await delay(220);
  for (let valor = valorInicial + 1; valor <= valorInicial + aumento; valor++) {
    elemento.textContent = String(valor);
    await delay(55);
  }
}

async function comprarMejoraSeleccionada() {
  if (tiendaOcupada || !mejoraSeleccionada || tokens < COSTO_MEJORA) return;
  const nombre = mejoraSeleccionada;
  const esCartaExtra = nombre === CARTA_EXTRA;
  const valoresAnteriores = esCartaExtra ? null : obtenerValoresJugada(nombre);
  if (!esCartaExtra && !valoresAnteriores) return;

  tiendaOcupada = true;
  tokens -= COSTO_MEJORA;
  updateTokens();
  actualizarCosteReroll();
  actualizarBotonCompra();
  nextRoundBtn.disabled = true;

  if (esCartaExtra) {
    cartasExtraPendientes++;
    valorBox.textContent = `+${cartasExtraPendientes} carta${cartasExtraPendientes === 1 ? '' : 's'}`;
    storeDescription.textContent = `Carta Extra comprada. Recibirás ${cartasExtraPendientes} al inicio de la próxima ronda.`;
    await delay(300);
  } else {
    await animarAumento(valorBox, valoresAnteriores.fichas, valoresAnteriores.aumentoFichas);
    await animarAumento(multiBox, valoresAnteriores.multi, valoresAnteriores.aumentoMulti);
    playLevelBox.textContent = String(valoresAnteriores.nivel);
    await delay(220);
    nivelesJugadas[nombre] = valoresAnteriores.nivel + 1;
    playLevelBox.textContent = String(nivelesJugadas[nombre]);
    jugadaBox.textContent = nombre;
  }

  ofertasTienda = ofertasTienda.filter(oferta => oferta !== nombre);
  mejoraSeleccionada = null;
  if (!esCartaExtra) storeDescription.textContent = `Mejora aplicada a ${nombre}. Puedes elegir otra carta o continuar.`;
  tiendaOcupada = false;
  nextRoundBtn.disabled = false;
  dibujarOfertasTienda();
}

function abrirTienda() {
  levelCompletePanel.hidden = true;
  storePanel.hidden = false;
  generarOfertasTienda();
}

function comenzarSiguienteRonda() {
  storePanel.hidden = true;
  gameplayArea.hidden = false;
  puntajeBase = puntajeTransferido;
  cartasExtraParaInicio = cartasExtraPendientes;
  cartasExtraPendientes = 0;
  nivelActual++;
  objetivoNivel = calcularObjetivo();
  jugadasRestantes = 4;
  descartesRestantes = 3;
  start();
}

rerollBtn.addEventListener('click', () => {
  if (tiendaOcupada || tokens < costoReroll) return;
  tokens -= costoReroll;
  costoReroll++;
  updateTokens();
  generarOfertasTienda();
});
buyUpgradeBtn.addEventListener('click', comprarMejoraSeleccionada);
nextRoundBtn.addEventListener('click', () => {
  if (!tiendaOcupada) comenzarSiguienteRonda();
});

// Descartar
document.getElementById('discardBtn').onclick = async () => {
  if (playing) {
    return;
  }
  if (descartesRestantes <= 0) {
    return;
  }
  if (selectedOrder.length===0) {
    return;
  }
  playing=true;
  descartesRestantes--;
  updateLimits();
  const toDiscard=[...selectedOrder];
  selectedOrder=[];
  for (const code of toDiscard) {
    await delay(200);
    const index=hand.findIndex( card=> card.code === code);
    if (index !== -1) {
      const card = hand.splice(index, 1)[0];
      discarded.push(card);
      renderHand();
      updateInfo();
    }
  }
  retirarExtrasDeApertura();
  reponerMano();
  renderHand();
  updateInfo();
  updatePanel();
  playing = false;
  cancelBtn.click();
};

// Jugar
document.getElementById('playBtn').onclick = async () => {
  if (playing) {
    return;
  }
  if (jugadasRestantes <= 0) {
    return;
  }
  if (selectedOrder.length === 0) {
    return;
  }
  playing = true;
  // Se descuenta una jugada porque la jugada efectivamente comienza
  jugadasRestantes--;
  updateLimits();
  const playedCards = [];
  playedArea.innerHTML = '';
  const orderToPlay = [...selectedOrder];
  // Sacar cartas de la mano
  for (const code of orderToPlay) {const index = hand.findIndex(card => card.code === code);
  if (index === -1) {
    continue;
  }
  const card = hand.splice(index, 1)[0];
  const cardElement = handEl.querySelector(`[data-code="${code}"]`);
  if (cardElement) {
    cardElement.remove();
  }
  await delay(100);
  const playedElement = document.createElement('div');
  playedElement.className = `card ${card.suit}`;
  playedElement.dataset.code = card.code;
  playedElement.innerHTML = `<div>${card.rank}</div> <div class="suit">${card.sym}</div> <div>${card.rank}</div>`;
  playedArea.appendChild(playedElement);
  sincronizarTipografiasTablero();
  playedCards.push(card);
  await delay(100);
  }
  selectedOrder = [];
  renderHand();
  updateInfo();

  // Detectar jugada
  const resultado = detectarJugada(playedCards);
  const cvs = resultado.cvs;
  const valorBase = resultado.value || 0;
  const multiplicador = resultado.multi || 1;
  jugadaBox.textContent = resultado.name || '';
  playLevelBox.textContent = resultado.level || 1;
  multiBox.textContent = String(multiplicador);
  let valorActual = valorBase;
  valorBox.textContent = String(valorActual);

  // Contar cartas
  for (const card of playedCards) {
    await delay(200);
    if (cvs.has(card.code)) {
      valorActual += RANK_VALUE[card.rank] || 0;
      valorBox.textContent = String(valorActual);
    }
  }

  // Resultado final
  const resultadoFinal = valorActual * multiplicador;
  puntajePartida += resultadoFinal;
  updateTotal();
  resultCurrent.textContent = String(resultadoFinal);
  resultCurrent.style.opacity = '1';
  await delay(500);
  resultCurrent.style.opacity = '0';

  // Mandar cartas al descarte
  const nodes = Array.from(playedArea.children);
  for (const node of nodes) {
    await delay(200);
    const code = node.dataset.code;
    node.remove();
    const card = playedCards.find(item => item.code === code);
    if (card) {
      discarded.push(card);
    }
  }

  // Reponer mano
  retirarExtrasDeApertura();
  reponerMano();
  selectedOrder = [];
  renderHand();
  updateInfo();
  updatePanel();
  updateLimits();
  // Liberar el juego
  playing = false;
  cancelBtn.click();
  // Comprobar resultado de la ronda
  if (puntajeTotal() >= objetivoNivel) {
    showLevelComplete();
    return;
  }
  if (jugadasRestantes <= 0) {
    showGameOver();
    return;
  }
};

// Detector de jugadas
function detectarJugada(sel) {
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
  const sameSuit = sel.length > 0 && sel.every(card => card.suit === sel[0].suit);
  const indexSet = new Set(sel.map(card => RANKS.indexOf(card.rank)));
  // Escaleras
  function isCircularSequence(set) {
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
  const isSequence = isCircularSequence(indexSet);
  let name = '';
  let level = 1;
  let value = 0;
  let multi = 1;
  const cvs = new Set();
  // Escalera Color
  if (sel.length === 5 && sameSuit && isSequence) {
    name = 'Escalera Color';
    value = 100;
    multi = 8;
    sel.forEach(card => cvs.add(card.code));
  }
  // Escalera
  else if (sel.length === 5 && isSequence) {
    name = 'Escalera';
    value = 30;
    multi = 4;
    sel.forEach(card => cvs.add(card.code));
  }
  // Color
  else if (sel.length === 5 && sameSuit) {
    name = 'Color';
    value = 35;
    multi = 4;
    sel.forEach(card => cvs.add(card.code));
  }
  // Poker
  else if (values.includes(4)) {
    name = 'Póker';
    value = 60;
    multi = 7;
    const fourRank = Object.keys(counts).find(rank => counts[rank] === 4);
    sel.forEach(card => {
      if (card.rank === fourRank) {
        cvs.add(card.code);
      }
    });
  }
  // Full
  else if (values.includes(3) && values.includes(2)) {
    name = 'Full';
    value = 40;
    multi = 4;
    sel.forEach(card => cvs.add(card.code));
  }
  // Trio
  else if (values.includes(3)) {
    name = 'Trío';
    value = 30;
    multi = 3;
    const trioRank = Object.keys(counts).find(rank => counts[rank] === 3);
    sel.forEach(card => {
      if (card.rank === trioRank) {
        cvs.add(card.code);
      }
    });
  }
  // Doble Par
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
  // Par
  else if (values.includes(2)) {
    name = 'Par';
    value = 10;
    multi = 2;
    const pairRank = Object.keys(counts).find(rank =>counts[rank] === 2);
    sel.forEach(card => {
      if (card.rank === pairRank) {
        cvs.add(card.code);
      }
    });
  }
  // Carta Alta
  else {
    name = 'Carta Alta';
    value = 5;
    multi = 1;
    let bestIndex = Infinity;
    let bestCode = null;
    for (const card of sel) {
      const index = RANKS.indexOf(card.rank);
      if (index < bestIndex) {
        bestIndex = index;
        bestCode = card.code;
      }
    }
    if (bestCode) {
      cvs.add(bestCode);
    }
  }
  const estadisticasJugada = DATOS_JUGADAS[name];
  level = nivelesJugadas[name] || 1;
  if (estadisticasJugada) {
    value = estadisticasJugada.fichas + (level - 1) * estadisticasJugada.aumentoFichas;
    multi = estadisticasJugada.multi + (level - 1) * estadisticasJugada.aumentoMulti;
  }
  return {
    name,
    level,
    value,
    multi,
    cvs
  };
};

// Nivel completado
function showLevelComplete() {
  detenerCronometro();
  const tokensPorJugadas = jugadasRestantes * 2;
  const tokensPorDescartes = descartesRestantes;
  const tokensGanados = 3 + tokensPorJugadas + tokensPorDescartes;
  puntajeTransferido = puntajeTotal();
  tokens += tokensGanados;
  updateTokens();
  const marcaTokensJugadas = tokensPorJugadas > 0 ? ` (<span class="t-amarillo">${'$'.repeat(tokensPorJugadas)}</span>)` : '';
  const marcaTokensDescartes = tokensPorDescartes > 0 ? ` (<span class="t-amarillo">${'$'.repeat(tokensPorDescartes)}</span>)` : '';
  document.getElementById('levelCompleteTitle').textContent = `¡Ronda ${nivelActual} completada!`;
  document.getElementById('rewardObjective').innerHTML = `Objetivo: ${objetivoNivel} (<span class="t-amarillo">${'$'.repeat(3)}</span>)`;
  document.getElementById('rewardRemainingPlays').innerHTML = `Jugadas restantes: <span class="t-azul">${jugadasRestantes}</span>${marcaTokensJugadas}`;
  document.getElementById('rewardRemainingDiscards').innerHTML = `Descartes restantes: <span class="t-rojo">${descartesRestantes}</span>${marcaTokensDescartes}`;
  document.getElementById('rewardBase').textContent = `Puntaje acumulado anterior: ${puntajeBase}`;
  document.getElementById('rewardPlays').textContent = `Puntaje de esta partida: ${puntajePartida}`;
  document.getElementById('rewardTime').textContent = `Tiempo: ${formatearTiempo(segundosPartida)}`;
  document.getElementById('rewardTokens').textContent = `Tokens Conseguidos: ${tokensGanados}`;
  gameplayArea.hidden = true;
  storePanel.hidden = true;
  levelCompletePanel.hidden = false;
};

// Game Over
function showGameOver() {
  detenerCronometro();
  reproducirMusicaGameOver();
  gameplayArea.hidden = true;
  levelCompletePanel.hidden = true;
  storePanel.hidden = true;
  gameOverPanel.hidden = false;
  document.body.classList.add('game-over-state');
  const total = puntajeTotal();
  document.getElementById('gameOverLevel').textContent = `Rondas alcanzadas: ${nivelActual}`;
  document.getElementById('gameOverObjective').textContent = `Objetivo: ${objetivoNivel}`;
  document.getElementById('gameOverBase').textContent = `Puntaje acumulado anterior: ${puntajeBase}`;
  document.getElementById('gameOverScore').textContent = `Puntaje de esta partida: ${puntajePartida}`;
  document.getElementById('gameOverTotal').textContent = `Puntaje total: ${total}`;
  document.getElementById('gameOverDifference').textContent = `Diferencia: ${total - objetivoNivel}`;
  document.getElementById('gameOverTime').textContent = `Tiempo: ${formatearTiempo(segundosPartida)}`;
};

// Continuar al siguiente nivel
continueBtn.onclick = () => {
  levelCompletePanel.hidden = true;
  abrirTienda();
};

// Reiniciar después de Game Over
document.getElementById('restartBtn').onclick = () => {
  limpiarAudioGameOver();
  segundosPartida = 0;
  puntajeBase = 0;
  puntajePartida = 0;
  puntajeTransferido = 0;
  nivelActual = 1;
  objetivoNivel = calcularObjetivo(1, 0);
  jugadasRestantes = 4;
  descartesRestantes = 3;
  tokens = TOKENS_INICIALES;
  costoReroll = 1;
  nivelesJugadas = Object.fromEntries(Object.keys(DATOS_JUGADAS).map(nombre => [nombre, 1]));
  cartasExtraPendientes = 0;
  cartasExtraParaInicio = 0;
  codigosCartaExtraApertura.clear();
  limpiarExtrasEnPrimeraAccion = false;
  storePanel.hidden = true;
  start();
};

document.getElementById('mainMenuBtn').onclick = () => {
  const regresarConAvivaPastoral = window.avivaPastoralSonando === true;
  limpiarAudioGameOver();
  window.location.href = `../index.html${regresarConAvivaPastoral ? '?avivaPastoral=1' : ''}`;
};

const CONTROLES_JUEGO = {
    PLAY: localStorage.getItem('keyPlay') || 'Enter',
    DISCARD: localStorage.getItem('keyDiscard') || 'Backspace',
    CANCEL: localStorage.getItem('keyCancel') || ' ',
    SORT: localStorage.getItem('keySort') || 'q',
    DECK: localStorage.getItem('keyDeck') || 'e'
};

// Escuchador global de teclado en partida
document.addEventListener('keydown', (evento) => {
    if (document.getElementById('pantallacarga').style.visibility !== 'hidden') return;
    const tecladoActivo = localStorage.getItem('controlesHabilitados') !== 'false';
    if (!tecladoActivo) return;

    // Si hay animaciones activas o un modal abierto (Baraja, Tienda, Game Over), bloquear teclado
    if (playing || document.querySelector('.modal-back.open') || (levelCompletePanel && !levelCompletePanel.hidden) || (storePanel && !storePanel.hidden) || (gameOverPanel && !gameOverPanel.hidden)) return;

    const teclaPresionada = evento.key.toLowerCase();

    // 1. Botón Jugar Mano
    if (teclaPresionada === CONTROLES_JUEGO.PLAY.toLowerCase() || (CONTROLES_JUEGO.PLAY === 'Enter' && evento.key === 'Enter')) {
        evento.preventDefault();
        document.getElementById('playBtn').click();
    }
    // 2. Botón Descartar (Evita retroceder de página en navegadores antiguos)
    else if (teclaPresionada === CONTROLES_JUEGO.DISCARD.toLowerCase() || (CONTROLES_JUEGO.DISCARD === 'Backspace' && evento.key === 'Backspace')) {
        evento.preventDefault();
        document.getElementById('discardBtn').click();
    }
    // 3. Botón X (Deseleccionar todo / Cancelar selección)
    else if (teclaPresionada === CONTROLES_JUEGO.CANCEL.toLowerCase() || (CONTROLES_JUEGO.CANCEL === 'SPACE' && evento.code === 'Space')) {
        evento.preventDefault(); // Evita que el espacio haga scroll hacia abajo en la pantalla
        document.getElementById('cancelSelect').click();
    }
    // 4. Botón Ordenar por Categoría / Palo
    else if (teclaPresionada === CONTROLES_JUEGO.SORT.toLowerCase()) {
        document.getElementById('sortBtn').click();
    }
    // 5. Botón Abrir Baraja
    else if (teclaPresionada === CONTROLES_JUEGO.DECK.toLowerCase()) {
        document.getElementById('deckBtn').click();
    }
});

document.addEventListener("DOMContentLoaded", () => {
  sincronizarTipografiaPantallaCarga();
  const barra = document.getElementById("barra-progreso");
  const contador = document.getElementById("contador");
  const pantallaCarga = document.getElementById("pantallacarga");
  const juegoEstablecido = document.getElementById("tu-juego-establecido");
  const mensajeInicio = document.getElementById("mensaje-inicio");
  let progreso = 0;
  let cargaCompleta = false;

  const intervalo = setInterval(() => {
    progreso += Math.floor(Math.random() * 4) + 1; 
    if (progreso >= 100) {
      progreso = 100;
      clearInterval(intervalo);
      cargaCompleta = true;
      if (mensajeInicio) mensajeInicio.style.display = "block";
      document.addEventListener("keydown", iniciarPartida);
      document.addEventListener("click", iniciarPartida);
    }
    if (barra) barra.value = progreso;
    if (contador) contador.textContent = `${progreso}%`;
  }, 30);

  function iniciarPartida() {
    if (cargaCompleta) {
      document.removeEventListener("keydown", iniciarPartida);
      document.removeEventListener("click", iniciarPartida);
      if (pantallaCarga) {
        pantallaCarga.style.opacity = "0";
        pantallaCarga.style.visibility = "hidden";
      }
      if (juegoEstablecido) juegoEstablecido.style.display = "block"; 
      
      start();
      sincronizarTipografiasTablero();
    }
  }
});
function sincronizarTipografiasTablero() {
  const modoFuente = localStorage.getItem("modoFuente") || "simplificado";
  const fuenteGlobal = localStorage.getItem("fuenteGlobal") || "'Times New Roman', Times, serif";
  const fuenteBotones = localStorage.getItem("fuenteBotones") || "'Times New Roman', Times, serif";
  const fuenteTextos = localStorage.getItem("fuenteTextos") || "'Times New Roman', Times, serif";
  const fuenteCuadros = localStorage.getItem("fuenteCuadros") || "'Times New Roman', Times, serif";
  const fuenteCartas = localStorage.getItem("fuenteCartas") || "'Times New Roman', Times, serif";
  const tamanoGlobal = localStorage.getItem("tamanoGlobal") || "14";
  const tamanoBotones = localStorage.getItem("tamanoBotones") || "19.6";
  const tamanoTextos = localStorage.getItem("tamanoTextos") || "14";
  const tamanoCuadros = localStorage.getItem("tamanoCuadros") || "13";
  const boldGlobal = localStorage.getItem("boldGlobal") === "true";
  const boldBotones = localStorage.getItem("boldBotones") === "true";
  const boldTextos = localStorage.getItem("boldTextos") === "true";
  const boldCuadros = localStorage.getItem("boldCuadros") === "true";
  const boldCartas = localStorage.getItem("boldCartas") !== "false";
  const textos = modoFuente === "simplificado"
    ? { fuente: fuenteGlobal, tamano: tamanoGlobal, bold: boldGlobal }
    : { fuente: fuenteTextos, tamano: tamanoTextos, bold: boldTextos };
  const botones = modoFuente === "simplificado"
    ? textos
    : { fuente: fuenteBotones, tamano: tamanoBotones, bold: boldBotones };
  const cuadros = modoFuente === "simplificado"
    ? textos
    : { fuente: fuenteCuadros, tamano: tamanoCuadros, bold: boldCuadros };
  const aplicar = (elemento, estilo) => {
    elemento.style.setProperty('font-family', estilo.fuente, 'important');
    elemento.style.setProperty('font-size', `${estilo.tamano}px`, 'important');
    elemento.style.setProperty('font-weight', estilo.bold ? 'bold' : 'normal', 'important');
  };
  const raizJuego = document.getElementById('tu-juego-establecido') || document.body;
  raizJuego.querySelectorAll('*').forEach(elemento => {
    if (elemento.closest('button')) aplicar(elemento, botones);
    else if (elemento.closest('.cuadro-marcador-retro, .visor-estatico-hueco, .visor-incrustado-9c, #muestraCuadro')) aplicar(elemento, cuadros);
    else aplicar(elemento, textos);
  });
  aplicar(raizJuego, textos);
  const cartas = raizJuego.querySelectorAll('.card');
  const tamanoCartas = localStorage.getItem("tamanoCartas") || "20";
  const tamanoPaloCarta = localStorage.getItem("tamanoPaloCarta") || "24";
  const anchoCarta = localStorage.getItem("anchoCarta") || "76";
  const altoCarta = localStorage.getItem("altoCarta") || "112";
  cartas.forEach(carta => {
    carta.style.setProperty('font-family', fuenteCartas, 'important');
    carta.style.setProperty('font-size', `${tamanoCartas}px`, 'important');
    carta.style.setProperty('font-weight', boldCartas ? 'bold' : 'normal', 'important');
    carta.style.setProperty('width', `${anchoCarta}px`, 'important');
    carta.style.setProperty('height', `${altoCarta}px`, 'important');
    carta.querySelectorAll(':scope > div:not(.suit):not(.order-badge)').forEach(letra => {
      letra.style.setProperty('font-family', fuenteCartas, 'important');
      letra.style.setProperty('font-size', `${tamanoCartas}px`, 'important');
      letra.style.setProperty('font-weight', boldCartas ? 'bold' : 'normal', 'important');
    });
    const palo = carta.querySelector('.suit');
    if (palo) {
      palo.style.setProperty('font-family', fuenteCartas, 'important');
      palo.style.setProperty('font-size', `${tamanoPaloCarta}px`, 'important');
      palo.style.setProperty('font-weight', boldCartas ? 'bold' : 'normal', 'important');
    }
  });
}

function sincronizarTipografiaPantallaCarga() {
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
  document.querySelectorAll('#texto-carga, #texto-carga *, #mensaje-inicio').forEach(elemento => {
    elemento.style.setProperty('font-family', familia, 'important');
    elemento.style.setProperty('font-size', `${tamano}px`, 'important');
    elemento.style.setProperty('font-weight', negrita ? 'bold' : 'normal', 'important');
  });
}

function cargarFuentesExternasEnPartida() {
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
      const yaExiste = Array.from(document.querySelectorAll('link[data-fuente-externa]'))
        .some(enlace => enlace.href === url);
      if (!yaExiste) {
        const enlace = document.createElement('link');
        enlace.rel = 'stylesheet';
        enlace.href = url;
        enlace.dataset.fuenteExterna = 'true';
        document.head.appendChild(enlace);
      }
    }
  });
}

cargarFuentesExternasEnPartida();
/* fin del script */
