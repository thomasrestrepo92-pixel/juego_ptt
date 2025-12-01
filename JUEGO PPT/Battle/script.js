// CONFIGURACIÓN DEL JUEGO
const opciones = {
  piedra: { emoji: "🗿", vence: "tijera" },
  papel: { emoji: "📄", vence: "piedra" },
  tijera: { emoji: "✂️", vence: "papel" },
};

// VARIABLES DE ESTADO
let puntajeJugador = 0;
let puntajeCpu = 0;
let partidasTotales = 0;
let rachaActual = 0;
let mejorRacha = 0;
let modoJuego = "infinito";
let tiempoRestante = 60;
let intervaloTemporizador = null;

// ELEMENTOS DEL DOM
// Esto permite manipular los elementos HTML desde JavaScript, es decir, actualizar el contenido, agregar clases CSS, etc.
const eleccionJugadorEl = document.getElementById("eleccionJugador"); // Elemento que muestra la elección del jugador
const eleccionCpuEl = document.getElementById("eleccionCpu"); // Elemento que muestra la elección de la CPU
const mensajeResultadoEl = document.getElementById("mensajeResultado"); // Elemento que muestra el mensaje del resultado
const puntajeJugadorEl = document.getElementById("puntajeJugador"); // Elemento que muestra el puntaje del jugador
const puntajeCpuEl = document.getElementById("puntajeCpu"); // Elemento que muestra el puntaje de la CPU
const partidasTotalesEl = document.getElementById("partidasTotales"); // Elemento que muestra el total de partidas jugadas
const rachaEl = document.getElementById("racha"); // Elemento que muestra la racha actual del jugador
const mejorRachaEl = document.getElementById("mejorRacha"); // Elemento que muestra la mejor racha del jugador
const btnOpcion = document.querySelectorAll(".btn-opcion"); // Botones de opciones (piedra, papel, tijera)
const btnModo = document.querySelectorAll(".btn-modo"); // Botones de modo de juego (mejor de 3, mejor de 5, infinito)
const btnReiniciar = document.getElementById("btnReiniciar"); // Botón para reiniciar el juego

// FUNCIÓN PRINCIPAL: JUGAR
function jugar(eleccionJugador) {
  // Animación de sacudida
  eleccionJugadorEl.classList.add("sacudir");
  eleccionCpuEl.classList.add("sacudir");

  setTimeout(() => {
    const eleccionCpu = obtenerEleccionCpu();

    // Mostrar elecciones
    eleccionJugadorEl.textContent = opciones[eleccionJugador].emoji; // Mostrar emoji de la elección del jugador
    eleccionCpuEl.textContent = opciones[eleccionCpu].emoji; // Mostrar emoji de la elección de la CPU

    // Determinar ganador
    const resultado = determinarGanador(eleccionJugador, eleccionCpu); // "victoria", "derrota" o "empate"

    // Actualizar UI
    actualizarJuego(resultado);

    // Remover animación
    eleccionJugadorEl.classList.remove("sacudir");
    eleccionCpuEl.classList.remove("sacudir");
  }, 500);
}

// CPU HACE SU ELECCIÓN
function obtenerEleccionCpu() {
  const arrayOpciones = Object.keys(opciones);
  const indiceAleatorio = Math.floor(Math.random() * arrayOpciones.length); // Índice aleatorio entre 0 y 2
  return arrayOpciones[indiceAleatorio]; // Retorna "piedra", "papel" o "tijera"
}

// DETERMINAR GANADOR
function determinarGanador(jugador, cpu) {
  if (jugador === cpu) return "empate";
  if (opciones[jugador].vence === cpu) return "victoria";
  return "derrota";
}

// ACTUALIZAR JUEGO
function actualizarJuego(resultado) {
  partidasTotales++;

  // Remover clases anteriores
  eleccionJugadorEl.classList.remove("victoria", "derrota");
  eleccionCpuEl.classList.remove("victoria", "derrota");
  mensajeResultadoEl.classList.remove("victoria", "derrota", "empate");

  if (resultado === "victoria") {
    puntajeJugador++;
    rachaActual++;
    if (rachaActual > mejorRacha) {
      mejorRacha = rachaActual;
    }
    eleccionJugadorEl.classList.add("victoria");
    eleccionCpuEl.classList.add("derrota");
    mensajeResultadoEl.textContent = "🎉 ¡VICTORIA! 🎉";
    mensajeResultadoEl.classList.add("victoria");
    crearConfeti();
  } else if (resultado === "derrota") {
    puntajeCpu++;
    rachaActual = 0;
    eleccionJugadorEl.classList.add("derrota");
    eleccionCpuEl.classList.add("victoria");
    mensajeResultadoEl.textContent = "💀 DERROTA 💀";
    mensajeResultadoEl.classList.add("derrota");
  } else {
    mensajeResultadoEl.textContent = "🤝🏻 EMPATE 🤝🏻";
    mensajeResultadoEl.classList.add("empate");
  }

  actualizarMarcador();
  verificarFinJuego();
}

