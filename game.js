// Basic structure for the 2D Geography Maze Game

const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const startScreen = document.getElementById("start-screen");
const hud = document.getElementById("hud");
const startBtn = document.getElementById("start-btn");
const menuBtn = document.getElementById("menu-btn");
const scoreDisplay = document.getElementById("score-display");
const regionDisplay = document.getElementById("region-display");

// Game state
const state = {
  screen: "menu", // "menu" | "playing"
  score: 0,
  region: "World Map",
};

// Simple background grid to give a subtle map aesthetic
function drawMapBackground() {
  ctx.fillStyle = "#e9e0c9";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "rgba(139, 119, 82, 0.18)";
  ctx.lineWidth = 1;

  const gridSize = 40;
  for (let x = 0; x <= canvas.width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y <= canvas.height; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }
}

// Render placeholder for the playing state
function render() {
  drawMapBackground();

  if (state.screen === "playing") {
    ctx.fillStyle = "#1f2933";
    ctx.font = "bold 24px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Maze Ready — Let's Build It!", canvas.width / 2, canvas.height / 2 - 10);

    ctx.fillStyle = "#52606d";
    ctx.font = "16px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText(
      "Use Arrow Keys or WASD once player movement is added.",
      canvas.width / 2,
      canvas.height / 2 + 24
    );
  }
}

function updateHUD() {
  scoreDisplay.textContent = state.score;
  regionDisplay.textContent = state.region;
}

function startGame() {
  state.screen = "playing";
  state.score = 0;
  startScreen.classList.add("hidden");
  hud.classList.remove("hidden");
  updateHUD();
  render();
}

function showMenu() {
  state.screen = "menu";
  startScreen.classList.remove("hidden");
  hud.classList.add("hidden");
  render();
}

// Event listeners
startBtn.addEventListener("click", startGame);
menuBtn.addEventListener("click", showMenu);

// Initial render
render();
