/*BALAN v0.6.4 DX- menu.js - JavaScript de index.html*/

const reproductorMusica = document.getElementById("backgroundMusic");
const AVIVA_PASTORAL_PARAM = "avivaPastoral";
const activarAvivaPastoralEnMenu = new URLSearchParams(window.location.search).get(AVIVA_PASTORAL_PARAM) === "1";

if (activarAvivaPastoralEnMenu) {
    document.body.classList.add("aviva-pastoral-activa");
    document.querySelectorAll(".logocarga, .logo-menu").forEach(logo => {
        logo.src = "Data/Images/lbalango.png";
    });
    document.querySelectorAll("button").forEach(boton => boton.classList.add("brojo"));
    const observadorBotonesRojos = new MutationObserver(() => {
        document.querySelectorAll("button").forEach(boton => boton.classList.add("brojo"));
    });
    observadorBotonesRojos.observe(document.body, { childList: true, subtree: true });
}

function inyectarEstilosDinamicos() {
    const modoFuente = localStorage.getItem("modoFuente") || "simplificado";
    const fuenteGlobal = localStorage.getItem("fuenteGlobal") || "'Times New Roman', Times, serif";
    const fuenteBotones = localStorage.getItem("fuenteBotones") || "'Times New Roman', Times, serif";
    const fuenteTextos = localStorage.getItem("fuenteTextos") || "'Times New Roman', Times, serif";
    const fuenteCuadros = localStorage.getItem("fuenteCuadros") || "'Times New Roman', Times, serif";
    const tamanoGlobal = localStorage.getItem("tamanoGlobal") || "14";
    const tamanoBotones = localStorage.getItem("tamanoBotones") || "19.6";
    const tamanoTextos = localStorage.getItem("tamanoTextos") || "14";
    const tamanoCuadros = localStorage.getItem("tamanoCuadros") || "13";
    const boldTextos = localStorage.getItem("boldTextos") === "true";
    const boldCuadros = localStorage.getItem("boldCuadros") === "true";
    const boldBotones = localStorage.getItem("boldBotones") === "true";
    const boldGlobal = localStorage.getItem("boldGlobal") === "true";
    let contenedorEstilo = document.getElementById("estilo-fuentes-dinamico");
    if (!contenedorEstilo) {
        contenedorEstilo = document.createElement("style");
        contenedorEstilo.id = "estilo-fuentes-dinamico";
        document.head.appendChild(contenedorEstilo);
    }
    if (modoFuente === "simplificado") {
        contenedorEstilo.innerHTML = `
            body, body *,
            .menu-container, .title-area h1, .title-area p,
            .footer, .content-box, .menu-button, button, select, input {
                font-family: ${fuenteGlobal} !important;
                font-size: ${tamanoGlobal}px !important;
                font-weight: ${boldGlobal ? "bold" : "normal"} !important;
            }
        `;
    }
    else {
        contenedorEstilo.innerHTML = `
            body, body * {
                font-family: ${fuenteTextos} !important;
                font-size: ${tamanoTextos}px !important;
                font-weight: ${boldTextos ? "bold" : "normal"} !important;
            }

            .cuadro-marcador-retro, .cuadro-marcador-retro *,
            .visor-estatico-hueco, .visor-estatico-hueco *,
            .visor-incrustado-9c, .visor-incrustado-9c *,
            #muestraCuadro, #muestraCuadro * {
                font-family: ${fuenteCuadros} !important;
                font-size: ${tamanoCuadros}px !important;
                font-weight: ${boldCuadros ? "bold" : "normal"} !important;
            }

            #tu-menu-establecido button, #tu-menu-establecido button *,
            #contentBox button, #contentBox button * {
                font-family: ${fuenteBotones} !important;
                font-size: ${tamanoBotones}px !important;
                font-weight: ${boldBotones ? "bold" : "normal"} !important;
            }
        `;
    }
}

inyectarEstilosDinamicos();
document.addEventListener("DOMContentLoaded", () => {
    const barraProgreso = document.getElementById("barra-progreso");
    const indicadorContador = document.getElementById("contador");
    const capaCarga = document.getElementById("pantallacarga");
    const contenedorMenu = document.getElementById("tu-menu-establecido");
    const letreroMensaje = document.getElementById("mensaje-inicio");
    const claveVisitasMenu = "balanMenuVisitasDX";
    let visitasMenuEnMemoria = 0;

    function configurarMusicaDeEntrada() {
        if (!reproductorMusica) return;
        let visitaActual = visitasMenuEnMemoria;
        try {
            visitaActual = Number(sessionStorage.getItem(claveVisitasMenu)) || 0;
            sessionStorage.setItem(claveVisitasMenu, String(visitaActual + 1));
        } catch (error) {
            visitasMenuEnMemoria++;
        }
        const nombreMusica = visitaActual % 2 === 0 ? "mmenu1" : "mmenu2";
        reproductorMusica.pause();
        reproductorMusica.currentTime = 0;
        reproductorMusica.src = `Data/Music/${nombreMusica}.mp3`;
        reproductorMusica.load();

        if (capaCarga && capaCarga.style.visibility === "hidden") {
            reproducirMusicaDeMenu();
        }
    }

    function reproducirMusicaDeMenu() {
        if (!reproductorMusica) return;
        const volumenGuardado = localStorage.getItem("volSlider");
        reproductorMusica.volume = volumenGuardado !== null ? parseFloat(volumenGuardado) / 100 : 0.5;
        reproductorMusica.play().catch(() => {
            window.addEventListener("pointerdown", () => reproductorMusica.play().catch(() => {}), { once: true });
        });
    }

    window.addEventListener("pageshow", configurarMusicaDeEntrada);
    window.addEventListener("pagehide", () => {
        if (!reproductorMusica) return;
        reproductorMusica.pause();
        reproductorMusica.currentTime = 0;
    });

    let valorProgreso = 0;
    let esCargaCompleta = false;
    const temporizadorCarga = setInterval(() => {
        valorProgreso += Math.floor(Math.random() * 3) + 1;
        if (valorProgreso >= 100) {
            valorProgreso = 100;
            clearInterval(temporizadorCarga);
            activarModoEspera();
        }
        if (barraProgreso) barraProgreso.value = valorProgreso;
        if (indicadorContador) indicadorContador.textContent = `${valorProgreso}%`;
    }, 40);

    function activarModoEspera() {
        esCargaCompleta = true;
        if (letreroMensaje) letreroMensaje.style.display = "block";
        document.addEventListener("keydown", removerPantallaCarga);
        document.addEventListener("click", removerPantallaCarga);
    }

    function removerPantallaCarga() {
        if (esCargaCompleta) {
            document.removeEventListener("keydown", removerPantallaCarga);
            document.removeEventListener("click", removerPantallaCarga);
            if (capaCarga) {
                capaCarga.style.opacity = "0";
                capaCarga.style.visibility = "hidden";
            }

            if (contenedorMenu) contenedorMenu.style.display = "block";
            
            if (reproductorMusica) {
                if (activarAvivaPastoralEnMenu && window.iniciarAvivaPastoral) {
                    reproductorMusica.pause();
                    window.iniciarAvivaPastoral();
                } else {
                    reproducirMusicaDeMenu();
                }
            }

            if ('mediaSession' in navigator) {
            const rutaBase = window.location.href.substring(0, window.location.href.lastIndexOf('/') + 1);
            navigator.mediaSession.metadata = new MediaMetadata({
                title: 'BALAN',
                artist: 'Alan Conteiro',
                album: 'Balatro HTML',
                artwork: [
                    { src: rutaBase + 'Data/Images/lbalanpest.png', sizes: '128x128', type: 'image/png' },
                    { src: rutaBase + 'Data/Images/lbalan.png', sizes: '256x256', type: 'image/png' }
                    ]
                });
            }
        }
    }
});

document.getElementById('playBtn').onclick = () => {
    if (activarAvivaPastoralEnMenu) {
        window.detenerAvivaPastoral?.();
        window.history.replaceState(null, "", window.location.pathname + window.location.hash);
    }
    window.location.href = 'Data/game.html';
};

