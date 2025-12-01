/* ==========================================
   SISTEMA DE PARTÍCULAS - BATTLE PPT
   ========================================== */

// ==========================================
// CREAR PARTÍCULAS DE FONDO
// ==========================================

function createBackgroundparticulas() {
  const particulasContainer = document.getElementById("particulas");
  if (!particulasContainer) return;

  const particleCount = 30;
  const colors = ["#FFD700", "#667eea", "#764ba2", "#00ff00", "#ff0066"];

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";

    // Posición aleatoria
    const left = Math.random() * 100;
    const top = Math.random() * 100;

    // Tamaño aleatorio
    const size = Math.random() * 6 + 2;

    // Color aleatorio
    const color = colors[Math.floor(Math.random() * colors.length)];

    // Duración de animación aleatoria
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 5;

    particle.style.cssText = `
            position: absolute;
            left: ${left}%;
            top: ${top}%;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            opacity: ${Math.random() * 0.5 + 0.3};
            pointer-events: none;
            animation: float ${duration}s ease-in-out ${delay}s infinite;
            box-shadow: 0 0 10px ${color};
        `;

    particulasContainer.appendChild(particle);
  }
}

// ==========================================
// KEYFRAMES PARA PARTÍCULAS
// ==========================================

function addParticleAnimations() {
  const style = document.createElement("style");
  style.textContent = `
        @keyframes float {
            0%, 100% {
                transform: translateY(0px) translateX(0px) scale(1);
            }
            25% {
                transform: translateY(-100px) translateX(50px) scale(1.1);
            }
            50% {
                transform: translateY(-200px) translateX(-50px) scale(0.9);
            }
            75% {
                transform: translateY(-100px) translateX(100px) scale(1.05);
            }
        }
    `;
  document.head.appendChild(style);
}

// ==========================================
// INICIALIZAR PARTÍCULAS
// ==========================================

function initparticulas() {
  addParticleAnimations();
  createBackgroundparticulas();
}

// Ejecutar al cargar la página
document.addEventListener("DOMContentLoaded", initparticulas);
