/* ==========================================
   SISTEMA DE SONIDO - BATTLE PPT
   ========================================== */

// ==========================================
// SONIDOS DEL JUEGO (WEB AUDIO API)
// ==========================================

const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioContext;

// Inicializar contexto de audio
function initAudio() {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
}

// ==========================================
// REPRODUCIR SONIDO
// ==========================================

function playSound(type) {
  if (!gameState.soundEnabled) return;

  initAudio();

  switch (type) {
    case "select":
      playTone(400, 0.1, "sine");
      break;
    case "win":
      playVictorySound();
      break;
    case "lose":
      playDefeatSound();
      break;
    case "draw":
      playTone(300, 0.15, "triangle");
      break;
    case "victory":
      playVictoryFanfare();
      break;
    case "gameOver":
      playGameOverSound();
      break;
  }
}

// ==========================================
// REPRODUCIR TONO BÁSICO
// ==========================================

function playTone(frequency, duration, type = "sine") {
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.frequency.value = frequency;
  oscillator.type = type;

  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(
    0.01,
    audioContext.currentTime + duration
  );

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + duration);
}

// ==========================================
// SONIDO DE VICTORIA
// ==========================================

function playVictorySound() {
  const notes = [
    { freq: 523.25, time: 0 }, // C5
    { freq: 659.25, time: 0.1 }, // E5
    { freq: 783.99, time: 0.2 }, // G5
  ];

  notes.forEach((note) => {
    setTimeout(() => {
      playTone(note.freq, 0.2, "square");
    }, note.time * 1000);
  });
}

// ==========================================
// SONIDO DE DERROTA
// ==========================================

function playDefeatSound() {
  const notes = [
    { freq: 392, time: 0 }, // G4
    { freq: 349.23, time: 0.1 }, // F4
    { freq: 293.66, time: 0.2 }, // D4
  ];

  notes.forEach((note) => {
    setTimeout(() => {
      playTone(note.freq, 0.2, "sawtooth");
    }, note.time * 1000);
  });
}

// ==========================================
// FANFARRIA DE VICTORIA ÉPICA
// ==========================================

function playVictoryFanfare() {
  const melody = [
    { freq: 523.25, time: 0, duration: 0.15 }, // C5
    { freq: 659.25, time: 0.15, duration: 0.15 }, // E5
    { freq: 783.99, time: 0.3, duration: 0.15 }, // G5
    { freq: 1046.5, time: 0.45, duration: 0.3 }, // C6
  ];

  melody.forEach((note) => {
    setTimeout(() => {
      playTone(note.freq, note.duration, "sine");
    }, note.time * 1000);
  });
}

// ==========================================
// SONIDO DE GAME OVER
// ==========================================

function playGameOverSound() {
  const melody = [
    { freq: 392, time: 0, duration: 0.2 },
    { freq: 369.99, time: 0.2, duration: 0.2 },
    { freq: 349.23, time: 0.4, duration: 0.2 },
    { freq: 329.63, time: 0.6, duration: 0.4 },
  ];

  melody.forEach((note) => {
    setTimeout(() => {
      playTone(note.freq, note.duration, "triangle");
    }, note.time * 1000);
  });
}

// ==========================================
// HABILITAR AUDIO (necesario para algunos navegadores)
// ==========================================

document.addEventListener(
  "click",
  () => {
    if (audioContext && audioContext.state === "suspended") {
      audioContext.resume();
    }
  },
  { once: true }
);