document.getElementById('creditsBtn').onclick = () => {
    const cajaContenido = document.getElementById('contentBox');
    if (cajaContenido) cajaContenido.className = "content-box cuadro-relieve-salido";
    cajaContenido.innerHTML = `
        <h2>CRÉDITOS</h2>
        <p>Desarrollo del proyecto:</p>
        <p>Alan Conteiro</p>
        <p>Diseño del botón:</p>
        <p>MudOnTire</p>
        <p>CodePen: @mudontire</p>
    `;
};

document.getElementById('settingsBtn').onclick = () => {
    const cajaContenido = document.getElementById('contentBox');
    if (cajaContenido) cajaContenido.className = "content-box cuadro-relieve-salido";
    const volumenActual = Math.round(reproductorMusica.volume * 100);

    let controlesHabilitados = localStorage.getItem('controlesHabilitados') !== 'false';
    const teclaJugar = localStorage.getItem('keyPlay') || 'Enter';
    const teclaDescartar = localStorage.getItem('keyDiscard') || 'Backspace';
    const teclaCancelar = localStorage.getItem('keyCancel') || 'SPACE';
    const teclaOrdenar = localStorage.getItem('keySort') || 'Q';
    const teclaBaraja = localStorage.getItem('keyDeck') || 'E';

    let modoFuente = localStorage.getItem('modoFuente') || 'simplificado';
    let fuenteGlobal = localStorage.getItem('fuenteGlobal') || "'Times New Roman', Times, serif";
    let fuenteBotones = localStorage.getItem('fuenteBotones') || "'Times New Roman', Times, serif";
    let fuenteTextos = localStorage.getItem('fuenteTextos') || "'Times New Roman', Times, serif";
    let fuenteCuadros = localStorage.getItem('fuenteCuadros') || "'Times New Roman', Times, serif";
    let fuenteCartas = localStorage.getItem('fuenteCartas') || "'Times New Roman', Times, serif";

    const fuentesBase = [
    { id: 'base-times-new-roman', nombre: 'Times New Roman', valor: "'Times New Roman', Times, serif" },
    { id: 'base-arial', nombre: 'Arial', valor: "Arial, Helvetica, sans-serif" },
    { id: 'base-courier-new', nombre: 'Courier New', valor: "'Courier New', Courier, monospace" },
    { id: 'base-lucida-console', nombre: 'Lucida Console', valor: "'Lucida Console', Monaco, monospace" },
    { id: 'base-verdana', nombre: 'Verdana', valor: "Verdana, Geneva, sans-serif" },
    { id: 'base-trebuchet-ms', nombre: 'Trebuchet MS', valor: "'Trebuchet MS', Helvetica, sans-serif" },
    { id: 'base-comic-sans-ms', nombre: 'Comic Sans MS', valor: "'Comic Sans MS', cursive, sans-serif" }
];

const listaFuentesExternas = JSON.parse(localStorage.getItem('fuentesexternas')) || [];

// Dar un ID permanente a las fuentes externas que ya existían
let huboCambiosIds = false;

listaFuentesExternas.forEach(f => {
    if (!f.id) {
        f.id = 'ext-' + Date.now() + '-' + Math.random().toString(36).substring(2, 8);
        huboCambiosIds = true;
    }
});

if (huboCambiosIds) {
    localStorage.setItem('fuentesexternas', JSON.stringify(listaFuentesExternas));
}

// Orden predeterminado: primero las fuentes base y después las externas
let ordenFuentes = JSON.parse(localStorage.getItem('ordenFuentes'));

if (!Array.isArray(ordenFuentes)) {
    ordenFuentes = [
        ...fuentesBase.map(f => f.id),
        ...listaFuentesExternas.map(f => f.id)
    ];

    localStorage.setItem('ordenFuentes', JSON.stringify(ordenFuentes));
}

// Agregar automáticamente fuentes nuevas que todavía no estén en el orden
listaFuentesExternas.forEach(f => {
    if (!ordenFuentes.includes(f.id)) {
        ordenFuentes.push(f.id);
    }
});

// Limpiar del orden IDs que ya no existen
const idsExistentes = new Set([
    ...fuentesBase.map(f => f.id),
    ...listaFuentesExternas.map(f => f.id)
]);

ordenFuentes = ordenFuentes.filter(id => idsExistentes.has(id));

localStorage.setItem('ordenFuentes', JSON.stringify(ordenFuentes));

const fuentesDisponibles = [];

ordenFuentes.forEach(id => {
    const fuenteBase = fuentesBase.find(f => f.id === id);

    if (fuenteBase) {
        fuentesDisponibles.push(fuenteBase);
        return;
    }

    const fuenteExterna = listaFuentesExternas.find(f => f.id === id);

    if (fuenteExterna) {
        fuentesDisponibles.push({
            id: fuenteExterna.id,
            nombre: fuenteExterna.nombre,
            valor: `'${fuenteExterna.nombre}', sans-serif`,
            externa: true
        });
    }
});
const generarListaOpciones = (fuenteSeleccionada) => {
    return fuentesDisponibles.map(f => `<option value="${f.valor}" ${f.valor === fuenteSeleccionada ? 'selected' : ''}>${f.nombre}</option>`).join('');
};
document.getElementById('contentBox').innerHTML = `
        <h2>CONFIGURACIÓN</h2>
        <p><strong>Musica de Fondo:</strong></p>
        <div class="volume-control" style="margin-bottom: 20px;">
            <label for="volSlider">Música de fondo: </label>
            <input type="range" id="volSlider" min="0" max="100" value="${volumenActual}">
            <span id="volPorcentaje">${volumenActual}%</span>
        </div>

        <hr style="border: 0; border-top: 1px solid rgba(255,255,255,0.2); margin: 15px 0;">

        <section class="card-settings" aria-labelledby="tituloPersonalizarCartas">
            <strong id="tituloPersonalizarCartas">Personalizar Cartas:</strong>
            <div class="card-settings-fields">
                <div class="card-setting-row">
                    <label for="selectFuenteCartas">Fuente de la carta:</label>
                    <div class="cuadro-marcador-retro card-setting-select"><select id="selectFuenteCartas">${generarListaOpciones(fuenteCartas)}</select></div>
                    <button type="button" class="botonredondo bgris card-bold-button" id="boldCartasBtn" aria-label="Alternar negrita en las cartas" aria-pressed="${localStorage.getItem('boldCartas') !== 'false' ? 'true' : 'false'}">${localStorage.getItem('boldCartas') !== 'false' ? 'B' : 'N'}</button>
                </div>
                <div class="card-setting-row">
                    <label for="tamanoFuenteCartas">Tamaño de Fuente de Carta:</label>
                    <div class="cuadro-marcador-retro card-setting-number"><input type="number" id="tamanoFuenteCartas" min="8" max="48" step="1" value="${localStorage.getItem('tamanoCartas') || '20'}" aria-label="Tamaño de fuente de la carta"></div>
                </div>
                <div class="card-setting-row">
                    <label for="tamanoPaloCarta">Tamaño de Palo de Carta:</label>
                    <div class="cuadro-marcador-retro card-setting-number"><input type="number" id="tamanoPaloCarta" min="8" max="64" step="1" value="${localStorage.getItem('tamanoPaloCarta') || '24'}" aria-label="Tamaño del palo de la carta"></div>
                </div>
                <div class="card-setting-row card-size-row">
                    <span>Tamaño:</span>
                    <label for="anchoCarta">X:</label>
                    <div class="cuadro-marcador-retro card-setting-number"><input type="number" id="anchoCarta" min="50" max="140" step="1" value="${localStorage.getItem('anchoCarta') || '76'}" aria-label="Ancho de la carta"></div>
                    <label for="altoCarta">Y:</label>
                    <div class="cuadro-marcador-retro card-setting-number"><input type="number" id="altoCarta" min="70" max="200" step="1" value="${localStorage.getItem('altoCarta') || '112'}" aria-label="Alto de la carta"></div>
                </div>
            </div>
            <div class="card-preview-wrap">
                <div class="card corazones muestra-carta" id="muestraCarta" aria-label="Vista previa de carta de corazones"><div>A</div><div class="suit">♥</div><div>A</div></div>
            </div>
        </section>
        <div class="card-settings-apply"><button class="botonredondo bgris" id="aplicarCartasBtn" style="width: 160px; height: 50px; font-size: 1rem;">APLICAR</button></div>

        <hr style="border: 0; border-top: 1px solid rgba(255,255,255,0.2); margin: 15px 0;">

        <p><strong>Personalizar Fuentes:</strong></p>
        <div style="margin-bottom: 15px; display: flex; gap: 15px; align-items: center;">
            <span>Modo de Fuentes:</span>
            <button class="botonredondo bgris" id="btnModoFuente" style="width: 170px; height: 46px; font-size: 1rem;">
                ${modoFuente === 'simplificado' ? 'SIMPLIFICADO' : 'AVANZADO'}
            </button>
        </div>

        <!-- Simplificado -->
        <div id="panelFuentesSimplificado" style="display: ${modoFuente === 'simplificado' ? 'block' : 'none'}; margin-bottom: 20px;">
            <div style="display: flex; align-items: center; gap: 15px;">
                <span>Fuente de textos:</span>
                <div class="cuadro-marcador-retro" style="width: 220px; height: 40px; padding: 0 10px; display: flex; align-items: center; box-sizing: border-box;">
                    <select id="selectFuenteGlobal" style="background: transparent; color: #fff; border: none; font-size: 14px; cursor: pointer; outline: none; width: 100%; font-family: inherit;">
                        ${generarListaOpciones(fuenteGlobal)}
                    </select>
                </div>
            </div>
            <div style="display: flex; align-items: center; gap: 15px; margin-top: 12px;">
                <span>Tamaño del texto:</span>
                <div class="cuadro-marcador-retro" style="width: 100px; height: 40px; padding: 0 8px; display: flex; align-items: center; box-sizing: border-box;">
                    <input type="number" id="tamanoFuenteGlobal" min="6" max="72" step="1" value="${localStorage.getItem('tamanoGlobal') || '14'}" aria-label="Tamaño general de fuente" style="width: 100%; min-width: 0; background: transparent; color: #fff; border: none; outline: none; box-shadow: none; font-size: 14px;">
                </div>
            <button type="button" class="botonredondo bgris" id="boldGlobalBtn" aria-pressed="${localStorage.getItem('boldGlobal') === 'true' ? 'true' : 'false'}" style="width: 68px; height: 40px; flex-shrink: 0; font-size: 12px;">N</button>
            </div>
        </div>

        <!-- Avanzado -->
        <div id="panelFuentesAvanzado" style="display: ${modoFuente === 'avanzado' ? 'block' : 'none'}; margin-bottom: 20px;">
            <div style="display: flex; flex-direction: column; gap: 12px; width: 100%; max-width: 480px;">
                <!-- Textos -->
                <div style="display: flex; align-items: center; gap: 8px; width: 100%;">
                    <span style="width: 85px; flex-shrink: 0;">Textos:</span>
                    <div class="cuadro-marcador-retro" style="flex: 1; min-width: 0; max-width: 190px; height: 40px; padding: 0 8px; display: flex; align-items: center; box-sizing: border-box;">
                        <select id="selectFuenteTextos" aria-label="Fuente de texto normal" style="background: transparent; color: #fff; border: none; font-size: 14px; cursor: pointer; outline: none; width: 100%; min-width: 0; font-family: inherit;">
                            ${generarListaOpciones(fuenteTextos)}
                        </select>
                    </div>
                    <div class="cuadro-marcador-retro" style="width: 68px; flex-shrink: 0; height: 40px; padding: 0 6px; display: flex; align-items: center; box-sizing: border-box;">
                        <input type="number" id="tamanoFuenteTextos" min="6" max="72" step="1" value="${localStorage.getItem('tamanoTextos') || '14'}" aria-label="Tamaño del texto normal" style="width: 100%; min-width: 0; background: transparent; color: #fff; border: none; outline: none; box-shadow: none; font-size: 14px;">
                    </div>
                    <button type="button" class="botonredondo bgris" id="boldTextosBtn" aria-pressed="${localStorage.getItem('boldTextos') === 'true' ? 'true' : 'false'}" style="width: 48px; height: 40px; flex-shrink: 0; font-size: 12px;">N</button>
                </div>
                <!-- Cuadros -->
                <div style="display: flex; align-items: center; gap: 8px; width: 100%;">
                    <span style="width: 85px; flex-shrink: 0;">Cuadros:</span>
                    <div class="cuadro-marcador-retro" style="flex: 1; min-width: 0; max-width: 190px; height: 40px; padding: 0 8px; display: flex; align-items: center; box-sizing: border-box;">
                        <select id="selectFuenteCuadros" aria-label="Fuente de texto de cuadro" style="background: transparent; color: #fff; border: none; font-size: 14px; cursor: pointer; outline: none; width: 100%; min-width: 0; font-family: inherit;">
                            ${generarListaOpciones(fuenteCuadros)}
                        </select>
                    </div>
                    <div class="cuadro-marcador-retro" style="width: 68px; flex-shrink: 0; height: 40px; padding: 0 6px; display: flex; align-items: center; box-sizing: border-box;">
                        <input type="number" id="tamanoFuenteCuadros" min="6" max="72" step="1" value="${localStorage.getItem('tamanoCuadros') || '13'}" aria-label="Tamaño del texto de cuadro" style="width: 100%; min-width: 0; background: transparent; color: #fff; border: none; outline: none; box-shadow: none; font-size: 14px;">
                    </div>
                    <button type="button" class="botonredondo bgris" id="boldCuadrosBtn" aria-pressed="${localStorage.getItem('boldCuadros') === 'true' ? 'true' : 'false'}" style="width: 48px; height: 40px; flex-shrink: 0; font-size: 12px;">N</button>
                </div>
                <!-- Botones -->
                <div style="display: flex; align-items: center; gap: 8px; width: 100%;">
                    <span style="width: 85px; flex-shrink: 0;">Botones:</span>
                    <div class="cuadro-marcador-retro" style="flex: 1; min-width: 0; max-width: 190px; height: 40px; padding: 0 8px; display: flex; align-items: center; box-sizing: border-box;">
                        <select id="selectFuenteBotones" aria-label="Fuente de texto de botón" style="background: transparent; color: #fff; border: none; font-size: 14px; cursor: pointer; outline: none; width: 100%; min-width: 0; font-family: inherit;">
                            ${generarListaOpciones(fuenteBotones)}
                        </select>
                    </div>
                    <div class="cuadro-marcador-retro" style="width: 68px; flex-shrink: 0; height: 40px; padding: 0 6px; display: flex; align-items: center; box-sizing: border-box;">
                        <input type="number" id="tamanoFuenteBotones" min="6" max="72" step="1" value="${localStorage.getItem('tamanoBotones') || '19.6'}" aria-label="Tamaño del texto de botón" style="width: 100%; min-width: 0; background: transparent; color: #fff; border: none; outline: none; box-shadow: none; font-size: 14px;">
                    </div>
                    <button type="button" class="botonredondo bgris" id="boldBotonesBtn" aria-pressed="${localStorage.getItem('boldBotones') === 'true' ? 'true' : 'false'}" style="width: 48px; height: 40px; flex-shrink: 0; font-size: 12px;">N</button>
                </div>
            </div>
            <p style="font-size: 12px; color: #aaa; margin: 8px 0 0;">Cada fila permite elegir la fuente, ajustar su tamaño y activar o desactivar la negrita.</p>
        </div>
        <div class="cuadro-marcador-retro" id="cajaMuestra" style="width: min(680px, 100%); margin-bottom: 20px; display: flex; flex-direction: row; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px; padding: 15px; height: auto;">
            <p id="muestraTexto" style="margin: 0; font-size: 14px; text-align: left;">Vista previa:</p>
            <div class="cuadro-relieve-salido" id="muestraCuadro" style="padding: 12px 20px; text-align: center; border-radius: 4px; font-size: 13px; font-weight: normal; min-width: 140px; box-sizing: border-box;">Texto en Cuadro</div>
            <button class="botonredondo bgris" id="muestraBoton" style="width: 160px; height: 40px; font-size: 0.95rem; cursor: default; flex-shrink: 0;">Texto en Botón</button>
        </div>
        <div style="display: flex; gap: 15px; margin-bottom: 20px; flex-wrap: wrap;">
            <button class="botonredondo bgris" id="aplicarFuentesBtn" style="width: 160px; height: 50px; font-size: 1rem;">APLICAR</button>
            <button class="botonredondo bgris" id="botonfuentes" style="width: 160px; height: 50px; font-size: 1rem;">AGREGAR</button>
            <button class="botonredondo bgris" id="botongestionar" style="width: 160px; height: 50px; font-size: 1rem;">GESTIONAR</button>
        </div>

        <hr style="border: 0; border-top: 1px solid rgba(255,255,255,0.2); margin: 15px 0;">

        <div style="display: flex; flex-direction: row; flex-wrap: wrap; gap: 20px; align-items: center; margin-bottom: 25px; width: 100%;">
            <div style="display: flex; flex-direction: column; gap: 8px; flex-shrink: 0;">
                <strong style="font-size: 15px;">Habilitar Controles:</strong>
                <button class="botonredondo ${controlesHabilitados ? 'berde' : 'brojo'}" id="toggleControlesBtn" style="width: 160px; height: 50px; font-size: 0.95rem;">
                    ${controlesHabilitados ? 'HABILITADO' : 'DESHABILITADO'}
                </button>
            </div>
            <div id="bloqueArchivosGestion" style="display: ${controlesHabilitados ? 'flex' : 'none'}; flex-direction: row; gap: 12px; align-items: flex-end; flex-wrap: wrap;">
                <button class="botonredondo berde" id="saveFileBtn" style="width: 160px; font-size: 0.85rem; height: 50px;">GUARDAR</button>
                <button class="botonredondo bazul" id="loadFileBtn" style="width: 160px; font-size: 0.85rem; height: 50px;">CARGAR</button>
                <button class="botonredondo bamarillo" id="defaultBtn" style="width: 160px; font-size: 0.85rem; height: 50px;">PREDETERMINADO</button>
            </div>
        </div>

        <div id="wrapperControles" style="display: ${controlesHabilitados ? 'block' : 'none'};">
            <p style="font-size: 14px; color: #aaa; margin-bottom: 15px;">Haz clic en un botón y presiona cualquier tecla para cambiarla:</p>
            <div class="controles-config" style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 25px;">
                
                <!--Jugar Mano-->
                <div style="display: flex; justify-content: space-between; width: 340px; align-items: center;">
                    <span>Jugar Mano:</span>
                    <button class="botonredondo bgris" id="btnKeyPlay" style="width: 110px; height: 40px; font-size: 0.95rem; text-transform: uppercase;">${teclaJugar}</button>
                </div>
                
                <!--Descartar-->
                <div style="display: flex; justify-content: space-between; width: 340px; align-items: center;">
                    <span>Descartar:</span>
                    <button class="botonredondo bgris" id="btnKeyDiscard" style="width: 110px; height: 40px; font-size: 0.95rem; text-transform: uppercase;">${teclaDescartar}</button>
                </div>
                
                <!--Cancelar-->
                <div style="display: flex; justify-content: space-between; width: 340px; align-items: center;">
                    <span>Deseleccionar todo (X):</span>
                    <button class="botonredondo bgris" id="btnKeyCancel" style="width: 110px; height: 40px; font-size: 0.95rem; text-transform: uppercase;">${teclaCancelar}</button>
                </div>
                
                <!--Ordenar-->
                <div style="display: flex; justify-content: space-between; width: 340px; align-items: center;">
                    <span>Categoría / Palo:</span>
                    <button class="botonredondo bgris" id="btnKeySort" style="width: 110px; height: 40px; font-size: 0.95rem; text-transform: uppercase;">${teclaOrdenar}</button>
                </div>
                
                <!--Baraja-->
                <div style="display: flex; justify-content: space-between; width: 340px; align-items: center;">
                    <span>Ver Baraja:</span>
                    <button class="botonredondo bgris" id="btnKeyDeck" style="width: 110px; height: 40px; font-size: 0.95rem; text-transform: uppercase;">${teclaBaraja}</button>
                </div>
            </div>
        </div>
        <input type="file" id="hiddenFileInput" accept=".txt" style="display: none;">`;

    let fuenteGlobalTemp = fuenteGlobal;
    let fuenteBotonesTemp = fuenteBotones;
    let fuenteTextosTemp = fuenteTextos;
    let fuenteCuadrosTemp = fuenteCuadros;
    let fuenteCartasTemp = fuenteCartas;

    let tamanoGlobalTemp = localStorage.getItem('tamanoGlobal') || '14';
    let tamanoBotonesTemp = localStorage.getItem('tamanoBotones') || '19.6';
    let tamanoTextosTemp = localStorage.getItem('tamanoTextos') || '14';
    let tamanoCuadrosTemp = localStorage.getItem('tamanoCuadros') || '13';
    let tamanoCartasTemp = localStorage.getItem('tamanoCartas') || '20';
    let tamanoPaloCartaTemp = localStorage.getItem('tamanoPaloCarta') || '24';
    let anchoCartaTemp = localStorage.getItem('anchoCarta') || '76';
    let altoCartaTemp = localStorage.getItem('altoCarta') || '112';

    let boldGlobalTemp = localStorage.getItem('boldGlobal') === 'true';
    let boldTextosTemp = localStorage.getItem('boldTextos') === 'true';
    let boldCuadrosTemp = localStorage.getItem('boldCuadros') === 'true';
    let boldBotonesTemp = localStorage.getItem('boldBotones') === 'true';
    let boldCartasTemp = localStorage.getItem('boldCartas') !== 'false';

        const actualizarCajaMuestra = () => {
            const elementoTexto = document.getElementById('muestraTexto');
            const elementoCuadro = document.getElementById('muestraCuadro');
            const elementoBoton = document.getElementById('muestraBoton');
            const elementoCarta = document.getElementById('muestraCarta');

            if (modoFuente === 'simplificado') {
                if (elementoTexto) {
                    elementoTexto.style.setProperty('font-family', fuenteGlobalTemp, 'important');
                    elementoTexto.style.setProperty('font-size', `${tamanoGlobalTemp}px`, 'important');
                    elementoTexto.style.setProperty('font-weight', boldGlobalTemp ? 'bold' : 'normal', 'important');
                }

                if (elementoCuadro) {
                    elementoCuadro.style.setProperty('font-family', fuenteGlobalTemp, 'important');
                    elementoCuadro.style.setProperty('font-size', `${tamanoGlobalTemp}px`, 'important');
                    elementoCuadro.style.setProperty('font-weight', boldGlobalTemp ? 'bold' : 'normal', 'important');
                }

                if (elementoBoton) {
                    elementoBoton.style.setProperty('font-family', fuenteGlobalTemp, 'important');
                    elementoBoton.style.setProperty('font-size', `${tamanoGlobalTemp}px`, 'important');
                    elementoBoton.style.setProperty('font-weight', boldGlobalTemp ? 'bold' : 'normal', 'important');
                }
            }
            else {
                if (elementoTexto) {
                    elementoTexto.style.setProperty('font-family', fuenteTextosTemp, 'important');
                    elementoTexto.style.setProperty('font-size', `${tamanoTextosTemp}px`, 'important');
                    elementoTexto.style.setProperty('font-weight',boldTextosTemp ? 'bold' : 'normal','important');
                }

                if (elementoCuadro) {
                    elementoCuadro.style.setProperty('font-family', fuenteCuadrosTemp, 'important');
                    elementoCuadro.style.setProperty('font-size', `${tamanoCuadrosTemp}px`, 'important');
                    elementoCuadro.style.setProperty('font-weight',boldCuadrosTemp ? 'bold' : 'normal','important');
                }

                if (elementoBoton) {
                    elementoBoton.style.setProperty('font-family', fuenteBotonesTemp, 'important');
                    elementoBoton.style.setProperty('font-size', `${tamanoBotonesTemp}px`, 'important');
                    elementoBoton.style.setProperty('font-weight',boldBotonesTemp ? 'bold' : 'normal','important');
                }
        }
        if (elementoCarta) {
            elementoCarta.style.setProperty('font-family', fuenteCartasTemp, 'important');
            elementoCarta.style.setProperty('font-size', `${tamanoCartasTemp}px`, 'important');
            elementoCarta.style.setProperty('font-weight', boldCartasTemp ? 'bold' : 'normal', 'important');
            elementoCarta.style.setProperty('width', `${anchoCartaTemp}px`, 'important');
            elementoCarta.style.setProperty('height', `${altoCartaTemp}px`, 'important');
            const paloMuestra = elementoCarta.querySelector('.suit');
            elementoCarta.querySelectorAll(':scope > div:not(.suit)').forEach(letra => {
                letra.style.setProperty('font-family', fuenteCartasTemp, 'important');
                letra.style.setProperty('font-size', `${tamanoCartasTemp}px`, 'important');
                letra.style.setProperty('font-weight', boldCartasTemp ? 'bold' : 'normal', 'important');
            });
            if (paloMuestra) {
                paloMuestra.style.setProperty('font-family', fuenteCartasTemp, 'important');
                paloMuestra.style.setProperty('font-size', `${tamanoPaloCartaTemp}px`, 'important');
                paloMuestra.style.setProperty('font-weight', boldCartasTemp ? 'bold' : 'normal', 'important');
            }
        }
    };

    actualizarCajaMuestra();

    const conectarCampoTamano = (id, obtenerValor, valorPredeterminado, minimo = 6, maximo = 72) => {
        const campo = document.getElementById(id);
        if (!campo) return;
        campo.addEventListener('input', () => {
            const valor = campo.value.trim();
            if (valor === '') return;
            const numero = Number(valor);
            if (!Number.isFinite(numero) || numero < minimo || numero > maximo) return;
            obtenerValor(numero.toString());
            actualizarCajaMuestra();
        });
        campo.addEventListener('change', () => {
            const numero = Number(campo.value);
            if (campo.value.trim() === '' || !Number.isFinite(numero)) {
                campo.value = valorPredeterminado;
            }
            else {
                campo.value = Math.min(maximo, Math.max(minimo, numero)).toString();
            }
            obtenerValor(campo.value);
            actualizarCajaMuestra();
        });
    };
    conectarCampoTamano('tamanoFuenteGlobal', valor => {
        tamanoGlobalTemp = valor;
        tamanoBotonesTemp = valor;
        tamanoTextosTemp = valor;
        tamanoCuadrosTemp = valor;
    }, '14');

    conectarCampoTamano('tamanoFuenteBotones', valor => {
        tamanoBotonesTemp = valor;
    }, '19.6');

    conectarCampoTamano('tamanoFuenteTextos', valor => {
        tamanoTextosTemp = valor;
    }, '14');

    conectarCampoTamano('tamanoFuenteCuadros', valor => {
        tamanoCuadrosTemp = valor;
    }, '13');
    conectarCampoTamano('tamanoFuenteCartas', valor => {
        tamanoCartasTemp = valor;
    }, '20', 8, 48);

    const conectarDimensionCarta = (id, obtenerValor, predeterminado, minimo, maximo) => {
        const campo = document.getElementById(id);
        if (!campo) return;
        const aplicarDimension = () => {
            const numero = Number(campo.value);
            if (campo.value.trim() === '' || !Number.isFinite(numero)) campo.value = predeterminado;
            campo.value = String(Math.min(maximo, Math.max(minimo, Number(campo.value))));
            obtenerValor(campo.value);
            actualizarCajaMuestra();
        };
        campo.addEventListener('input', () => {
            const numero = Number(campo.value);
            if (campo.value.trim() === '' || !Number.isFinite(numero) || numero < minimo || numero > maximo) return;
            obtenerValor(campo.value);
            actualizarCajaMuestra();
        });
        campo.addEventListener('change', aplicarDimension);
    };
    conectarDimensionCarta('anchoCarta', valor => { anchoCartaTemp = valor; }, '76', 50, 140);
    conectarDimensionCarta('altoCarta', valor => { altoCartaTemp = valor; }, '112', 70, 200);

    conectarCampoTamano('tamanoPaloCarta', valor => { tamanoPaloCartaTemp = valor; }, '24', 8, 64);

    const selectorFuenteCartas = document.getElementById('selectFuenteCartas');
    if (selectorFuenteCartas) selectorFuenteCartas.onchange = evento => {
        fuenteCartasTemp = evento.target.value;
        actualizarCajaMuestra();
    };
    const botonBoldCartas = document.getElementById('boldCartasBtn');
    if (botonBoldCartas) botonBoldCartas.onclick = () => {
        boldCartasTemp = !boldCartasTemp;
        botonBoldCartas.textContent = boldCartasTemp ? 'B' : 'N';
        botonBoldCartas.setAttribute('aria-pressed', String(boldCartasTemp));
        actualizarCajaMuestra();
    };
    document.getElementById('btnModoFuente').onclick = () => {
        modoFuente = modoFuente === 'simplificado' ? 'avanzado' : 'simplificado';
        localStorage.setItem('modoFuente', modoFuente);
        document.getElementById('settingsBtn').click();
    };
    if (modoFuente === 'simplificado') {
        const selectorGlobal = document.getElementById('selectFuenteGlobal');
        if (selectorGlobal) {
            selectorGlobal.onchange = (e) => {
                fuenteGlobalTemp = e.target.value;
                fuenteBotonesTemp = fuenteGlobalTemp;
                fuenteTextosTemp = fuenteGlobalTemp;
                fuenteCuadrosTemp = fuenteGlobalTemp;
                actualizarCajaMuestra();
            };
            const botonBoldGlobal = document.getElementById('boldGlobalBtn');
            if (botonBoldGlobal) {
                const actualizarEstado = () => {
                    botonBoldGlobal.textContent = boldGlobalTemp ? 'B' : 'N';
                    botonBoldGlobal.setAttribute('aria-pressed', String(boldGlobalTemp));
                };
                actualizarEstado();
                botonBoldGlobal.onclick = () => {
                    boldGlobalTemp = !boldGlobalTemp;
                    actualizarEstado();
                    actualizarCajaMuestra();
                };
            }
        }
    }
    else {
        const selectorBotones = document.getElementById('selectFuenteBotones');
        const selectorTextos = document.getElementById('selectFuenteTextos');
        const selectorCuadros = document.getElementById('selectFuenteCuadros');
        if (selectorBotones) {
            selectorBotones.onchange = (e) => {
                fuenteBotonesTemp = e.target.value;
                actualizarCajaMuestra();
            };
        }
        if (selectorTextos) {
            selectorTextos.onchange = (e) => {
                fuenteTextosTemp = e.target.value;
                actualizarCajaMuestra();
            };
        }
        if (selectorCuadros) {
            selectorCuadros.onchange = (e) => {
                fuenteCuadrosTemp = e.target.value;
                actualizarCajaMuestra();
            };
        }
        // Botón de negrita para textos
        const botonBoldTextos = document.getElementById('boldTextosBtn');
        if (botonBoldTextos) {
            const actualizarEstado = () => {
                botonBoldTextos.textContent = boldTextosTemp ? 'B' : 'N';
                botonBoldTextos.setAttribute('aria-pressed', String(boldTextosTemp));
            };

            actualizarEstado();

            botonBoldTextos.onclick = () => {
                boldTextosTemp = !boldTextosTemp;
                actualizarEstado();
                actualizarCajaMuestra();
            };
        }

        // Botón de negrita para cuadros
        const botonBoldCuadros = document.getElementById('boldCuadrosBtn');

        if (botonBoldCuadros) {
            const actualizarEstado = () => {
                botonBoldCuadros.textContent = boldCuadrosTemp ? 'B' : 'N';
                botonBoldCuadros.setAttribute('aria-pressed', String(boldCuadrosTemp));
            };

            actualizarEstado();

            botonBoldCuadros.onclick = () => {
                boldCuadrosTemp = !boldCuadrosTemp;
                actualizarEstado();
                actualizarCajaMuestra();
            };
        }

        // Botón de negrita para botones
        const botonBoldBotones = document.getElementById('boldBotonesBtn');

        if (botonBoldBotones) {
            const actualizarEstado = () => {
                botonBoldBotones.textContent = boldBotonesTemp ? 'B' : 'N';
                botonBoldBotones.setAttribute('aria-pressed', String(boldBotonesTemp));
            };
            actualizarEstado();
            botonBoldBotones.onclick = () => {
                boldBotonesTemp = !boldBotonesTemp;
                actualizarEstado();
                actualizarCajaMuestra();
            };
        }
    }
    document.getElementById('aplicarCartasBtn').onclick = () => {
        localStorage.setItem('fuenteCartas', fuenteCartasTemp);
        localStorage.setItem('tamanoCartas', tamanoCartasTemp);
        localStorage.setItem('tamanoPaloCarta', tamanoPaloCartaTemp);
        localStorage.setItem('anchoCarta', anchoCartaTemp);
        localStorage.setItem('altoCarta', altoCartaTemp);
        localStorage.setItem('boldCartas', String(boldCartasTemp));
        alert('Configuración de cartas aplicada');
    };

    document.getElementById('aplicarFuentesBtn').onclick = () => {
        localStorage.setItem('fuenteGlobal', fuenteGlobalTemp);
        localStorage.setItem('fuenteBotones', fuenteBotonesTemp);
        localStorage.setItem('fuenteTextos', fuenteTextosTemp);
        localStorage.setItem('fuenteCuadros', fuenteCuadrosTemp);

        localStorage.setItem('tamanoGlobal', tamanoGlobalTemp);
        localStorage.setItem('tamanoBotones', tamanoBotonesTemp);
        localStorage.setItem('tamanoTextos', tamanoTextosTemp);
        localStorage.setItem('tamanoCuadros', tamanoCuadrosTemp);

        localStorage.setItem('boldTextos', String(boldTextosTemp));
        localStorage.setItem('boldCuadros', String(boldCuadrosTemp));
        localStorage.setItem('boldBotones', String(boldBotonesTemp));
        localStorage.setItem('boldGlobal', String(boldGlobalTemp));
        inyectarEstilosDinamicos();
        alert("Configuración de fuentes aplicada");
    };
    const botonToggle = document.getElementById('toggleControlesBtn');
    const capaControles = document.getElementById('wrapperControles');

    if (botonToggle && capaControles) {
        botonToggle.onclick = () => {
            controlesHabilitados = !controlesHabilitados;
            localStorage.setItem('controlesHabilitados', controlesHabilitados);
            
            if (controlesHabilitados) {
                botonToggle.textContent = 'HABILITADO';
                botonToggle.className = 'botonredondo berde';
                capaControles.style.display = 'block';
            } else {
                botonToggle.textContent = 'DESHABILITADO';
                botonToggle.className = 'botonredondo brojo';
                capaControles.style.display = 'none';
            }
            document.getElementById('settingsBtn').click();
        };
    }

    const deslizadorVolumen = document.getElementById('volSlider');
    const etiquetaPorcentaje = document.getElementById('volPorcentaje');
    
    if (deslizadorVolumen && etiquetaPorcentaje) {
        deslizadorVolumen.oninput = (evento) => {
            const valorVolumen = evento.target.value;
            etiquetaPorcentaje.textContent = `${valorVolumen}%`;
            reproductorMusica.volume = valorVolumen / 100;
            localStorage.setItem('volSlider', valorVolumen);
        };
    }

    if (controlesHabilitados) {
        const mapeoTeclas = [
            { id: 'btnKeyPlay', llaveAlmacen: 'keyPlay' },
            { id: 'btnKeyDiscard', llaveAlmacen: 'keyDiscard' },
            { id: 'btnKeyCancel', llaveAlmacen: 'keyCancel' },
            { id: 'btnKeySort', llaveAlmacen: 'keySort' },
            { id: 'btnKeyDeck', llaveAlmacen: 'keyDeck' }
        ];

        mapeoTeclas.forEach(item => {
            const botonTecla = document.getElementById(item.id);
            if (!botonTecla) return;
            
            botonTecla.onclick = () => {
                botonTecla.textContent = "???";
                botonTecla.style.backgroundImage = "none";
                botonTecla.style.backgroundColor = "#1f2e33";

                const procesarCaptura = (eventoTeclado) => {
                    eventoTeclado.preventDefault();
                    let teclaDetectada = eventoTeclado.key;
                    if (eventoTeclado.code === 'Space') teclaDetectada = 'SPACE';
                    localStorage.setItem(item.llaveAlmacen, teclaDetectada);
                    botonTecla.textContent = teclaDetectada.toUpperCase();
                    botonTecla.style.backgroundImage = "";
                    botonTecla.style.backgroundColor = "";
                    
                    document.removeEventListener('keydown', procesarCaptura);
                };
                document.addEventListener('keydown', procesarCaptura);
            };
        });

        document.getElementById('saveFileBtn').onclick = () => {
            const datosControles = {
                keyPlay: localStorage.getItem('keyPlay') || 'Enter',
                keyDiscard: localStorage.getItem('keyDiscard') || 'Backspace',
                keyCancel: localStorage.getItem('keyCancel') || 'SPACE',
                keySort: localStorage.getItem('keySort') || 'Q',
                keyDeck: localStorage.getItem('keyDeck') || 'E'
            };
            const blobTexto = new Blob([JSON.stringify(datosControles, null, 2)], { type: 'text/plain' });
            const linkDescarga = document.createElement('a');
            linkDescarga.href = URL.createObjectURL(blobTexto);
            linkDescarga.download = 'controles_balan.txt';
            linkDescarga.click();
            URL.revokeObjectURL(linkDescarga.href);
        };

        const selectorDeArchivo = document.getElementById('hiddenFileInput');
        document.getElementById('loadFileBtn').onclick = () => selectorDeArchivo.click();
        
        selectorDeArchivo.onchange = (evento) => {
            const archivoCargado = evento.target.files[0];
            if (!archivoCargado) return;
            
            const lectorArchivos = new FileReader();
            lectorArchivos.onload = (e) => {
                try {
                    const jsonControles = JSON.parse(e.target.result);
                    for (const llave in jsonControles) {
                        localStorage.setItem(llave, jsonControles[llave]);
                    }
                    alert("¡Controles cargados de manera exitosa!");
                    document.getElementById('settingsBtn').click();
                } catch (error) {
                    alert("Error: El archivo de controles no es válido.");
                }
            };
            lectorArchivos.readAsText(archivoCargado);
        };

        document.getElementById('defaultBtn').onclick = () => {
            localStorage.setItem('keyPlay', 'Enter');
            localStorage.setItem('keyDiscard', 'Backspace');
            localStorage.setItem('keyCancel', 'SPACE');
            localStorage.setItem('keySort', 'Q');
            localStorage.setItem('keyDeck', 'E');

            localStorage.setItem('modoFuente', 'simplificado');
            localStorage.setItem('fuenteGlobal', "'Times New Roman', Times, serif");
            localStorage.setItem('fuenteBotones', "'Times New Roman', Times, serif");
            localStorage.setItem('fuenteTextos', "'Times New Roman', Times, serif");
            localStorage.setItem('fuenteCuadros', "'Times New Roman', Times, serif");
            localStorage.setItem('fuenteCartas', "'Times New Roman', Times, serif");

            localStorage.setItem('tamanoGlobal', '14');
            localStorage.setItem('tamanoBotones', '19.6');
            localStorage.setItem('tamanoTextos', '14');
            localStorage.setItem('tamanoCuadros', '13');
            localStorage.setItem('tamanoCartas', '20');
            localStorage.setItem('tamanoPaloCarta', '24');
            localStorage.setItem('anchoCarta', '76');
            localStorage.setItem('altoCarta', '112');

            localStorage.setItem('boldGlobal', 'false');
            localStorage.setItem('boldTextos', 'false');
            localStorage.setItem('boldCuadros', 'false');
            localStorage.setItem('boldBotones', 'false');
            localStorage.setItem('boldCartas', 'true');

            alert("Configuraciones restablecidas a los valores de fábrica.");
            document.getElementById('settingsBtn').click();
        };
    }
};

