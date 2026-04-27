let state = {
  mode: "stopwatch", // stopwatch | countdown
  isRunning: false,
  time: 0,
  intervalId: null
};

// Tiempo inicial para countdown (8 minutos como en tu imagen)
const DEFAULT_COUNTDOWN = 8 * 60 * 1000;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const clearBtn = document.getElementById("clearBtn");
const modeBtn = document.getElementById("modeBtn");

// ---------- Helpers ----------

function formatTime(ms) {
  let totalSeconds = Math.floor(ms / 1000);
  let hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  let minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  let seconds = String(totalSeconds % 60).padStart(2, "0");

  return `${hours}:${minutes}:${seconds}`;
}

function updateDisplay() {
  display.textContent = formatTime(state.time);
}

// ---------- Core ----------

function start() {
  if (state.isRunning) return;

  state.isRunning = true;

  state.intervalId = setInterval(() => {
    if (state.mode === "stopwatch") {
      state.time += 1000;
    } else {
      state.time -= 1000;

      if (state.time <= 0) {
        state.time = 0;
        stop();
        alert("⏰ Tiempo terminado!");
      }
    }

    updateDisplay();
  }, 1000);
}

function stop() {
  clearInterval(state.intervalId);
  state.intervalId = null;
  state.isRunning = false;
}

function reset() {
  stop();

  if (state.mode === "stopwatch") {
    state.time = 0;
  } else {
    state.time = DEFAULT_COUNTDOWN;
  }

  updateDisplay();
}

function switchMode() {
  reset();

  state.mode = state.mode === "stopwatch" ? "countdown" : "stopwatch";

  modeBtn.textContent =
    state.mode === "stopwatch"
      ? "Modo: Cronómetro"
      : "Modo: Cuenta atrás";

  reset();
}

// ---------- Events ----------

startBtn.addEventListener("click", start);
clearBtn.addEventListener("click", reset);
modeBtn.addEventListener("click", switchMode);

// ---------- Init ----------

reset();