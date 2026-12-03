/*BALAN v0.7.1.1 - menu.js - JavaScript de index.html*/

const reproductorMusica = document.getElementById("backgroundMusic");
const AVIVA_PASTORAL_PARAM = "avivaPastoral";
const activarAvivaPastoralEnMenu = new URLSearchParams(window.location.search).get(AVIVA_PASTORAL_PARAM) === "1";
let condicionmostrarinicio = null;

function mostrarbienvenidamenu() {
    const cajaContenido = document.getElementById('contenedorinterior');
    if (!cajaContenido) return;
    condicionmostrarinicio = null;
    cajaContenido.className = "content-box bienvenidap";
    cajaContenido.innerHTML = `
        <h2>Bienvenido a Balan</h2>
        <p>Selecciona una opción del menú</p>
    `;
}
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

function agregarestilo() {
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

            .cuadrointerno, .cuadrointerno *,
            .visorenhueco, .visorenhueco *,
            .visor-incrustado-9c, .visor-incrustado-9c *,
            #cuadroejemploestilo, #cuadroejemploestilo * {
                font-family: ${fuenteCuadros} !important;
                font-size: ${tamanoCuadros}px !important;
                font-weight: ${boldCuadros ? "bold" : "normal"} !important;
            }

            #menuprincipalfuente button, #menuprincipalfuente button *,
            #contenedorinterior button, #contenedorinterior button * {
                font-family: ${fuenteBotones} !important;
                font-size: ${tamanoBotones}px !important;
                font-weight: ${boldBotones ? "bold" : "normal"} !important;
            }
        `;
    }
}

agregarestilo();
document.addEventListener("DOMContentLoaded", () => {
    const barraProgreso = document.getElementById("muestrabarracarga");
    const indicadorContador = document.getElementById("contador");
    const capaCarga = document.getElementById("pantallacarga");
    const contenedorMenu = document.getElementById("menuprincipalfuente");
    const letreroMensaje = document.getElementById("muestrainiciarcarga");
    const claveVisitasMenu = "balanMenuVisitasDX";
    let visitasMenuEnMemoria = 0;

    function musicainicio() {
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
            musicavolumeninicio();
        }
    }

    function musicavolumeninicio() {
        if (!reproductorMusica) return;
        const volumenGuardado = localStorage.getItem("volumencontrol") ?? localStorage.getItem("volSlider");
        if (localStorage.getItem("volumencontrol") === null && volumenGuardado !== null) {
            localStorage.setItem("volumencontrol", volumenGuardado);
        }
        reproductorMusica.volume = volumenGuardado !== null ? parseFloat(volumenGuardado) / 100 : 0.5;
        reproductorMusica.play().catch(() => {
            window.addEventListener("pointerdown", () => reproductorMusica.play().catch(() => {}), { once: true });
        });
    }

    window.addEventListener("pageshow", musicainicio);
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
            terminacarga();
        }
        if (barraProgreso) barraProgreso.value = valorProgreso;
        if (indicadorContador) indicadorContador.textContent = `${valorProgreso}%`;
    }, 40);

    function terminacarga() {
        esCargaCompleta = true;
        if (letreroMensaje) letreroMensaje.style.display = "block";
        document.addEventListener("keydown", removercarga);
        document.addEventListener("click", removercarga);
    }

    function removercarga() {
        if (esCargaCompleta) {
            document.removeEventListener("keydown", removercarga);
            document.removeEventListener("click", removercarga);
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
                    musicavolumeninicio();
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

document.getElementById('accesojuego').onclick = () => {
    if (activarAvivaPastoralEnMenu) {
        window.detenerAvivaPastoral?.();
        window.history.replaceState(null, "", window.location.pathname + window.location.hash);
    }
    window.location.href = 'Data/game.html';
};

document.getElementById('accesocreditos').onclick = () => {
    const cajaContenido = document.getElementById('contenedorinterior');
    if (condicionmostrarinicio === 'creditos') {
        mostrarbienvenidamenu();
        return;
    }
    condicionmostrarinicio = 'creditos';
    if (cajaContenido) cajaContenido.className = "content-box cuadroexterno";
    cajaContenido.innerHTML = `
        <h2>CRÉDITOS</h2>
        <p>Desarrollo del proyecto: @AlanContDraw</p>
        <p>Diseño del botón, cuadros, fondos y efectos: MudOnTire</p>
        <a href="https://codepen.io/mudontire/pen/aeJQqB">https://codepen.io/mudontire/pen/aeJQqB</a>

        <p>BlogDesign</p>
        <a href="https://sinlevantar.blogspot.com/2020/09/estilos-botones-y-estados-con-css-filter.html">https://sinlevantar.blogspot.com/2020/09/estilos-botones-y-estados-con-css-filter.html</a>

        <p>Referencias técnicas de CSS: MDN Web Docs de Mozilla Developer Network</p>
        <a href="https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Advanced_styling_effects">https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Advanced_styling_effects</a>
        <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/radial-gradient">https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/radial-gradient</a>
        <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-shadow">https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-shadow</a>
        <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/border-radius">https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/border-radius</a>
        <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-size">https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-size</a>
        <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Backgrounds_and_borders/Using_multiple_backgrounds">https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Backgrounds_and_borders/Using_multiple_backgrounds</a>
        <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries">https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries</a>

        <p>Pantalla de Carga: Page Loading Screen Document Preloader Tutorial JavaScript CSS HTML de Adam Khoury</p>
        <a href="https://www.youtube.com/watch?v=EA27xM71m0g">https://www.youtube.com/watch?v=EA27xM71m0g</a>
        <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/progress">https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/progress</a>

        <p>Configurar la musica al recargar, o ir y volver: Web Storage API de Mozilla Developer Network</p>
        <a href="https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API">https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API</a>
        <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/pageshow_event">https://developer.mozilla.org/en-US/docs/Web/API/Window/pageshow_event</a>
        <a href="https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay">https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay</a>

        <p>Cambios de apariencia por URL y botones: Mozilla Developer Network</p>
        <a href="https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams">https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams</a>
        <a href="https://developer.mozilla.org/en-US/docs/Web/API/MutationObserver/observe">https://developer.mozilla.org/en-US/docs/Web/API/MutationObserver/observe</a>

        <p>Creacion de musica en JavaScript: Computer Audio and Music Programming de la Universidad de California</p>
        <a href="https://music.arts.uci.edu/dobrian/s16/music147/examples/">https://music.arts.uci.edu/dobrian/s16/music147/examples/</a>
        <p>Build a Synthesizer in 100 Lines of JavaScript de 3D Simulations</p>
        <a href="https://www.mysimulator.uk/content/tutorials/synthesizer-100-lines-tutorial.html">https://www.mysimulator.uk/content/tutorials/synthesizer-100-lines-tutorial.html</a>

        <p>Música: Extraída del juego libre Pingus (Licencia GNU GPL-3.0)</p>
        <p>mmenu1: Pingus Menu (Menu) – Joseph Toscano</p>
        <p>mmenu2: Pingus Title Screen (Title Screen) – Joseph Toscano</p>
        <p>mgame1: Level Music 1 (Basic Level) – Joseph Toscano</p>
        <p>mgame2: Level Music 2 (Snow Level) – Joseph Toscano</p>
        <p>mgame3: Level Music 3 (Ice Level) – Joseph Toscano</p>
        <p>mgame4: Level Music 5 (Arctic Level) – Joseph Toscano</p>
        <p>mgover: Game Over – Joseph Toscano</p>
        <p>mvictory: Level Music 7 (Desert Level) – Joseph Toscano</p>
        <p>mvictory2: Level Success 1 (Success 1) – Joseph Toscano</p>
        <a href="https://downloads.khinsider.com/game-soundtracks/album/pingus-linux-macos-windows-gamerip-1998">https://downloads.khinsider.com/game-soundtracks/album/pingus-linux-macos-windows-gamerip-1998</a>        

        <p>Tambien doy las gracias a todos los Beta Testers que probaron la version temprana del juego y colaboraron con su Feedback:</p>
        <p>@FXNUEVE</p>
        <a href="https://x.com/FXNUEVE">https://x.com/FXNUEVE</a>
        <p>@The1Black_Boy</p>
        <a href="https://x.com/The1Black_Boy">https://x.com/The1Black_Boy</a>
        <p>@Oivot_</p>
        <a href="https://x.com/Oivot_">https://x.com/Oivot_</a>
    `;
};
document.getElementById('accesocomojugar').onclick = () => {
    const cajaContenido = document.getElementById('contenedorinterior');
    if (condicionmostrarinicio === 'comojugar') {
        mostrarbienvenidamenu();
        return;
    }
    condicionmostrarinicio = 'comojugar';
    if (!cajaContenido) return;

    cajaContenido.className = "content-box cuadroexterno";
    cajaContenido.innerHTML = `
    <h2>COMO JUGAR</h2>

    <p>-Tienes 8 cartas disponibles a la mano al empezar la partida, puedes seleccionar hasta 5 cartas</p>

    <p>-La jugada que tengas seleccionado en la misma te asignara los respectivos puntajes</p>

    <div class="cuadrointerno" style="max-width:100%; overflow-x:auto; margin:12px 0 20px;">
        <table style="width:100%; min-width:560px; border-collapse:collapse; color:#fff; text-align:left;">
            <thead>
                <tr>
                    <th style="padding:7px;">Jugada</th>
                    <th style="padding:7px;">Fichas base</th>
                    <th style="padding:7px;">Multi base</th>
                    <th style="padding:7px;">Condición</th>
                </tr>
            </thead>
            <tbody>
                <tr><td style="padding:7px;">Carta Alta</td>    <td style="padding:7px;">5</td>     <td style="padding:7px;">×1</td>    <td style="padding:7px;">Al no contar con una jugada consistente, solo cuenta la carta de mayor valor en lo seleccionado</td></tr>
                <tr><td style="padding:7px;">Par</td>           <td style="padding:7px;">10</td>    <td style="padding:7px;">×2</td>    <td style="padding:7px;">Cuenta cuando selecionas dos cartas con el mismo numero</td></tr>
                <tr><td style="padding:7px;">Doble Par</td>     <td style="padding:7px;">20</td>    <td style="padding:7px;">×2</td>    <td style="padding:7px;">Cuenta cuando selecionas cuatro cartas y haya dos Par en la misma, de difererentes numeros en cada una</td></tr>
                <tr><td style="padding:7px;">Trío</td>          <td style="padding:7px;">30</td>    <td style="padding:7px;">×3</td>    <td style="padding:7px;">Cuenta cuando selecionas tres cartas con el mismo numero</td></tr>
                <tr><td style="padding:7px;">Escalera</td>      <td style="padding:7px;">30</td>    <td style="padding:7px;">×4</td>    <td style="padding:7px;">Cuenta cuando selecionas cinco cartas y todas tienen un orden consecutivo</td></tr>
                <tr><td style="padding:7px;">Color</td>         <td style="padding:7px;">35</td>    <td style="padding:7px;">×4</td>    <td style="padding:7px;">Cuenta cuando selecionas cinco cartas y todas tienen el mismo palo</td></tr>
                <tr><td style="padding:7px;">Full</td>          <td style="padding:7px;">40</td>    <td style="padding:7px;">×4</td>    <td style="padding:7px;">Cuenta cuando selecionas cinco cartas y todas estan compuestas de un Trio y un Par de numeros distintos</td></tr>
                <tr><td style="padding:7px;">Póker</td>         <td style="padding:7px;">60</td>    <td style="padding:7px;">×7</td>    <td style="padding:7px;">Cuenta cuando selecionas cuatro cartas y todas tienen el mismo numero de los 4 palos</td></tr>
                <tr><td style="padding:7px;">Escalera Color</td><td style="padding:7px;">100</td>   <td style="padding:7px;">×8</td>    <td style="padding:7px;">Cuenta cuando selecionas cinco cartas y todas conforma una Escalera con el mismo palo</td></tr>
            </tbody>
        </table>
    </div>

    <p>-Al seleccionar cada carta y jugarla, solo la o las cartas validadas en la misma jugada sumaran sus respectivas fichas para incrementar en el puntaje final de la jugada</p>

    <div class="cuadrointerno" style="max-width:100%; overflow-x:auto; margin:12px 0 20px;">
        <table style="width:100%; min-width:420px; border-collapse:collapse; color:#fff; text-align:left;">
            <thead>
                <tr>
                    <th style="padding:7px;">Número o figura</th>
                    <th style="padding:7px;">Fichas si la carta es validada</th>
                </tr>
            </thead>
            <tbody>
                <tr><td style="padding:7px;">As</td><td style="padding:7px;">11</td></tr>
                <tr><td style="padding:7px;">Rey, Reina, Jota y 10</td><td style="padding:7px;">10 en cada una</td></tr>
                <tr><td style="padding:7px;">9</td><td style="padding:7px;">9</td></tr>
                <tr><td style="padding:7px;">8</td><td style="padding:7px;">8</td></tr>
                <tr><td style="padding:7px;">7</td><td style="padding:7px;">7</td></tr>
                <tr><td style="padding:7px;">6</td><td style="padding:7px;">6</td></tr>
                <tr><td style="padding:7px;">5</td><td style="padding:7px;">5</td></tr>
                <tr><td style="padding:7px;">4</td><td style="padding:7px;">4</td></tr>
                <tr><td style="padding:7px;">3</td><td style="padding:7px;">3</td></tr>
                <tr><td style="padding:7px;">2</td><td style="padding:7px;">2</td></tr>
            </tbody>
        </table>
    </div>

    <p>-Al seleccionar las cartas y descartarlas, sacas a las mismas de la mano, para reemplazarlas por otras que te sirvan para una jugada especifica</p>

    <p>-Tu objetivo es lograr llegar al puntaje indicado en el cuadro de Objetivo, pero ten cuidado, solo tienes 4 Jugadas y 3 Descartes disponibles, si pierdes todas tus jugadas y no logras llegar al objetivo, habrás perdido la partida</p>

    <p>-Si logras ganar una Ronda, se te recompensara con Tokens, que lo podrás usar en la tienda, mas adelante</p>

    <p>-En la tienda tienes artículos que puedes usar para comprar, mejoras de nivel de tus jugadas, sumar cartas extras a tu mano al iniciar la partida, sumar descartes, sumar jugadas, también sumar espacio en tu mano o incluso agregar mas lugares para mas mejoras, al inicio tendrás 3 espacios de mejoras disponibles, el Reroll te cuesta 1 token, pero ira incrementando de 1 en 1, así que administra bien al inicio lo que quieres</p>

    <div class="cuadrointerno" style="max-width:100%; overflow-x:auto; margin:12px 0 20px;">
        <table style="width:100%; min-width:560px; border-collapse:collapse; color:#fff; text-align:left;">
            <thead>
                <tr>
                    <th style="padding:7px;">Nombre</th>
                    <th style="padding:7px;">Mejora</th>
                    <th style="padding:7px;">Coste</th>
                </tr>
            </thead>
            <tbody>
                <tr><td style="padding:7px;">Mejorar jugada</td>            <td style="padding:7px;">Sube un nivel a la jugada, aumentando las fichas y el multi</td><td style="padding:7px;">1 Token</td></tr>
                <tr><td style="padding:7px;">Carta Extra</td>               <td style="padding:7px;">Añade una carta a la mano al inicio de la siguiente ronda, puede acumularse sin limites, pero no recompensara con mas cartas al descartarlas fuera de su espacio maximo</td><td style="padding:7px;">1 Token</td></tr>
                <tr><td style="padding:7px;">Mascarte</td>                  <td style="padding:7px;">Añade permanentemente un descarte por ronda, hasta un máximo de 5</td><td style="padding:7px;">2 Tokens</td></tr>
                <tr><td style="padding:7px;">Guantazo</td>                  <td style="padding:7px;">Añade permanentemente una jugada por ronda, hasta un máximo de 6</td><td style="padding:7px;">2 descartes</td></tr>
                <tr><td style="padding:7px;">Espacio</td>                   <td style="padding:7px;">Añade permanentemente un espacio a la mano, sin límite</td><td style="padding:7px;">1 jugada</td></tr>
                <tr><td style="padding:7px;">Nuevo Stock</td>               <td style="padding:7px;">Aumenta en un espacio para las mejoras disponibles por actualización de tienda, hasta un máximo de 5 espacios</td><td style="padding:7px;"> De 5 a 10 Tokens</td></tr>
                <tr><td style="padding:7px;">Reroll (Actualizar la tienda)</td><td style="padding:7px;">Cambia las mejoras que ofrece la tienda por unas diferentes, o lo llena si te compras todas</td><td style="padding:7px;">1 Token al inicio, pero aumenta 1 Token por Rerrol</td></tr>
            </tbody>
        </table>
    </div>

    <p>-Si Logras con esto, superar a la ronda 10, considérate afortunado en haber superado el juego</p>
