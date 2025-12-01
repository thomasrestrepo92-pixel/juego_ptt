/* ==========================================
   LÓGICA PRINCIPAL DEL JUEGO - BATTLE PPT
   ========================================== */

// ==========================================
// CONFIGURACIÓN DEL JUEGO
// ==========================================

const CHOICES = {
  rock: {
    emoji: "🗿",
    name: "Piedra",
    beats: "scissors",
  },
  paper: {
    emoji: "📄",
    name: "Papel",
    beats: "rock",
  },
  scissors: {
    emoji: "✂️",
    name: "Tijera",
    beats: "paper",
  },
};

// ==========================================
// VARIABLES DE ESTADO DEL JUEGO
// ==========================================

let gameState = {
  playerScore: 0,
  cpuScore: 0,
  totalGames: 0,
  currentStreak: 0,
  bestStreak: 0,
  totalWins: 0,
  totalLoses: 0,
  totalDraws: 0,
  gameMode: "infinite",
  roundsToWin: 0,
  currentRound: 1,
  isPlaying: true,
  soundEnabled: true,
  history: [],
};

// ==========================================
// ELEMENTOS DEL DOM
// ==========================================

const elements = {
  // Displays de elección
  playerChoiceEl: document.getElementById("playerChoice"),
  cpuChoiceEl: document.getElementById("cpuChoice"),

  // Marcador
  playerScoreEl: document.getElementById("playerScore"),
  cpuScoreEl: document.getElementById("cpuScore"),
  playerPercentageEl: document.getElementById("playerPercentage"),
  cpuPercentageEl: document.getElementById("cpuPercentage"),
  roundCounterEl: document.getElementById("roundCounter"),

  // Mensaje de resultado
  resultMessageEl: document.getElementById("resultMessage"),

  // Estadísticas
  totalGamesEl: document.getElementById("totalGames"),
  streakEl: document.getElementById("streak"),
  bestStreakEl: document.getElementById("bestStreak"),
  totalWinsEl: document.getElementById("totalWins"),
  totalLosesEl: document.getElementById("totalLoses"),
  totalDrawsEl: document.getElementById("totalDraws"),

  // Botones de elección
  choiceBtns: document.querySelectorAll(".choice-btn"),

  // Botones de modo
  modeBtns: document.querySelectorAll(".mode-btn"),

  // Botones de acción
  resetBtn: document.getElementById("resetBtn"),
  statsBtn: document.getElementById("statsBtn"),
  soundBtn: document.getElementById("soundBtn"),

  // Historial
  historyList: document.getElementById("historyList"),
  clearHistoryBtn: document.getElementById("clearHistoryBtn"),

  // Modales
  statsModal: document.getElementById("statsModal"),
  gameOverModal: document.getElementById("gameOverModal"),
  closeModalBtn: document.getElementById("closeModal"),
  playAgainBtn: document.getElementById("playAgainBtn"),
  modalStats: document.getElementById("modalStats"),
  gameOverTitle: document.getElementById("gameOverTitle"),
  gameOverMessage: document.getElementById("gameOverMessage"),
};

// ==========================================
// INICIALIZACIÓN DEL JUEGO
// ==========================================

function initGame() {
  loadGameState();
  setupEventListeners();
  updateAllDisplays();
  renderHistory();
}

// ==========================================
// CARGAR ESTADO DESDE LOCALSTORAGE
// ==========================================

function loadGameState() {
  const savedState = localStorage.getItem("battlePPTState");
  if (savedState) {
    try {
      const parsed = JSON.parse(savedState);
      gameState = { ...gameState, ...parsed };
    } catch (error) {
      console.error("Error al cargar estado:", error);
    }
  }
}

// ==========================================
// GUARDAR ESTADO EN LOCALSTORAGE
// ==========================================

function saveGameState() {
  try {
    localStorage.setItem("battlePPTState", JSON.stringify(gameState));
  } catch (error) {
    console.error("Error al guardar estado:", error);
  }
}

// ==========================================
// CONFIGURAR EVENT LISTENERS
// ==========================================