document.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'botonfuentes') {
        const modalFuentes = document.getElementById('fuentesavanzado');
        if (modalFuentes) modalFuentes.classList.add('open');
    }
    if (e.target && e.target.id === 'botoncerrarfuentes') {
        const modalFuentes = document.getElementById('fuentesavanzado');
        if (modalFuentes) {
            modalFuentes.classList.remove('open');
            limpiarCamposModalFuentes();
        }
    }
});

document.addEventListener('click', (e) => {
    if (!e.target || !e.target.classList.contains('btnpestaña')) return;
    
    document.querySelectorAll('.btnpestaña').forEach(btn => btn.classList.remove('activa'));
    document.querySelectorAll('.seccionfuente').forEach(panel => panel.style.display = 'none');
    
    e.target.classList.add('activa');
    if (e.target.id === 'pestañaarchivo') document.getElementById('panelarchivo').style.display = 'block';
    if (e.target.id === 'pestañaembed') document.getElementById('panelembed').style.display = 'block';
    if (e.target.id === 'pestañaimportar') document.getElementById('panelimportar').style.display = 'block';
});

document.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'botoningresarfuente') {
        const inputArchivo = document.getElementById('ingresearchivofuente');
        if (inputArchivo) inputArchivo.click();
    }
});

document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'ingresearchivofuente') {
        const botonArchivo = document.getElementById('botoningresarfuente');
        if (botonArchivo && e.target.files[0]) {
            botonArchivo.textContent = e.target.files[0].name.toUpperCase();
        }
    }
});

