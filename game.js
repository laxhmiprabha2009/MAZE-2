// 2D Geography Maze Game — Single-Screen Responsive Canvas Controller

const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const startScreen = document.getElementById("start-screen");
const instructionsModal = document.getElementById("instructions-modal");
const hud = document.getElementById("hud");

const startBtn = document.getElementById("start-btn");
const instructionsBtn = document.getElementById("instructions-btn");
const hudInstructionsBtn = document.getElementById("hud-instructions-btn");
const closeInstructionsBtn = document.getElementById("close-instructions-btn");
const menuBtn = document.getElementById("menu-btn");

const scoreDisplay = document.getElementById("score-display");
const regionDisplay = document.getElementById("region-display");
const difficultyDisplay = document.getElementById("difficulty-display");
const levelCards = document.querySelectorAll(".level-card");

// Fixed logical canvas dimensions (all game math uses this coordinate space)
const LOGICAL_WIDTH = 800;
const LOGICAL_HEIGHT = 560;

// Game state
const state = {
  screen: "menu", // "menu" | "playing"
  score: 0,
  region: "Europe",
  difficulty: "Easy",
};

// Resize canvas backing buffer to match its displayed CSS size and DPR for crisp rendering
function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);

  // Scale drawing context so all coordinates stay in LOGICAL_WIDTH x LOGICAL_HEIGHT
  const scaleX = canvas.width / LOGICAL_WIDTH;
  const scaleY = canvas.height / LOGICAL_HEIGHT;
  ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);

  render();
}

// Draw subtle parchment map grid on the canvas
function drawMapBackground() {
  ctx.fillStyle = "#ebe1c8";
  ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  ctx.strokeStyle = "rgba(139, 119, 82, 0.18)";
  ctx.lineWidth = 1;

  const gridSize = 40;
  for (let x = 0; x <= LOGICAL_WIDTH; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, LOGICAL_HEIGHT);
    ctx.stroke();
  }
  for (let y = 0; y <= LOGICAL_HEIGHT; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(LOGICAL_WIDTH, y);
    ctx.stroke();
  }
}

// Render canvas contents
function render() {
  drawMapBackground();

  if (state.screen === "playing") {
    ctx.fillStyle = "#1b2a34";
    ctx.font = "bold 26px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      `${state.region} Maze (${state.difficulty})`,
      LOGICAL_WIDTH / 2,
      LOGICAL_HEIGHT / 2 - 14
    );

    ctx.fillStyle = "#52626e";
    ctx.font = "16px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText(
      "Maze layout and player movement will be loaded here!",
      LOGICAL_WIDTH / 2,
      LOGICAL_HEIGHT / 2 + 20
    );
  }
}

function updateHUD() {
  scoreDisplay.textContent = state.score;
  regionDisplay.textContent = state.region;
  difficultyDisplay.textContent = state.difficulty;
}

function selectLevel(card) {
  levelCards.forEach((c) => {
    c.classList.remove("active");
    c.setAttribute("aria-pressed", "false");
  });
  card.classList.add("active");
  card.setAttribute("aria-pressed", "true");

  state.region = card.dataset.region;
  state.difficulty = card.dataset.difficulty;
  updateHUD();
}

function startGame() {
  state.screen = "playing";
  state.score = 0;
  startScreen.classList.add("hidden");
  instructionsModal.classList.add("hidden");
  hud.classList.remove("hidden");
  updateHUD();
  resizeCanvas();
}

function showMenu() {
  state.screen = "menu";
  startScreen.classList.remove("hidden");
  instructionsModal.classList.add("hidden");
  hud.classList.add("hidden");
  resizeCanvas();
}

function openInstructions() {
  instructionsModal.classList.remove("hidden");
}

function closeInstructions() {
  instructionsModal.classList.add("hidden");
}

// Event listeners
levelCards.forEach((card) => {
  card.addEventListener("click", () => selectLevel(card));
});

startBtn.addEventListener("click", startGame);
menuBtn.addEventListener("click", showMenu);
instructionsBtn.addEventListener("click", openInstructions);
hudInstructionsBtn.addEventListener("click", openInstructions);
closeInstructionsBtn.addEventListener("click", closeInstructions);

// Close instructions modal when clicking outside the card
instructionsModal.addEventListener("click", (event) => {
  if (event.target === instructionsModal) {
    closeInstructions();
  }
});

// Close instructions modal with Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !instructionsModal.classList.contains("hidden")) {
    closeInstructions();
  }
});

// Keep canvas sharp and properly sized on window resize
window.addEventListener("resize", resizeCanvas);

// Initial setup
updateHUD();
resizeCanvas();
