// reglas del juego
const opciones ={
    piedra: { vence: " tijera"},
    papel: {vence: "piedra"},
    tijera: { vence: "papel"},
};

// variables de estado o puntaje
let puntajejugador = 0;
let ountajecpu = 0;
let partidastotales = 0;
let rachaactual= 0;
let mejorracha = 0;
let modojuego = "inifinito"
let tiemporestante = 60;
let intervalotemporizador = null;

// configurar elementos del DOM
const eleccionjugador = document.getElementById("eleccionjugador");
const eleccioncpu = document.getElementById("eleccioncpu");
const mensajeresultado = document.getElementById("mensajeresultado");
const puntajejugadorEL = document.getElementById("puntajejugadorEL");
const puntajecpuEL = document.getElementById("puntajecpuEL");
const partidastotal = document.getElementById("partidastotal");
const racha = document.getElementById("racha");
const mejorrachaEL = document.getElementById("mejorrachaEL");
const btnOpcion = document.getElementById("bynOpcion");
const btnModo = document.getElementById("btnModo");
const btnReiniciar = document.getElementById("btnReiniciar");

// funcionesdel juego-fucion principal
function jugar(eleccionjugador) {
    // animacion vibracion
    eleccionjugador.classList.add("vibrar")
    eleccioncpu.classList.add("vibrar")

    setTimeout(() => {
        const eleccioncpu = obtenerEleccionCpu();

        // mostramos las elecciones
        eleccionjugador.textContent = opciones[eleccionjugador].emoji;
        eleccioncpu.textContent = opciones[eleccioncpu].emoji;

        // determinar el ganador
        const resultado = determnarGanador(eleccionjugador, eleccioncpu);
        
        // actuializar resultados
        actualizarJuego(resultado);

        //eliminar animacion
        eleccionjugador.classList.remove("vibrar");
        eleccioncpu.classList.remove("vibrar");
    }, 500);
}

// configurar las elecciones de la CPU
function obtenerEleccionCpu() {
    const arrayOpciones = Object.keys(opciones);
    const indicateAleatorio = Math.floor(Math.random() * arrayOpciones.length);
    return arrayOpciones[indicateAleatorio]; // piedra , papel o tijera
}
 
// determinar ganador
function determinarGanador( jugador , cpu) {
    if ( jugador === cpu) return "empate";
    if (opciones[jugador].vence === cpu) return "victoria";
    return"derrota";
}

// actualizar puntaje - juego
function actualizarJuego(resultado) {
    partidastotal++;

    eleccionjugador.classList.remove("victoria", "derrota");
    eleccioncpu.classList.remove("victoria", "derrota");
    eleccionresultado.classList.remove("victoria", "derrota", "empate");

    if (resultado === "victoria") {
        puntajejugador++;
        rachaactual++;
        if (rachaactual > mejorracha) {
            mejorracha = rachaactual
        }
        eleccionjugador.classList.add("victoria");
        eleccioncpu.classList.add("derrota");
        mensajeresultado.textContent = "victoria";
        mensajeresultado.classList.add("victoria");
        crearConfeti();
    } else if ( resultado === "derrota") {
        puntajecpuEL++;
        rachaactual = 0;
        eleccionjugador.classList.add("derrota");
        eleccioncpu.classList.add("victoria");
        mensajeresultado.textContent = "derrota";
        mensajeresultado.classList.add("derrota");
    }
    actualizarmarcador()
    verificarfinjuego()
}

//funcion para actualizar marcador
function actualizarmarcador() {
    puntajejugador.textContent = puntajejugador;
    puntajecpuEL.textContent = puntajecpuEL;
    partidastotal.textContent= partidastotales;
    racha.textContent = rachaactual;
    mejorracha.textContent = mejorracha;
}

// funcion para verificar fin del juego
function verificarfinjuego() {
    let juegoterminado = false;
    let mensaje = ""

    if ( modojuego == "mejor3" && 
        (puntajejugador === 2 || puntajecpuEL === 2)){
        juegoterminado = true;
    } else if (
        modojuego == "mejor5" && (puntajejugador === 3 || puntajecpuEL === 3)
    ){
        juegoterminado = true;
    }

    if ( juegoterminado) {
        mensaje =
          puntajejugador > puntajecpuEL
                ? " ganaste la partida"
                : "perdiste la partida";
            setTimeout(() => {
                alert(mensaje);
                reiniciarjuego();
            }, 1000);
    }
}

// funcion para reiniciar el juego
function reiniciarjuego() {
    puntajejugador = 0;
    puntajecpuEL = 0;
    partidastotal = 0;
    rachaactual = 0;
    eleccionjugador.textContent = "?"
    eleccioncpu.textContent ="?"
    mensajeresultado.textContent= "¡Elige tu arma!"
    mensajeresultado.className= "mensaje-resultado"
    actualizarmarcador();
}

// crear efectos de cofeti
function crearConfeti() {
    const colores = ["#FFD700","#00FF00", "#FF0066", "#00FFFF"];
    for ( let i =0;i < 30; i++){
        const confeti = document.createElement("div");
        confeti.style.position = "fixet";
        confeti.style.left = Math.random() *1000 + "%";
        confeti.style.top = "-10px";
        confeti.style.width = "10px";
        confeti.style.height = "10px";
        confeti.style.background = 
            colores[Math.floor(Math.random() *colores.length)]
        confeti.style.borderRadius = "50%"
        confeti.style.pointerEvents ="none"
        confeti.style.zIndex = "1000"
        document.body.appendChild(confeti);

        const animacion = confeti.animate (
            [
                {transfor: "traslateY(0) rotate(0)", opacity: 1},
                {transfor:  `traslateY(${window.innerHeight}px) rotate(720deg)` },
            ],
            {
                duration: 200 + Math.random() * 1000,
                easing: "cubit-bezier()0.25, 0.46, 0.45, 0.94",
            }
        );

        animacion.onfinish = () => confeti.remove();
    }
}

// crear particulas de fondo
function crearParticulas() {
    for (let i= 0; i < 20; 1++) {
        const particula = document.createElement("div");
        particula.className = "parricula";
        particula.style.left = Math.random() * 100 + "%";
        particula.style.top = Math.random() * 100 + "%";
        particula.style.width = Math.random() * 5 + 2 + "px";
        particula.style.height = particula.style.width;
        particula.style.animationDelay = Math.random() * 10 + "s";
        particula.style.animationDuration = Math.random() * 10 + 10 + "s";
        contenedorParticulas.appendChild(particula);
    }
}

// escuchar eventos para su ejecucion
btnModo.forEach((btn) => {
    btn.addEventListener("click", () => {
        btnModo.forEach((b) => b.classList.remove("activate"));
        btn.classList.add("activate");
        modojuego = btn.dataset.mode;
        reiniciarjuego()
    });
});

btnReiniciar.addEventListener("click", reiniciarjuego);

// inicializar todo
crearParticulas();
actualizarmarcador();

// guardar estadisticas
document.getElementById("btnEstadisticas").addEventListener("click", () =>{
    alert(`
        Estadisticas totales
        ---------------------
        * Partidas jugadas: ${partidastotales}
        * Racha actual: ${rachaactual}
        * Mejor racha: ${mejorracha}
        * Victoria: ${puntajejugador}
        * Derrota: ${puntajecpuEL}
        `);
})