document.addEventListener('click', async (e) => {
    if (e.target && e.target.id === 'botonfuentenueva') {
        const inputNombre = document.getElementById('ingresenombrefuente');
        const nuevonombrefuente = inputNombre ? inputNombre.value.trim() : '';
        
        if (!nuevonombrefuente) {
            alert("Error: Debes ingresar un nombre para la fuente.");
            return;
        }

        let tipometodo = '';
        let datofuente = '';

        if (document.getElementById('panelarchivo').style.display === 'block') {
            tipometodo = 'archivo';
            const fileInput = document.getElementById('ingresearchivofuente');
            if (!fileInput || !fileInput.files[0]) {
                alert("Error: Selecciona un archivo de tipografía (.ttf, .otf, .woff).");
                return;
            }
            datofuente = await convertirArchivoABase64(fileInput.files[0]);
        } 
        else if (document.getElementById('panelembed').style.display === 'block') {
            tipometodo = 'embed';
            const txtEmbed = document.getElementById('textoembed').value;
            const regexHref = /href=["']([^"']+)["']/i;
            const coincidencia = txtEmbed.match(regexHref);
            if (!coincidencia || !coincidencia[1]) {
                alert("Error: Código Embed no válido. Asegúrate de copiar el tag <link> completo.");
                return;
            }
            datofuente = coincidencia[1];
        } 
        else if (document.getElementById('panelimportar').style.display === 'block') {
            tipometodo = 'import';
            const textoImport = document.getElementById('textoimport').value.trim();
            if (!textoImport) {
                alert("Error: Debes ingresar una URL o un código @import válido.");
                return;
            }
            // Si se pegó un @import completo, extraer solamente la URL
            const coincidenciaImport = textoImport.match(/@import\s+url\(\s*['"]?([^'")]+)['"]?\s*\)/i);
            if (coincidenciaImport && coincidenciaImport[1]) {
                datofuente = coincidenciaImport[1].trim();
            } else {
            // Si se pegó directamente la URL
                datofuente = textoImport;
            }
            // Verificación básica de que realmente parece una URL
            try {
                const urlImport = new URL(datofuente);
                if (urlImport.protocol !== 'http:' && urlImport.protocol !== 'https:') {
                    throw new Error();
                }
                datofuente = urlImport.href;
            } catch (error) {
                alert("Error: La URL de la tipografía no es válida.");
                return;
            }
        }

        const nuevaFuente = {
            id: 'ext-' + Date.now() + '-' + Math.random().toString(36).substring(2, 8),
            nombre: nuevonombrefuente,
            metodo: tipometodo,
            datos: datofuente
        };
        // Recuperar la lista desde localStorage dentro de este ámbito
        const listaFuentesExternasActual = JSON.parse(localStorage.getItem('fuentesexternas')) || [];
        listaFuentesExternasActual.push(nuevaFuente);
        localStorage.setItem('fuentesexternas', JSON.stringify(listaFuentesExternasActual));
        // Incorporar la fuente al final del orden existente
        let ordenFuentesActual = JSON.parse(localStorage.getItem('ordenFuentes')) || [];
        if (!ordenFuentesActual.includes(nuevaFuente.id)) {
            ordenFuentesActual.push(nuevaFuente.id);
        }
        localStorage.setItem('ordenFuentes', JSON.stringify(ordenFuentesActual));
        alert(`¡Fuente "${nuevonombrefuente}" registrada con éxito!`);
        document.getElementById('fuentesavanzado').classList.remove('open');
        limpiarCamposModalFuentes();
        cargarFuentesExternasEnMemoria();
        document.getElementById('settingsBtn').click();
    }
});