`;
};
document.getElementById('accesoajustes').onclick = () => {
    const cajaContenido = document.getElementById('contenedorinterior');
    if (condicionmostrarinicio === 'ajustes') {
        mostrarbienvenidamenu();
        return;
    }
    condicionmostrarinicio = 'ajustes';
    if (cajaContenido) cajaContenido.className = "content-box cuadroexterno";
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
const listaestilo = (fuenteSeleccionada) => {
    return fuentesDisponibles.map(f => `<option value="${f.valor}" ${f.valor === fuenteSeleccionada ? 'selected' : ''}>${f.nombre}</option>`).join('');
};
document.getElementById('contenedorinterior').innerHTML = `
        <h2>CONFIGURACIÓN</h2>
        <p><strong>Musica de Fondo:</strong></p>
        <div class="volume-control" style="margin-bottom: 20px;">
            <label for="volumencontrol">Música de fondo: </label>
            <input type="range" id="volumencontrol" min="0" max="100" value="${volumenActual}">
            <span id="porcentajevolumen">${volumenActual}%</span>
        </div>

        <hr style="border: 0; border-top: 1px solid rgba(255,255,255,0.2); margin: 15px 0;">

        <section class="card-settings" aria-labelledby="titulopc">
            <strong id="titulopc">Personalizar Cartas:</strong>
            <div class="card-settings-fields">
                <div class="card-setting-row">
                    <label for="cartaselectorestilo">Fuente de la carta:</label>
                    <div class="cuadrointerno card-setting-select"><select id="cartaselectorestilo">${listaestilo(fuenteCartas)}</select></div>
                    <button type="button" class="botonredondo bgris card-bold-button" id="cartabotonbold" aria-label="Alternar negrita en las cartas" aria-pressed="${localStorage.getItem('boldCartas') !== 'false' ? 'true' : 'false'}">${localStorage.getItem('boldCartas') !== 'false' ? 'B' : 'N'}</button>
                </div>
                <div class="card-setting-row">
                    <label for="cartatamanoestilo">Tamaño de Fuente de Carta:</label>
                    <div class="cuadrointerno card-setting-number"><input type="number" id="cartatamanoestilo" min="8" max="48" step="1" value="${localStorage.getItem('tamanoCartas') || '20'}" aria-label="Tamaño de fuente de la carta"></div>
                </div>
                <div class="card-setting-row">
                    <label for="palotamanoestilo">Tamaño de Palo de Carta:</label>
                    <div class="cuadrointerno card-setting-number"><input type="number" id="palotamanoestilo" min="8" max="64" step="1" value="${localStorage.getItem('palotamanoestilo') || '24'}" aria-label="Tamaño del palo de la carta"></div>
                </div>
                <div class="card-setting-row card-size-row">
                    <span>Tamaño:</span>
                    <label for="anchotamanocarta">X:</label>
                    <div class="cuadrointerno card-setting-number"><input type="number" id="anchotamanocarta" min="50" max="140" step="1" value="${localStorage.getItem('anchotamanocarta') || '76'}" aria-label="Ancho de la carta"></div>
                    <label for="altotamanocarta">Y:</label>
                    <div class="cuadrointerno card-setting-number"><input type="number" id="altotamanocarta" min="70" max="200" step="1" value="${localStorage.getItem('altotamanocarta') || '112'}" aria-label="Alto de la carta"></div>
                </div>
            </div>
            <div class="card-preview-wrap">
                <div class="card corazones muestra-carta" id="cartaejemploestilo" aria-label="Vista previa de carta de corazones"><div>A</div><div class="suit">♥</div><div>A</div></div>
            </div>
        </section>
        <div class="card-settings-apply"><button class="botonredondo bgris" id="aplicarcartaestilo" style="width: 160px; height: 50px; font-size: 1rem;">APLICAR</button></div>

        <hr style="border: 0; border-top: 1px solid rgba(255,255,255,0.2); margin: 15px 0;">

        <p><strong>Personalizar Fuentes:</strong></p>
        <div style="margin-bottom: 15px; display: flex; gap: 15px; align-items: center;">
            <span>Modo de Fuentes:</span>
            <button class="botonredondo bgris" id="botoncambiaestilo" style="width: 170px; height: 46px; font-size: 1rem;">
                ${modoFuente === 'simplificado' ? 'SIMPLIFICADO' : 'AVANZADO'}
            </button>
        </div>

        <!-- Simplificado -->
        <div id="simplificadopanelestilo" style="display: ${modoFuente === 'simplificado' ? 'block' : 'none'}; margin-bottom: 20px;">
            <div style="display: flex; align-items: center; gap: 15px;">
                <span>Fuente de textos:</span>
                <div class="cuadrointerno" style="width: 220px; height: 40px; padding: 0 10px; display: flex; align-items: center; box-sizing: border-box;">
                    <select id="globalselectorestilo" style="background: transparent; color: #fff; border: none; font-size: 14px; cursor: pointer; outline: none; width: 100%; font-family: inherit;">
                        ${listaestilo(fuenteGlobal)}
                    </select>
                </div>
            </div>
            <div style="display: flex; align-items: center; gap: 15px; margin-top: 12px;">
                <span>Tamaño del texto:</span>
                <div class="cuadrointerno" style="width: 100px; height: 40px; padding: 0 8px; display: flex; align-items: center; box-sizing: border-box;">
                    <input type="number" id="globaltamanoestilo" min="6" max="72" step="1" value="${localStorage.getItem('tamanoGlobal') || '14'}" aria-label="Tamaño general de fuente" style="width: 100%; min-width: 0; background: transparent; color: #fff; border: none; outline: none; box-shadow: none; font-size: 14px;">
                </div>
            <button type="button" class="botonredondo bgris" id="globalbotonbold" aria-pressed="${localStorage.getItem('boldGlobal') === 'true' ? 'true' : 'false'}" style="width: 68px; height: 40px; flex-shrink: 0; font-size: 12px;">N</button>
            </div>
        </div>

        <!-- Avanzado -->
        <div id="avanzadopanelestilo" style="display: ${modoFuente === 'avanzado' ? 'block' : 'none'}; margin-bottom: 20px;">
            <div style="display: flex; flex-direction: column; gap: 12px; width: 100%; max-width: 480px;">
                <!-- Textos -->
                <div style="display: flex; align-items: center; gap: 8px; width: 100%;">
                    <span style="width: 85px; flex-shrink: 0;">Textos:</span>
                    <div class="cuadrointerno" style="flex: 1; min-width: 0; max-width: 190px; height: 40px; padding: 0 8px; display: flex; align-items: center; box-sizing: border-box;">
                        <select id="textoselectorestilo" aria-label="Fuente de texto normal" style="background: transparent; color: #fff; border: none; font-size: 14px; cursor: pointer; outline: none; width: 100%; min-width: 0; font-family: inherit;">
                            ${listaestilo(fuenteTextos)}
                        </select>
                    </div>
                    <div class="cuadrointerno" style="width: 68px; flex-shrink: 0; height: 40px; padding: 0 6px; display: flex; align-items: center; box-sizing: border-box;">
                        <input type="number" id="textotamanoestilo" min="6" max="72" step="1" value="${localStorage.getItem('tamanoTextos') || '14'}" aria-label="Tamaño del texto normal" style="width: 100%; min-width: 0; background: transparent; color: #fff; border: none; outline: none; box-shadow: none; font-size: 14px;">
                    </div>
                    <button type="button" class="botonredondo bgris" id="textobotonbold" aria-pressed="${localStorage.getItem('boldTextos') === 'true' ? 'true' : 'false'}" style="width: 48px; height: 40px; flex-shrink: 0; font-size: 12px;">N</button>
                </div>
                <!-- Cuadros -->
                <div style="display: flex; align-items: center; gap: 8px; width: 100%;">
                    <span style="width: 85px; flex-shrink: 0;">Cuadros:</span>
                    <div class="cuadrointerno" style="flex: 1; min-width: 0; max-width: 190px; height: 40px; padding: 0 8px; display: flex; align-items: center; box-sizing: border-box;">
                        <select id="cuadroselectorestilo" aria-label="Fuente de texto de cuadro" style="background: transparent; color: #fff; border: none; font-size: 14px; cursor: pointer; outline: none; width: 100%; min-width: 0; font-family: inherit;">
                            ${listaestilo(fuenteCuadros)}
                        </select>
                    </div>
                    <div class="cuadrointerno" style="width: 68px; flex-shrink: 0; height: 40px; padding: 0 6px; display: flex; align-items: center; box-sizing: border-box;">
                        <input type="number" id="cuadrotamanoestilo" min="6" max="72" step="1" value="${localStorage.getItem('tamanoCuadros') || '13'}" aria-label="Tamaño del texto de cuadro" style="width: 100%; min-width: 0; background: transparent; color: #fff; border: none; outline: none; box-shadow: none; font-size: 14px;">
                    </div>
                    <button type="button" class="botonredondo bgris" id="cuadrobotonbold" aria-pressed="${localStorage.getItem('boldCuadros') === 'true' ? 'true' : 'false'}" style="width: 48px; height: 40px; flex-shrink: 0; font-size: 12px;">N</button>
                </div>
                <!-- Botones -->
                <div style="display: flex; align-items: center; gap: 8px; width: 100%;">
                    <span style="width: 85px; flex-shrink: 0;">Botones:</span>
                    <div class="cuadrointerno" style="flex: 1; min-width: 0; max-width: 190px; height: 40px; padding: 0 8px; display: flex; align-items: center; box-sizing: border-box;">
                        <select id="botonselectorestilo" aria-label="Fuente de texto de botón" style="background: transparent; color: #fff; border: none; font-size: 14px; cursor: pointer; outline: none; width: 100%; min-width: 0; font-family: inherit;">
                            ${listaestilo(fuenteBotones)}
                        </select>
                    </div>
                    <div class="cuadrointerno" style="width: 68px; flex-shrink: 0; height: 40px; padding: 0 6px; display: flex; align-items: center; box-sizing: border-box;">
                        <input type="number" id="botontamanoestilo" min="6" max="72" step="1" value="${localStorage.getItem('tamanoBotones') || '19.6'}" aria-label="Tamaño del texto de botón" style="width: 100%; min-width: 0; background: transparent; color: #fff; border: none; outline: none; box-shadow: none; font-size: 14px;">
                    </div>
                    <button type="button" class="botonredondo bgris" id="btnbotonbold" aria-pressed="${localStorage.getItem('boldBotones') === 'true' ? 'true' : 'false'}" style="width: 48px; height: 40px; flex-shrink: 0; font-size: 12px;">N</button>
                </div>
            </div>
            <p style="font-size: 12px; color: #aaa; margin: 8px 0 0;">Cada fila permite elegir la fuente, ajustar su tamaño y activar o desactivar la negrita.</p>
        </div>
        <div class="cuadrointerno" id="contenedorejemploestilo" style="width: min(680px, 100%); margin-bottom: 20px; display: flex; flex-direction: row; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px; padding: 15px; height: auto;">
            <p id="textoejemploestilo" style="margin: 0; font-size: 14px; text-align: left;">Vista previa:</p>
            <div class="cuadroexterno" id="cuadroejemploestilo" style="padding: 12px 20px; text-align: center; border-radius: 4px; font-size: 13px; font-weight: normal; min-width: 140px; box-sizing: border-box;">Texto en Cuadro</div>
            <button class="botonredondo bgris" id="botonejemploestilo" style="width: 160px; height: 40px; font-size: 0.95rem; cursor: default; flex-shrink: 0;">Texto en Botón</button>
        </div>
        <div style="display: flex; gap: 15px; margin-bottom: 20px; flex-wrap: wrap;">
            <button class="botonredondo bgris" id="aplicartextoestilo" style="width: 160px; height: 50px; font-size: 1rem;">APLICAR</button>
            <button class="botonredondo bgris" id="botonfuentes" style="width: 160px; height: 50px; font-size: 1rem;">AGREGAR</button>
            <button class="botonredondo bgris" id="botongestionar" style="width: 160px; height: 50px; font-size: 1rem;">GESTIONAR</button>
        </div>

        <hr style="border: 0; border-top: 1px solid rgba(255,255,255,0.2); margin: 15px 0;">

        <div style="display: flex; flex-direction: row; flex-wrap: wrap; gap: 20px; align-items: center; margin-bottom: 25px; width: 100%;">
            <div style="display: flex; flex-direction: column; gap: 8px; flex-shrink: 0;">
                <strong style="font-size: 15px;">Habilitar Controles:</strong>
                <button class="botonredondo ${controlesHabilitados ? 'berde' : 'brojo'}" id="alternacontroles" style="width: 160px; height: 50px; font-size: 0.95rem;">
                    ${controlesHabilitados ? 'HABILITADO' : 'DESHABILITADO'}
                </button>
            </div>
            <div id="bloquearchivosgestion" style="display: ${controlesHabilitados ? 'flex' : 'none'}; flex-direction: row; gap: 12px; align-items: flex-end; flex-wrap: wrap;">
                <button class="botonredondo berde" id="guardarajustes" style="width: 160px; font-size: 0.85rem; height: 50px;">GUARDAR</button>
                <button class="botonredondo bazul" id="cargarajustes" style="width: 160px; font-size: 0.85rem; height: 50px;">CARGAR</button>
                <button class="botonredondo bamarillo" id="restaurarajustes" style="width: 160px; font-size: 0.85rem; height: 50px;">PREDETERMINADO</button>
            </div>
        </div>

        <div id="contenedorcontroles" style="display: ${controlesHabilitados ? 'block' : 'none'};">
            <p style="font-size: 14px; color: #aaa; margin-bottom: 15px;">Haz clic en un botón y presiona cualquier tecla para cambiarla:</p>
            <div class="controles-config" style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 25px;">
                
                <!--Jugar Mano-->
                <div style="display: flex; justify-content: space-between; width: 340px; align-items: center;">
                    <span>Jugar Mano:</span>
                    <button class="botonredondo bgris" id="controljugar" style="width: 110px; height: 40px; font-size: 0.95rem; text-transform: uppercase;">${teclaJugar}</button>
                </div>
                
                <!--Descartar-->
                <div style="display: flex; justify-content: space-between; width: 340px; align-items: center;">
                    <span>Descartar:</span>
                    <button class="botonredondo bgris" id="controldescartar" style="width: 110px; height: 40px; font-size: 0.95rem; text-transform: uppercase;">${teclaDescartar}</button>
                </div>
                
                <!--Cancelar-->
                <div style="display: flex; justify-content: space-between; width: 340px; align-items: center;">
                    <span>Deseleccionar todo (X):</span>
                    <button class="botonredondo bgris" id="controlcancelar" style="width: 110px; height: 40px; font-size: 0.95rem; text-transform: uppercase;">${teclaCancelar}</button>
                </div>
                
                <!--Ordenar-->
                <div style="display: flex; justify-content: space-between; width: 340px; align-items: center;">
                    <span>Categoría / Palo:</span>
                    <button class="botonredondo bgris" id="controlordenar" style="width: 110px; height: 40px; font-size: 0.95rem; text-transform: uppercase;">${teclaOrdenar}</button>
                </div>
                
                <!--Baraja-->
                <div style="display: flex; justify-content: space-between; width: 340px; align-items: center;">
                    <span>Ver Baraja:</span>
                    <button class="botonredondo bgris" id="controlbaraja" style="width: 110px; height: 40px; font-size: 0.95rem; text-transform: uppercase;">${teclaBaraja}</button>
                </div>
            </div>
        </div>
        <input type="file" id="archivoconfig" accept=".txt" style="display: none;">`;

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
    let tamanoPaloCartaTemp = localStorage.getItem('palotamanoestilo') || '24';
    let anchoCartaTemp = localStorage.getItem('anchotamanocarta') || '76';
    let altoCartaTemp = localStorage.getItem('altotamanocarta') || '112';

    let boldGlobalTemp = localStorage.getItem('boldGlobal') === 'true';
    let boldTextosTemp = localStorage.getItem('boldTextos') === 'true';
    let boldCuadrosTemp = localStorage.getItem('boldCuadros') === 'true';
    let boldBotonesTemp = localStorage.getItem('boldBotones') === 'true';
    let boldCartasTemp = localStorage.getItem('boldCartas') !== 'false';

        const vistaejemploestilos = () => {
            const elementoTexto = document.getElementById('textoejemploestilo');
            const elementoCuadro = document.getElementById('cuadroejemploestilo');
            const elementoBoton = document.getElementById('botonejemploestilo');
            const elementoCarta = document.getElementById('cartaejemploestilo');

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

    vistaejemploestilos();

    const tamañoestilo = (id, obtenerValor, valorPredeterminado, minimo = 6, maximo = 72) => {
        const campo = document.getElementById(id);
        if (!campo) return;
        campo.addEventListener('input', () => {
            const valor = campo.value.trim();
            if (valor === '') return;
            const numero = Number(valor);
            if (!Number.isFinite(numero) || numero < minimo || numero > maximo) return;
            obtenerValor(numero.toString());
            vistaejemploestilos();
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
            vistaejemploestilos();
        });
    };
    tamañoestilo('globaltamanoestilo', valor => {
        tamanoGlobalTemp = valor;
        tamanoBotonesTemp = valor;
        tamanoTextosTemp = valor;
        tamanoCuadrosTemp = valor;
    }, '14');

    tamañoestilo('botontamanoestilo', valor => {
        tamanoBotonesTemp = valor;
    }, '19.6');

    tamañoestilo('textotamanoestilo', valor => {
        tamanoTextosTemp = valor;
    }, '14');

    tamañoestilo('cuadrotamanoestilo', valor => {
        tamanoCuadrosTemp = valor;
    }, '13');
    tamañoestilo('cartatamanoestilo', valor => {
        tamanoCartasTemp = valor;
    }, '20', 8, 48);

    const tamañocarta = (id, obtenerValor, predeterminado, minimo, maximo) => {
        const campo = document.getElementById(id);
        if (!campo) return;
        const agregarcarta = () => {
            const numero = Number(campo.value);
            if (campo.value.trim() === '' || !Number.isFinite(numero)) campo.value = predeterminado;
            campo.value = String(Math.min(maximo, Math.max(minimo, Number(campo.value))));
            obtenerValor(campo.value);
            vistaejemploestilos();
        };
        campo.addEventListener('input', () => {
            const numero = Number(campo.value);
            if (campo.value.trim() === '' || !Number.isFinite(numero) || numero < minimo || numero > maximo) return;
            obtenerValor(campo.value);
            vistaejemploestilos();
        });
        campo.addEventListener('change', agregarcarta);
    };
    tamañocarta('anchotamanocarta', valor => { anchoCartaTemp = valor; }, '76', 50, 140);
    tamañocarta('altotamanocarta', valor => { altoCartaTemp = valor; }, '112', 70, 200);

    tamañoestilo('palotamanoestilo', valor => { tamanoPaloCartaTemp = valor; }, '24', 8, 64);

    const selectorFuenteCartas = document.getElementById('cartaselectorestilo');
    if (selectorFuenteCartas) selectorFuenteCartas.onchange = evento => {
        fuenteCartasTemp = evento.target.value;
        vistaejemploestilos();
    };
    const botonBoldCartas = document.getElementById('cartabotonbold');
    if (botonBoldCartas) botonBoldCartas.onclick = () => {
        boldCartasTemp = !boldCartasTemp;
        botonBoldCartas.textContent = boldCartasTemp ? 'B' : 'N';
        botonBoldCartas.setAttribute('aria-pressed', String(boldCartasTemp));
        vistaejemploestilos();
    };
    document.getElementById('botoncambiaestilo').onclick = () => {
        modoFuente = modoFuente === 'simplificado' ? 'avanzado' : 'simplificado';
        localStorage.setItem('modoFuente', modoFuente);
        document.getElementById('accesoajustes').click();
    };
    if (modoFuente === 'simplificado') {
        const selectorGlobal = document.getElementById('globalselectorestilo');
        if (selectorGlobal) {
            selectorGlobal.onchange = (e) => {
                fuenteGlobalTemp = e.target.value;
                fuenteBotonesTemp = fuenteGlobalTemp;
                fuenteTextosTemp = fuenteGlobalTemp;
                fuenteCuadrosTemp = fuenteGlobalTemp;
                vistaejemploestilos();
            };
            const botonBoldGlobal = document.getElementById('globalbotonbold');
            if (botonBoldGlobal) {
                const cambiarletranegrita = () => {
                    botonBoldGlobal.textContent = boldGlobalTemp ? 'B' : 'N';
                    botonBoldGlobal.setAttribute('aria-pressed', String(boldGlobalTemp));
                };
                cambiarletranegrita();
                botonBoldGlobal.onclick = () => {
                    boldGlobalTemp = !boldGlobalTemp;
                    cambiarletranegrita();
                    vistaejemploestilos();
                };
            }
        }
    }
    else {
        const selectorBotones = document.getElementById('botonselectorestilo');
        const selectorTextos = document.getElementById('textoselectorestilo');
        const selectorCuadros = document.getElementById('cuadroselectorestilo');
        if (selectorBotones) {
            selectorBotones.onchange = (e) => {
                fuenteBotonesTemp = e.target.value;
                vistaejemploestilos();
            };
        }
        if (selectorTextos) {
            selectorTextos.onchange = (e) => {
                fuenteTextosTemp = e.target.value;
                vistaejemploestilos();
            };
        }
        if (selectorCuadros) {
            selectorCuadros.onchange = (e) => {
                fuenteCuadrosTemp = e.target.value;
                vistaejemploestilos();
            };
        }
        // Botón de negrita para textos
        const botonBoldTextos = document.getElementById('textobotonbold');
        if (botonBoldTextos) {
            const cambiarletranegrita = () => {
                botonBoldTextos.textContent = boldTextosTemp ? 'B' : 'N';
                botonBoldTextos.setAttribute('aria-pressed', String(boldTextosTemp));
            };

            cambiarletranegrita();

            botonBoldTextos.onclick = () => {
                boldTextosTemp = !boldTextosTemp;
                cambiarletranegrita();
                vistaejemploestilos();
            };
        }

        // Botón de negrita para cuadros
        const botonBoldCuadros = document.getElementById('cuadrobotonbold');

        if (botonBoldCuadros) {
            const cambiarletranegrita = () => {
                botonBoldCuadros.textContent = boldCuadrosTemp ? 'B' : 'N';
                botonBoldCuadros.setAttribute('aria-pressed', String(boldCuadrosTemp));
            };

            cambiarletranegrita();

            botonBoldCuadros.onclick = () => {
                boldCuadrosTemp = !boldCuadrosTemp;
                cambiarletranegrita();
                vistaejemploestilos();
            };
        }

        // Botón de negrita para botones
        const botonBoldBotones = document.getElementById('btnbotonbold');

        if (botonBoldBotones) {
            const cambiarletranegrita = () => {
                botonBoldBotones.textContent = boldBotonesTemp ? 'B' : 'N';
                botonBoldBotones.setAttribute('aria-pressed', String(boldBotonesTemp));
            };
            cambiarletranegrita();
            botonBoldBotones.onclick = () => {
                boldBotonesTemp = !boldBotonesTemp;
                cambiarletranegrita();
                vistaejemploestilos();
            };
        }
    }
    document.getElementById('aplicarcartaestilo').onclick = () => {
        localStorage.setItem('fuenteCartas', fuenteCartasTemp);
        localStorage.setItem('tamanoCartas', tamanoCartasTemp);
        localStorage.setItem('palotamanoestilo', tamanoPaloCartaTemp);
        localStorage.setItem('anchotamanocarta', anchoCartaTemp);
        localStorage.setItem('altotamanocarta', altoCartaTemp);
        localStorage.setItem('boldCartas', String(boldCartasTemp));
        alert('Configuración de cartas aplicada');
    };

    document.getElementById('aplicartextoestilo').onclick = () => {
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
        agregarestilo();
        alert("Configuración de fuentes aplicada");
    };
    const botonToggle = document.getElementById('alternacontroles');
    const capaControles = document.getElementById('contenedorcontroles');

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
            document.getElementById('accesoajustes').click();
        };
    }

    const deslizadorVolumen = document.getElementById('volumencontrol');
    const etiquetaPorcentaje = document.getElementById('porcentajevolumen');
    
    if (deslizadorVolumen && etiquetaPorcentaje) {
        deslizadorVolumen.oninput = (evento) => {
            const valorVolumen = evento.target.value;
            etiquetaPorcentaje.textContent = `${valorVolumen}%`;
            reproductorMusica.volume = valorVolumen / 100;
            localStorage.setItem('volumencontrol', valorVolumen);
        };
    }

    if (controlesHabilitados) {
        const mapeoTeclas = [
            { id: 'controljugar', llaveAlmacen: 'keyPlay' },
            { id: 'controldescartar', llaveAlmacen: 'keyDiscard' },
            { id: 'controlcancelar', llaveAlmacen: 'keyCancel' },
            { id: 'controlordenar', llaveAlmacen: 'keySort' },
            { id: 'controlbaraja', llaveAlmacen: 'keyDeck' }
        ];

        mapeoTeclas.forEach(item => {
            const botonTecla = document.getElementById(item.id);
            if (!botonTecla) return;
            
            botonTecla.onclick = () => {
                botonTecla.textContent = "???";
                botonTecla.style.backgroundImage = "none";
                botonTecla.style.backgroundColor = "#1f2e33";

                const recibircontrol = (eventoTeclado) => {
                    eventoTeclado.preventDefault();
                    let teclaDetectada = eventoTeclado.key;
                    if (eventoTeclado.code === 'Space') teclaDetectada = 'SPACE';
                    localStorage.setItem(item.llaveAlmacen, teclaDetectada);
                    botonTecla.textContent = teclaDetectada.toUpperCase();
                    botonTecla.style.backgroundImage = "";
                    botonTecla.style.backgroundColor = "";
                    
                    document.removeEventListener('keydown', recibircontrol);
                };
                document.addEventListener('keydown', recibircontrol);
            };
        });

        document.getElementById('guardarajustes').onclick = () => {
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

        const selectorDeArchivo = document.getElementById('archivoconfig');
        document.getElementById('cargarajustes').onclick = () => selectorDeArchivo.click();
        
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
                    document.getElementById('accesoajustes').click();
                } catch (error) {
                    alert("Error: El archivo de controles no es válido.");
                }
            };
            lectorArchivos.readAsText(archivoCargado);
        };

        document.getElementById('restaurarajustes').onclick = () => {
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
            localStorage.setItem('palotamanoestilo', '24');
            localStorage.setItem('anchotamanocarta', '76');
            localStorage.setItem('altotamanocarta', '112');

            localStorage.setItem('boldGlobal', 'false');
            localStorage.setItem('boldTextos', 'false');
            localStorage.setItem('boldCuadros', 'false');
            localStorage.setItem('boldBotones', 'false');
            localStorage.setItem('boldCartas', 'true');

            alert("Configuraciones restablecidas a los valores de fábrica.");
            document.getElementById('accesoajustes').click();
        };
    }
};

document.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'botonfuentes') {
        const modalFuentes = document.getElementById('avanzadoestilo');
        if (modalFuentes) modalFuentes.classList.add('open');
    }
    if (e.target && e.target.id === 'botoncerrarestilos') {
        const modalFuentes = document.getElementById('avanzadoestilo');
        if (modalFuentes) {
            modalFuentes.classList.remove('open');
            limpiarcampoestilo();
        }
    }
});

document.addEventListener('click', (e) => {
    if (!e.target || !e.target.classList.contains('btnpestana')) return;
    
    document.querySelectorAll('.btnpestana').forEach(btn => btn.classList.remove('activa'));
    document.querySelectorAll('.seccionfuente').forEach(panel => panel.style.display = 'none');
    
    e.target.classList.add('activa');
    if (e.target.id === 'pestanaarchivo') document.getElementById('archivopanel').style.display = 'block';
    if (e.target.id === 'pestanaembed') document.getElementById('embedpanel').style.display = 'block';
    if (e.target.id === 'pestanaimportar') document.getElementById('importarpanel').style.display = 'block';
});

document.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'botonagregarestilo') {
        const inputArchivo = document.getElementById('agregararchivoestilo');
        if (inputArchivo) inputArchivo.click();
    }
});

document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'agregararchivoestilo') {
        const botonArchivo = document.getElementById('botonagregarestilo');
        if (botonArchivo && e.target.files[0]) {
            botonArchivo.textContent = e.target.files[0].name.toUpperCase();
        }
    }
});

document.addEventListener('click', async (e) => {
    if (e.target && e.target.id === 'nuevoestiloboton') {
        const inputNombre = document.getElementById('agreganombrestilo');
        const nuevonombrefuente = inputNombre ? inputNombre.value.trim() : '';
        
        if (!nuevonombrefuente) {
            alert("Error: Debes ingresar un nombre para la fuente.");
            return;
        }

        let tipometodo = '';
        let datofuente = '';

        if (document.getElementById('archivopanel').style.display === 'block') {
            tipometodo = 'archivo';
            const fileInput = document.getElementById('agregararchivoestilo');
            if (!fileInput || !fileInput.files[0]) {
                alert("Error: Selecciona un archivo de tipografía (.ttf, .otf, .woff).");
                return;
            }
            datofuente = await codificafuentearchivo(fileInput.files[0]);
        } 
        else if (document.getElementById('embedpanel').style.display === 'block') {
            tipometodo = 'embed';
            const txtEmbed = document.getElementById('codigoembed').value;
            const regexHref = /href=["']([^"']+)["']/i;
            const coincidencia = txtEmbed.match(regexHref);
            if (!coincidencia || !coincidencia[1]) {
                alert("Error: Código Embed no válido. Asegúrate de copiar el tag <link> completo.");
                return;
            }
            datofuente = coincidencia[1];
        } 
        else if (document.getElementById('importarpanel').style.display === 'block') {
            tipometodo = 'import';
            const textoImport = document.getElementById('textoimportar').value.trim();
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
        document.getElementById('avanzadoestilo').classList.remove('open');
        limpiarcampoestilo();
        recargarexternoestilo();
        document.getElementById('accesoajustes').click();
    }
});

function codificafuentearchivo(file) {
    return new Promise((resolve, reject) => {
        const lector = new FileReader();
        lector.onload = () => resolve(lector.result);
        lector.onerror = error => reject(error);
        lector.readAsDataURL(file);
    });
}

function limpiarcampoestilo() {
    if (document.getElementById('agreganombrestilo')) document.getElementById('agreganombrestilo').value = '';
    if (document.getElementById('codigoembed')) document.getElementById('codigoembed').value = '';
    if (document.getElementById('textoimportar')) document.getElementById('textoimportar').value = '';
    if (document.getElementById('agregararchivoestilo')) document.getElementById('agregararchivoestilo').value = '';
    const btnArchivo = document.getElementById('botonagregarestilo');
    if (btnArchivo) btnArchivo.textContent = 'SELECCIONAR ARCHIVO';
}


function recargarexternoestilo() {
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
recargarexternoestilo();

document.addEventListener('click', (e) => {
    const botonGestionar = e.target.closest('#botongestionar');
    const botonCerrarGestion = e.target.closest('#botoncerrargestion');

    if (botonGestionar) {
        e.preventDefault();
        const modalGestion = document.getElementById('gestionestilo');
        if (modalGestion) {
            modalGestion.classList.add('open');
            listagestionarfuente();
        }
    }

    if (botonCerrarGestion) {
        e.preventDefault();
        const modalGestion = document.getElementById('gestionestilo');
        if (modalGestion) {
            modalGestion.classList.remove('open');
        }
    }
});

function listagestionarfuente() {
    const contenedorLista = document.getElementById('listagestionestilo');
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
                No hay tipografías instaladas para administrar
            </p>
        `;
        return;
    }

    fuentesOrdenadas.forEach((fuente, indice) => {
        const fila = document.createElement('div');

        fila.className = 'cuadrointerno';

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
                ">${fuente.base ? 'Base' : 'Externo'}</span>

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
                    `
                    : `
                        <button
                            class="botonredondo bamarillo btn-renombrar-fuente"
                            data-id="${fuente.id}"
                            style="width: 65px; height: 28px; font-size: 0.75rem; border-radius: 4px; padding: 0;"
                        >NOMBRE</button>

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

        listagestionarfuente();

        document.getElementById('accesoajustes').click();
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

            listagestionarfuente();

            document.getElementById('accesoajustes').click();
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

            listagestionarfuente();

            document.getElementById('accesoajustes').click();
        }

        return;
    }
});

/*Fin del Script*/