// ACTUALIZAR MARCADOR
function actualizarMarcador() {
  puntajeJugadorEl.textContent = puntajeJugador;
  puntajeCpuEl.textContent = puntajeCpu;
  partidasTotalesEl.textContent = partidasTotales;
  rachaEl.textContent = rachaActual;
  mejorRachaEl.textContent = mejorRacha;
}

// VERIFICAR FIN DE JUEGO
function verificarFinJuego() {
  let juegoTerminado = false;
  let mensaje = "";

  if (modoJuego === "mejor3" && (puntajeJugador === 2 || puntajeCpu === 2)) {
    juegoTerminado = true;
  } else if (
    modoJuego === "mejor5" &&
    (puntajeJugador === 3 || puntajeCpu === 3)
  ) {
    juegoTerminado = true;
  }

  if (juegoTerminado) {
    mensaje =
      puntajeJugador > puntajeCpu
        ? "🏆 ¡GANASTE LA SERIE! 🏆"
        : "😢 PERDISTE LA SERIE 😢";
    setTimeout(() => {
      alert(mensaje);
      reiniciarJuego();
    }, 1000);
  }
}

// REINICIAR JUEGO
function reiniciarJuego() {
  puntajeJugador = 0;
  puntajeCpu = 0;
  partidasTotales = 0;
  rachaActual = 0;
  eleccionJugadorEl.textContent = "❓";
  eleccionCpuEl.textContent = "❓";
  mensajeResultadoEl.textContent = "¡Elige tu arma!";
  mensajeResultadoEl.className = "mensaje-resultado";
  actualizarMarcador();
}

// CREAR CONFETTI
function crearConfeti() {
  const colores = ["#FFD700", "#00ff00", "#ff0066", "#00ffff"];
  for (let i = 0; i < 30; i++) {
    const confeti = document.createElement("div");
    confeti.style.position = "fixed";
    confeti.style.left = Math.random() * 100 + "%";
    confeti.style.top = "-10px";
    confeti.style.width = "10px";
    confeti.style.height = "10px";
    confeti.style.background =
      colores[Math.floor(Math.random() * colores.length)];
    confeti.style.borderRadius = "50%";
    confeti.style.pointerEvents = "none";
    confeti.style.zIndex = "1000";
    document.body.appendChild(confeti);

    const animacion = confeti.animate(
      [
        { transform: "translateY(0) rotate(0deg)", opacity: 1 },
        {
          transform: `translateY(${window.innerHeight}px) rotate(720deg)`,
          opacity: 0,
        },
      ],
      {
        duration: 2000 + Math.random() * 1000,
        easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      }
    );

    animacion.onfinish = () => confeti.remove();
  }
}

// CREAR PARTÍCULAS DE FONDO
function crearParticulas() {
  const contenedorParticulas = document.getElementById("particles");
  for (let i = 0; i < 20; i++) {
    const particula = document.createElement("div");
    particula.className = "particula";
    particula.style.left = Math.random() * 100 + "%";
    particula.style.top = Math.random() * 100 + "%";
    particula.style.width = Math.random() * 5 + 2 + "px";
    particula.style.height = particula.style.width;
    particula.style.animationDelay = Math.random() * 10 + "s";
    particula.style.animationDuration = Math.random() * 10 + 10 + "s";
    contenedorParticulas.appendChild(particula);
  }
} // FUNCIÓN DE TRADUCCIÓN PARA COMPATIBILIDAD
function traducirOpcion(opcionIngles) {
  const traducciones = {
    rock: "piedra",
    paper: "papel",
    scissors: "tijera",
  };
  return traducciones[opcionIngles] || opcionIngles;
}

// ESCUCHADORES DE EVENTOS
btnOpcion.forEach((btn) => {
  btn.addEventListener("click", () => {
    const opcion = btn.dataset.choice;
    const opcionTraducida = traducirOpcion(opcion);
    jugar(opcionTraducida);
  });
});

btnModo.forEach((btn) => {
  btn.addEventListener("click", () => {
    btnModo.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    modoJuego = btn.dataset.mode;
    reiniciarJuego();
  });
});

btnReiniciar.addEventListener("click", reiniciarJuego);

// INICIALIZAR
crearParticulas();
actualizarMarcador();

// GUARDAR ESTADÍSTICAS
document.getElementById("btnEstadisticas").addEventListener("click", () => {
  alert(`
📊 ESTADÍSTICAS TOTALES
━━━━━━━━━━━━━━━━━━━━
Partidas jugadas: ${partidasTotales}
Racha actual: ${rachaActual}
Mejor racha: ${mejorRacha}
Victorias: ${puntajeJugador}
Derrotas: ${puntajeCpu}
            `);
});