function convertirArchivoABase64(file) {
    return new Promise((resolve, reject) => {
        const lector = new FileReader();
        lector.onload = () => resolve(lector.result);
        lector.onerror = error => reject(error);
        lector.readAsDataURL(file);
    });
}

function limpiarCamposModalFuentes() {
    if (document.getElementById('ingresenombrefuente')) document.getElementById('ingresenombrefuente').value = '';
    if (document.getElementById('textoembed')) document.getElementById('textoembed').value = '';
    if (document.getElementById('textoimport')) document.getElementById('textoimport').value = '';
    if (document.getElementById('ingresearchivofuente')) document.getElementById('ingresearchivofuente').value = '';
    const btnArchivo = document.getElementById('botoningresarfuente');
    if (btnArchivo) btnArchivo.textContent = 'SELECCIONAR ARCHIVO';
}


function cargarFuentesExternasEnMemoria() {
    const listaFuentesExternas =
        JSON.parse(localStorage.getItem('fuentesexternas')) || [];

    listaFuentesExternas.forEach(f => {
        if (f.metodo === 'archivo') {
            const nuevaFuente = new FontFace(f.nombre,`url(${f.datos})`);
            nuevaFuente.load().then(fuenteCargada => {
                document.fonts.add(fuenteCargada);
            })
            .catch(err => {
                console.log("Error al cargar fuente Base64:",err);
            });
        }
        else if (f.metodo === 'embed' || f.metodo === 'import') {
            let urlFuente;
            try {
                urlFuente = new URL(f.datos, document.baseURI).href;
            }
            catch (error) {
                console.warn('URL de fuente externa no válida:',f.datos);
                return;
            }
            const enlaceExistente = Array.from(document.querySelectorAll('link[data-fuente-externa]')).some(enlace => enlace.href === urlFuente);
            if (!enlaceExistente) {
                const linkTag = document.createElement('link');
                linkTag.rel = 'stylesheet';
                linkTag.href = urlFuente;
                linkTag.dataset.fuenteExterna = 'true';
                document.head.appendChild(linkTag);
            }
        }
    });
}
cargarFuentesExternasEnMemoria();

