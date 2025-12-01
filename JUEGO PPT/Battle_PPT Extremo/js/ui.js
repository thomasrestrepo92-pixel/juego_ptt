/* ==========================================
   FUNCIONES DE UI - BATTLE PPT
   ========================================== */

// ==========================================
// MOSTRAR MODAL
// ==========================================

function showModal(modal) {
  modal.classList.add("show");
  modal.style.animation = "fadeIn 0.3s ease-out";
}

// ==========================================
// OCULTAR MODAL
// ==========================================

function hideModal(modal) {
  modal.style.animation = "fadeOut 0.3s ease-out";
  setTimeout(() => {
    modal.classList.remove("show");
  }, 300);
}

// ==========================================
// CREAR CONFETI
// ==========================================

function createConfetti() {
  const colors = ["#FFD700", "#00ff00", "#ff0066", "#00ffff", "#ff00ff"];
  const confettiCount = 50;

  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement("div");
    confetti.style.position = "fixed";
    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.top = "-20px";
    confetti.style.width = Math.random() * 10 + 5 + "px";
    confetti.style.height = Math.random() * 10 + 5 + "px";
    confetti.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];
    confetti.style.borderRadius = Math.random() > 0.5 ? "50%" : "0%";
    confetti.style.pointerEvents = "none";
    confetti.style.zIndex = "9999";
    confetti.style.opacity = "1";

    document.body.appendChild(confetti);

    // Animación de caída
    const duration = Math.random() * 2000 + 2000;
    const rotation = Math.random() * 720 - 360;
    const xOffset = Math.random() * 200 - 100;

    confetti.animate(
      [
        {
          transform: "translateY(0) rotate(0deg) translateX(0)",
          opacity: 1,
        },
        {
          transform: `translateY(${
            window.innerHeight + 50
          }px) rotate(${rotation}deg) translateX(${xOffset}px)`,
          opacity: 0,
        },
      ],
      {
        duration: duration,
        easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      }
    ).onfinish = () => {
      confetti.remove();
    };
  }
}

// ==========================================
// CREAR CONFETI MASIVO (PARA VICTORIA)
// ==========================================

function createMassiveConfetti() {
  const colors = [
    "#FFD700",
    "#00ff00",
    "#ff0066",
    "#00ffff",
    "#ff00ff",
    "#feca57",
  ];
  const confettiCount = 150;

  // Lanzar confeti desde ambos lados
  for (let i = 0; i < confettiCount; i++) {
    setTimeout(() => {
      const confetti = document.createElement("div");

      // Posición aleatoria desde los lados
      const fromLeft = Math.random() > 0.5;
      confetti.style.position = "fixed";
      confetti.style.left = fromLeft ? "-20px" : window.innerWidth + "px";
      confetti.style.top = Math.random() * window.innerHeight + "px";
      confetti.style.width = Math.random() * 15 + 8 + "px";
      confetti.style.height = Math.random() * 15 + 8 + "px";
      confetti.style.backgroundColor =
        colors[Math.floor(Math.random() * colors.length)];
      confetti.style.borderRadius = Math.random() > 0.5 ? "50%" : "0%";
      confetti.style.pointerEvents = "none";
      confetti.style.zIndex = "9999";
      confetti.style.boxShadow = "0 0 10px currentColor";

      document.body.appendChild(confetti);

      // Animación atravesando la pantalla
      const duration = Math.random() * 1500 + 1000;
      const rotation = Math.random() * 1440 - 720;
      const targetX = fromLeft ? window.innerWidth + 100 : -100;
      const yOffset = Math.random() * 300 - 150;

      confetti.animate(
        [
          {
            transform: "translateX(0) translateY(0) rotate(0deg) scale(0)",
            opacity: 0,
          },
          {
            transform: `translateX(${targetX * 0.3}px) translateY(${
              yOffset * 0.3
            }px) rotate(${rotation * 0.3}deg) scale(1)`,
            opacity: 1,
            offset: 0.3,
          },
          {
            transform: `translateX(${targetX}px) translateY(${yOffset}px) rotate(${rotation}deg) scale(0.5)`,
            opacity: 0,
          },
        ],
        {
          duration: duration,
          easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }
      ).onfinish = () => {
        confetti.remove();
      };
    }, i * 20);
  }

  // Explosión central
  setTimeout(() => {
    for (let i = 0; i < 50; i++) {
      const confetti = document.createElement("div");
      confetti.style.position = "fixed";
      confetti.style.left = "50%";
      confetti.style.top = "50%";
      confetti.style.width = Math.random() * 12 + 6 + "px";
      confetti.style.height = Math.random() * 12 + 6 + "px";
      confetti.style.backgroundColor =
        colors[Math.floor(Math.random() * colors.length)];
      confetti.style.borderRadius = "50%";
      confetti.style.pointerEvents = "none";
      confetti.style.zIndex = "9999";

      document.body.appendChild(confetti);

      const angle = (Math.PI * 2 * i) / 50;
      const velocity = Math.random() * 300 + 200;
      const xVelocity = Math.cos(angle) * velocity;
      const yVelocity = Math.sin(angle) * velocity;

      confetti.animate(
        [
          {
            transform: "translate(-50%, -50%) scale(0)",
            opacity: 1,
          },
          {
            transform: `translate(${xVelocity}px, ${yVelocity}px) scale(1)`,
            opacity: 0,
          },
        ],
        {
          duration: 1500,
          easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }
      ).onfinish = () => {
        confetti.remove();
      };
    }
  }, 500);
}

// ==========================================
// NOTIFICACIÓN TOAST
// ==========================================

function showToast(message, type = "info") {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;

  const colors = {
    info: "#667eea",
    success: "#00ff00",
    error: "#ff0066",
    warning: "#feca57",
  };

  toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${colors[type] || colors.info};
        color: white;
        border-radius: 10px;
        font-family: 'Press Start 2P', cursive;
        font-size: 0.7em;
        z-index: 10000;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
        animation: slideInRight 0.3s ease-out;
    `;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = "slideOutRight 0.3s ease-in";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ==========================================
// ANIMACIONES CSS DINÁMICAS
// ==========================================

// Agregar keyframes para toast si no existen
if (!document.getElementById("toast-animations")) {
  const style = document.createElement("style");
  style.id = "toast-animations";
  style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
  document.head.appendChild(style);
}