function setupEventListeners() {
  // Botones de elección
  elements.choiceBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (gameState.isPlaying) {
        const choice = btn.dataset.choice;
        playRound(choice);
      }
    });
  });

  // Botones de modo de juego
  elements.modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      changeGameMode(btn);
    });
  });

  // Botón de reinicio
  elements.resetBtn.addEventListener("click", resetGame);

  // Botón de estadísticas
  elements.statsBtn.addEventListener("click", showStatsModal);

  // Botón de sonido
  elements.soundBtn.addEventListener("click", toggleSound);

  // Botón de limpiar historial
  elements.clearHistoryBtn.addEventListener("click", clearHistory);

  // Cerrar modales
  elements.closeModalBtn.addEventListener("click", () => {
    hideModal(elements.statsModal);
  });

  elements.playAgainBtn.addEventListener("click", () => {
    hideModal(elements.gameOverModal);
    resetGame();
  });

  // Cerrar modal al hacer clic fuera
  window.addEventListener("click", (e) => {
    if (e.target === elements.statsModal) {
      hideModal(elements.statsModal);
    }
    if (e.target === elements.gameOverModal) {
      hideModal(elements.gameOverModal);
    }
  });

  // Atajos de teclado
  document.addEventListener("keydown", handleKeyPress);
}

// ==========================================
// MANEJAR TECLAS
// ==========================================

function handleKeyPress(e) {
  if (!gameState.isPlaying) return;

  const key = e.key.toLowerCase();

  if (key === "r") {
    playRound("rock");
  } else if (key === "p") {
    playRound("paper");
  } else if (key === "s" || key === "t") {
    playRound("scissors");
  }
}

// ==========================================
// JUGAR UNA RONDA
// ==========================================

function playRound(playerChoice) {
  // Deshabilitar botones temporalmente
  disableChoiceButtons(true);

  // Animación de sacudida
  elements.playerChoiceEl.classList.add("shake");
  elements.cpuChoiceEl.classList.add("shake");

  // Reproducir sonido de selección
  playSound("select");

  setTimeout(() => {
    const cpuChoice = getCPUChoice();

    // Mostrar elecciones
    showChoices(playerChoice, cpuChoice);

    // Determinar ganador
    const result = determineWinner(playerChoice, cpuChoice);

    // Actualizar estado del juego
    updateGameState(result, playerChoice, cpuChoice);

    // Mostrar resultado
    displayResult(result, playerChoice, cpuChoice);

    // Actualizar visualización
    updateAllDisplays();

    // Guardar en historial
    addToHistory(playerChoice, cpuChoice, result);

    // Guardar estado
    saveGameState();

    // Remover animación
    elements.playerChoiceEl.classList.remove("shake");
    elements.cpuChoiceEl.classList.remove("shake");

    // Verificar fin de juego
    checkGameOver();

    // Habilitar botones
    setTimeout(() => {
      disableChoiceButtons(false);
    }, 500);
  }, 600);
}

// ==========================================
// OBTENER ELECCIÓN DE LA CPU
// ==========================================