document.addEventListener('click', (e) => {
    const botonGestionar = e.target.closest('#botongestionar');
    const botonCerrarGestion = e.target.closest('#botoncerrargestion');

    if (botonGestionar) {
        e.preventDefault();
        const modalGestion = document.getElementById('gestionfuentes');
        if (modalGestion) {
            modalGestion.classList.add('open');
            renderizarListaGestionar();
        }
    }

    if (botonCerrarGestion) {
        e.preventDefault();
        const modalGestion = document.getElementById('gestionfuentes');
        if (modalGestion) {
            modalGestion.classList.remove('open');
        }
    }
});

function renderizarListaGestionar() {
    const contenedorLista = document.getElementById('listafuentesgestionar');
    if (!contenedorLista) return;

    contenedorLista.innerHTML = '';

    const listaFuentesExternas = JSON.parse(localStorage.getItem('fuentesexternas')) || [];
    const ordenFuentesActual = JSON.parse(localStorage.getItem('ordenFuentes')) || [];

    const fuentesBaseGestion = [
        { id: 'base-times-new-roman', nombre: 'Times New Roman' },
        { id: 'base-arial', nombre: 'Arial' },
        { id: 'base-courier-new', nombre: 'Courier New' },
        { id: 'base-lucida-console', nombre: 'Lucida Console' },
        { id: 'base-verdana', nombre: 'Verdana' },
        { id: 'base-trebuchet-ms', nombre: 'Trebuchet MS' },
        { id: 'base-comic-sans-ms', nombre: 'Comic Sans MS' }
    ];

    const todasLasFuentes = [
        ...fuentesBaseGestion.map(f => ({
            ...f,
            base: true
        })),
        ...listaFuentesExternas.map(f => ({
            ...f,
            base: false
        }))
    ];

    const fuentesOrdenadas = ordenFuentesActual
        .map(id => todasLasFuentes.find(f => f.id === id))
        .filter(Boolean);

    if (fuentesOrdenadas.length === 0) {
        contenedorLista.innerHTML = `
            <p style="color: #667078; text-align: center; font-style: italic; margin: 30px 0;">
                No hay tipografías instaladas para administrar.
            </p>
        `;
        return;
    }

    fuentesOrdenadas.forEach((fuente, indice) => {
        const fila = document.createElement('div');

        fila.className = 'cuadro-marcador-retro';

        fila.style.display = 'flex';
        fila.style.flexDirection = 'row';
        fila.style.justifyContent = 'space-between';
        fila.style.alignItems = 'center';
        fila.style.padding = '10px';
        fila.style.height = 'auto';
        fila.style.gap = '10px';

        fila.innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1;">

                <strong style="
                    color: #ffffff;
                    font-size: 13px;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                ">${fuente.nombre}</strong>

                <span style="
                    color: #667078;
                    font-size: 9px;
                    text-transform: uppercase;
                ">${fuente.base ? 'FUENTE BASE' : 'FUENTE EXTERNA'}</span>

            </div>

            <div style="
                display: flex;
                gap: 4px;
                flex-shrink: 0;
                align-items: center;
            ">

                <button
                    class="botonredondo bgris btn-mover-fuente"
                    data-id="${fuente.id}"
                    data-direccion="subir"
                    style="width: 28px; height: 28px; font-size: 0.8rem; border-radius: 4px; padding: 0;"
                    ${indice === 0 ? 'disabled' : ''}
                >▲</button>

                <button
                    class="botonredondo bgris btn-mover-fuente"
                    data-id="${fuente.id}"
                    data-direccion="bajar"
                    style="width: 28px; height: 28px; font-size: 0.8rem; border-radius: 4px; padding: 0;"
                    ${indice === fuentesOrdenadas.length - 1 ? 'disabled' : ''}
                >▼</button>

                ${
                    fuente.base
                    ? `
                        <button
                            class="botonredondo bgris"
                            disabled
                            style="width: 65px; height: 28px; font-size: 0.75rem; border-radius: 4px; padding: 0;"
                        >NOMBRE</button>

                        <button
                            class="botonredondo bgris"
                            disabled
                            style="width: 55px; height: 28px; font-size: 0.75rem; border-radius: 4px; padding: 0;"
                        >BORRAR</button>
                    `
                    : `
                        <button
                            class="botonredondo bamarillo btn-renombrar-fuente"
                            data-id="${fuente.id}"
                            style="width: 65px; height: 28px; font-size: 0.75rem; border-radius: 4px; padding: 0;"
                        >CAMBIAR NOMBRE</button>

                        <button
                            class="botonredondo brojo btn-borrar-fuente"
                            data-id="${fuente.id}"
                            style="width: 55px; height: 28px; font-size: 0.75rem; border-radius: 4px; padding: 0;"
                        >BORRAR</button>
                    `
                }

            </div>
        `;

        contenedorLista.appendChild(fila);
    });
}

document.addEventListener('click', (e) => {
    if (!e.target) return;

    const botonMover = e.target.closest('.btn-mover-fuente');
    const botonRenombrar = e.target.closest('.btn-renombrar-fuente');
    const botonBorrar = e.target.closest('.btn-borrar-fuente');

    if (botonMover) {
        const id = botonMover.dataset.id;
        const direccion = botonMover.dataset.direccion;

        let ordenFuentesActual =
            JSON.parse(localStorage.getItem('ordenFuentes')) || [];

        const indice = ordenFuentesActual.indexOf(id);

        if (indice === -1) return;

        if (direccion === 'subir' && indice > 0) {
            [
                ordenFuentesActual[indice],
                ordenFuentesActual[indice - 1]
            ] = [
                ordenFuentesActual[indice - 1],
                ordenFuentesActual[indice]
            ];
        }

        if (
            direccion === 'bajar' &&
            indice < ordenFuentesActual.length - 1
        ) {
            [
                ordenFuentesActual[indice],
                ordenFuentesActual[indice + 1]
            ] = [
                ordenFuentesActual[indice + 1],
                ordenFuentesActual[indice]
            ];
        }

        localStorage.setItem(
            'ordenFuentes',
            JSON.stringify(ordenFuentesActual)
        );

        renderizarListaGestionar();

        document.getElementById('settingsBtn').click();
        return;
    }

    if (botonRenombrar) {
        const id = botonRenombrar.dataset.id;

        const listaFuentes =
            JSON.parse(localStorage.getItem('fuentesexternas')) || [];

        const fuenteActual =
            listaFuentes.find(f => f.id === id);

        if (!fuenteActual) return;

        const nuevoNombreInput = prompt(
            'Editar nombre para la tipografía:',
            fuenteActual.nombre
        );

        if (nuevoNombreInput !== null) {
            const nombreLimpio = nuevoNombreInput.trim();

            if (!nombreLimpio) {
                alert('Error: El nombre de la fuente no puede quedar vacío.');
                return;
            }

            fuenteActual.nombre = nombreLimpio;

            localStorage.setItem(
                'fuentesexternas',
                JSON.stringify(listaFuentes)
            );

            renderizarListaGestionar();

            document.getElementById('settingsBtn').click();
        }

        return;
    }

    if (botonBorrar) {
        const id = botonBorrar.dataset.id;

        const listaFuentes =
            JSON.parse(localStorage.getItem('fuentesexternas')) || [];

        const fuenteAEliminar =
            listaFuentes.find(f => f.id === id);

        if (!fuenteAEliminar) return;

        if (
            confirm(
                `¿Estás seguro de que querés borrar "${fuenteAEliminar.nombre}"?`
            )
        ) {
            const nuevasFuentes = listaFuentes.filter(
                f => f.id !== id
            );

            localStorage.setItem(
                'fuentesexternas',
                JSON.stringify(nuevasFuentes)
            );

            let ordenFuentesActual =
                JSON.parse(localStorage.getItem('ordenFuentes')) || [];

            ordenFuentesActual =
                ordenFuentesActual.filter(
                    fuenteId => fuenteId !== id
                );

            localStorage.setItem(
                'ordenFuentes',
                JSON.stringify(ordenFuentesActual)
            );

            renderizarListaGestionar();

            document.getElementById('settingsBtn').click();
        }

        return;
    }
});

/*Fin del Script*/