function getCPUChoice() {
  const choices = Object.keys(CHOICES);
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

// ==========================================
// MOSTRAR ELECCIONES
// ==========================================

function showChoices(playerChoice, cpuChoice) {
  elements.playerChoiceEl.textContent = CHOICES[playerChoice].emoji;
  elements.cpuChoiceEl.textContent = CHOICES[cpuChoice].emoji;
}

// ==========================================
// DETERMINAR GANADOR
// ==========================================

function determineWinner(playerChoice, cpuChoice) {
  if (playerChoice === cpuChoice) {
    return "draw";
  }

  if (CHOICES[playerChoice].beats === cpuChoice) {
    return "win";
  }

  return "lose";
}

// ==========================================
// ACTUALIZAR ESTADO DEL JUEGO
// ==========================================

function updateGameState(result, playerChoice, cpuChoice) {
  gameState.totalGames++;
  gameState.currentRound++;

  if (result === "win") {
    gameState.playerScore++;
    gameState.totalWins++;
    gameState.currentStreak++;

    if (gameState.currentStreak > gameState.bestStreak) {
      gameState.bestStreak = gameState.currentStreak;
    }
  } else if (result === "lose") {
    gameState.cpuScore++;
    gameState.totalLoses++;
    gameState.currentStreak = 0;
  } else {
    gameState.totalDraws++;
  }
}

// ==========================================
// MOSTRAR RESULTADO
// ==========================================

function displayResult(result, playerChoice, cpuChoice) {
  // Limpiar clases anteriores
  elements.playerChoiceEl.classList.remove("win", "lose");
  elements.cpuChoiceEl.classList.remove("win", "lose");
  elements.resultMessageEl.classList.remove("win", "lose", "draw");

  let message = "";

  if (result === "win") {
    elements.playerChoiceEl.classList.add("win");
    elements.cpuChoiceEl.classList.add("lose");
    elements.resultMessageEl.classList.add("win");

    message = getWinMessage(playerChoice, cpuChoice);
    playSound("win");
    createConfetti();
  } else if (result === "lose") {
    elements.playerChoiceEl.classList.add("lose");
    elements.cpuChoiceEl.classList.add("win");
    elements.resultMessageEl.classList.add("lose");

    message = getLoseMessage(playerChoice, cpuChoice);
    playSound("lose");
  } else {
    elements.resultMessageEl.classList.add("draw");
    message = "🤝 ¡EMPATE! 🤝";
    playSound("draw");
  }

  elements.resultMessageEl.textContent = message;
}

// ==========================================
// MENSAJES DE VICTORIA
// ==========================================

function getWinMessage(playerChoice, cpuChoice) {
  const messages = {
    "rock-scissors": "🗿 ¡La piedra aplasta la tijera! 🎉",
    "paper-rock": "📄 ¡El papel envuelve la piedra! 🎉",
    "scissors-paper": "✂️ ¡La tijera corta el papel! 🎉",
  };

  const key = `${playerChoice}-${cpuChoice}`;
  return messages[key] || "🎉 ¡VICTORIA! 🎉";
}

// ==========================================
// MENSAJES DE DERROTA
// ==========================================

function getLoseMessage(playerChoice, cpuChoice) {
  const messages = {
    "scissors-rock": "💀 ¡La piedra aplasta tu tijera! 💀",
    "rock-paper": "💀 ¡El papel envuelve tu piedra! 💀",
    "paper-scissors": "💀 ¡La tijera corta tu papel! 💀",
  };

  const key = `${playerChoice}-${cpuChoice}`;
  return messages[key] || "💀 DERROTA 💀";
}

// ==========================================
// ACTUALIZAR TODAS LAS VISUALIZACIONES
// ==========================================

function updateAllDisplays() {
  updateScoreboard();
  updateStats();
  updateRoundCounter();
}

// ==========================================
// ACTUALIZAR MARCADOR
// ==========================================

function updateScoreboard() {
  elements.playerScoreEl.textContent = gameState.playerScore;
  elements.cpuScoreEl.textContent = gameState.cpuScore;

  // Calcular porcentajes
  const total = gameState.playerScore + gameState.cpuScore;
  if (total > 0) {
    const playerPercentage = Math.round((gameState.playerScore / total) * 100);
    const cpuPercentage = Math.round((gameState.cpuScore / total) * 100);

    elements.playerPercentageEl.textContent = `${playerPercentage}%`;
    elements.cpuPercentageEl.textContent = `${cpuPercentage}%`;
  } else {
    elements.playerPercentageEl.textContent = "0%";
    elements.cpuPercentageEl.textContent = "0%";
  }

  // Añadir animación de actualización
  elements.playerScoreEl.classList.add("updated");
  elements.cpuScoreEl.classList.add("updated");

  setTimeout(() => {
    elements.playerScoreEl.classList.remove("updated");
    elements.cpuScoreEl.classList.remove("updated");
  }, 300);
}

// ==========================================
// ACTUALIZAR ESTADÍSTICAS
// ==========================================

function updateStats() {
  elements.totalGamesEl.textContent = gameState.totalGames;
  elements.streakEl.textContent = gameState.currentStreak;
  elements.bestStreakEl.textContent = gameState.bestStreak;
  elements.totalWinsEl.textContent = gameState.totalWins;
  elements.totalLosesEl.textContent = gameState.totalLoses;
  elements.totalDrawsEl.textContent = gameState.totalDraws;
}

// ==========================================
// ACTUALIZAR CONTADOR DE RONDAS
// ==========================================

function updateRoundCounter() {
  if (gameState.gameMode === "infinite") {
    elements.roundCounterEl.textContent = `Ronda ${gameState.currentRound}`;
  } else {
    elements.roundCounterEl.textContent = `Ronda ${gameState.currentRound}`;
  }
}

// ==========================================
// AGREGAR AL HISTORIAL
// ==========================================

function addToHistory(playerChoice, cpuChoice, result) {
  const historyItem = {
    round: gameState.currentRound - 1,
    playerChoice,
    cpuChoice,
    result,
    timestamp: new Date().toLocaleTimeString(),
  };

  gameState.history.unshift(historyItem);

  // Limitar el historial a 50 items
  if (gameState.history.length > 50) {
    gameState.history.pop();
  }

  renderHistory();
}

// ==========================================
// RENDERIZAR HISTORIAL
// ==========================================

function renderHistory() {
  if (gameState.history.length === 0) {
    elements.historyList.innerHTML =
      '<div class="empty-history">No hay batallas todavía...</div>';
    return;
  }

  elements.historyList.innerHTML = gameState.history
    .map((item) => {
      const resultClass = `${item.result}-item`;
      const resultText =
        item.result === "win"
          ? "✅ VICTORIA"
          : item.result === "lose"
          ? "❌ DERROTA"
          : "🤝 EMPATE";

      return `
            <div class="history-item ${resultClass} new">
                <span>Ronda ${item.round}</span>
                <div class="history-choices">
                    <span class="history-emoji">${
                      CHOICES[item.playerChoice].emoji
                    }</span>
                    <span>vs</span>
                    <span class="history-emoji">${
                      CHOICES[item.cpuChoice].emoji
                    }</span>
                </div>
                <span class="history-result">${resultText}</span>
                <span style="opacity: 0.6; font-size: 0.8em;">${
                  item.timestamp
                }</span>
            </div>
        `;
    })
    .join("");

  // Remover clase 'new' después de la animación
  setTimeout(() => {
    document.querySelectorAll(".history-item.new").forEach((item) => {
      item.classList.remove("new");
    });
  }, 300);
}

// ==========================================
// LIMPIAR HISTORIAL
// ==========================================

function clearHistory() {
  if (confirm("¿Estás seguro de que quieres borrar todo el historial?")) {
    gameState.history = [];
    renderHistory();
    saveGameState();
    playSound("select");
  }
}

// ==========================================
// CAMBIAR MODO DE JUEGO
// ==========================================

function changeGameMode(btn) {
  // Remover clase activa de todos los botones
  elements.modeBtns.forEach((b) => b.classList.remove("active"));

  // Agregar clase activa al botón seleccionado
  btn.classList.add("active");

  // Actualizar modo de juego
  const mode = btn.dataset.mode;
  gameState.gameMode = mode;

  // Establecer rondas necesarias para ganar
  switch (mode) {
    case "best3":
      gameState.roundsToWin = 2;
      break;
    case "best5":
      gameState.roundsToWin = 3;
      break;
    case "best10":
      gameState.roundsToWin = 6;
      break;
    default:
      gameState.roundsToWin = 0;
  }

  // Reiniciar juego con nuevo modo
  resetGame();
  playSound("select");
}

// ==========================================
// VERIFICAR FIN DE JUEGO
// ==========================================

function checkGameOver() {
  if (gameState.roundsToWin === 0) return; // Modo infinito

  let gameOver = false;
  let winner = "";

  if (gameState.playerScore >= gameState.roundsToWin) {
    gameOver = true;
    winner = "player";
  } else if (gameState.cpuScore >= gameState.roundsToWin) {
    gameOver = true;
    winner = "cpu";
  }

  if (gameOver) {
    gameState.isPlaying = false;
    setTimeout(() => {
      showGameOverModal(winner);
    }, 1000);
  }
}

// ==========================================
// MOSTRAR MODAL DE FIN DE JUEGO
// ==========================================

function showGameOverModal(winner) {
  if (winner === "player") {
    elements.gameOverTitle.textContent = "🏆 ¡VICTORIA ÉPICA! 🏆";
    elements.gameOverMessage.innerHTML = `
            <p style="color: var(--success-color); font-size: 1.5em; margin-bottom: 20px;">
                ¡Has derrotado a la CPU!
            </p>
            <p style="margin-bottom: 10px;">Puntuación final: ${gameState.playerScore} - ${gameState.cpuScore}</p>
            <p style="margin-bottom: 10px;">Total de partidas: ${gameState.totalGames}</p>
            <p style="margin-bottom: 10px;">Racha máxima: ${gameState.bestStreak} 🔥</p>
        `;
    playSound("victory");
    createMassiveConfetti();
  } else {
    elements.gameOverTitle.textContent = "💀 DERROTA 💀";
    elements.gameOverMessage.innerHTML = `
            <p style="color: var(--danger-color); font-size: 1.5em; margin-bottom: 20px;">
                La CPU te ha vencido...
            </p>
            <p style="margin-bottom: 10px;">Puntuación final: ${gameState.playerScore} - ${gameState.cpuScore}</p>
            <p style="margin-bottom: 10px;">Total de partidas: ${gameState.totalGames}</p>
            <p style="margin-bottom: 10px;">Sigue intentándolo! 💪</p>
        `;
    playSound("gameOver");
  }

  showModal(elements.gameOverModal);
}

// ==========================================
// MOSTRAR MODAL DE ESTADÍSTICAS
// ==========================================

function showStatsModal() {
  const winRate =
    gameState.totalGames > 0
      ? Math.round((gameState.totalWins / gameState.totalGames) * 100)
      : 0;

  const favoriteChoice = getFavoriteChoice();

  elements.modalStats.innerHTML = `
        <p>🎯 <strong>Total de partidas:</strong> ${gameState.totalGames}</p>
        <p>🏆 <strong>Victorias:</strong> ${
          gameState.totalWins
        } (${winRate}%)</p>
        <p>💀 <strong>Derrotas:</strong> ${gameState.totalLoses}</p>
        <p>🤝 <strong>Empates:</strong> ${gameState.totalDraws}</p>
        <p>🔥 <strong>Racha actual:</strong> ${gameState.currentStreak}</p>
        <p>⭐ <strong>Mejor racha:</strong> ${gameState.bestStreak}</p>
        <p>❤️ <strong>Elección favorita:</strong> ${favoriteChoice}</p>
        <p>📊 <strong>Modo de juego:</strong> ${getGameModeName()}</p>
    `;

  showModal(elements.statsModal);
  playSound("select");
}

// ==========================================
// OBTENER ELECCIÓN FAVORITA
// ==========================================

function getFavoriteChoice() {
  const choices = { rock: 0, paper: 0, scissors: 0 };

  gameState.history.forEach((item) => {
    if (choices.hasOwnProperty(item.playerChoice)) {
      choices[item.playerChoice]++;
    }
  });

  let favorite = "Ninguna";
  let maxCount = 0;

  for (let choice in choices) {
    if (choices[choice] > maxCount) {
      maxCount = choices[choice];
      favorite = CHOICES[choice].name + " " + CHOICES[choice].emoji;
    }
  }

  return favorite;
}

// ==========================================
// OBTENER NOMBRE DEL MODO DE JUEGO
// ==========================================

function getGameModeName() {
  const modes = {
    infinite: "♾️ Infinito",
    best3: "Mejor de 3",
    best5: "Mejor de 5",
    best10: "Mejor de 10",
  };

  return modes[gameState.gameMode] || "Desconocido";
}

// ==========================================
// REINICIAR JUEGO
// ==========================================

function resetGame() {
  gameState.playerScore = 0;
  gameState.cpuScore = 0;
  gameState.currentRound = 1;
  gameState.isPlaying = true;

  // Resetear visualización
  elements.playerChoiceEl.textContent = "❓";
  elements.cpuChoiceEl.textContent = "❓";
  elements.resultMessageEl.textContent = "¡Elige tu arma para comenzar!";
  elements.resultMessageEl.className = "result-message";

  // Limpiar clases
  elements.playerChoiceEl.classList.remove("win", "lose");
  elements.cpuChoiceEl.classList.remove("win", "lose");

  updateAllDisplays();
  saveGameState();
  playSound("select");
}

// ==========================================
// TOGGLE SONIDO
// ==========================================

function toggleSound() {
  gameState.soundEnabled = !gameState.soundEnabled;
  elements.soundBtn.textContent = gameState.soundEnabled
    ? "🔊 SONIDO: ON"
    : "🔇 SONIDO: OFF";
  saveGameState();
  playSound("select");
}

// ==========================================
// DESHABILITAR/HABILITAR BOTONES
// ==========================================

function disableChoiceButtons(disable) {
  elements.choiceBtns.forEach((btn) => {
    btn.disabled = disable;
  });
}

// ==========================================
// INICIAR JUEGO CUANDO CARGA LA PÁGINA
// ==========================================

document.addEventListener("DOMContentLoaded", initGame);
