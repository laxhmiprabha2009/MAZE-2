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
const TILE_SIZE = 40; // 20 x 14 grid

// Starting point (grid cell coordinates)
const START_CELL = { col: 1, row: 1 };

// Player character state
const player = {
  col: START_CELL.col,
  row: START_CELL.row,
  x: START_CELL.col * TILE_SIZE + TILE_SIZE / 2,
  y: START_CELL.row * TILE_SIZE + TILE_SIZE / 2,
  size: 28,
  speed: 220, // pixels per second
  facing: "right", // "up" | "down" | "left" | "right"
};

// Active keyboard input state
const keysPressed = new Set();
let animationFrameId = null;
let lastTimestamp = 0;

function resetPlayerToStart() {
  player.col = START_CELL.col;
  player.row = START_CELL.row;
  player.x = START_CELL.col * TILE_SIZE + TILE_SIZE / 2;
  player.y = START_CELL.row * TILE_SIZE + TILE_SIZE / 2;
  player.facing = "right";
}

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

// Draw a visible marker at the maze starting point
function drawStartMarker() {
  const sx = START_CELL.col * TILE_SIZE;
  const sy = START_CELL.row * TILE_SIZE;

  ctx.fillStyle = "rgba(34, 122, 91, 0.18)";
  ctx.fillRect(sx + 2, sy + 2, TILE_SIZE - 4, TILE_SIZE - 4);

  ctx.strokeStyle = "rgba(34, 122, 91, 0.6)";
  ctx.lineWidth = 2;
  ctx.strokeRect(sx + 3, sy + 3, TILE_SIZE - 6, TILE_SIZE - 6);
}

// Draw the 2D explorer player sprite (centered at player.x, player.y)
function drawPlayer() {
  const { x, y, size } = player;
  const r = size / 2;

  ctx.save();
  ctx.translate(x, y);

  // Subtle ground shadow for visibility
  ctx.fillStyle = "rgba(11, 34, 48, 0.25)";
  ctx.beginPath();
  ctx.ellipse(0, r - 2, r * 0.78, r * 0.34, 0, 0, Math.PI * 2);
  ctx.fill();

  // Outer visibility ring
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, -1, r - 2, 0, Math.PI * 2);
  ctx.stroke();

  // Explorer jacket/body (teal)
  ctx.fillStyle = "#227a5b";
  ctx.beginPath();
  ctx.arc(0, -1, r - 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Head (warm skin tone)
  ctx.fillStyle = "#f4cfa0";
  ctx.beginPath();
  ctx.arc(0, -4, r * 0.48, 0, Math.PI * 2);
  ctx.fill();

  // Explorer hat brim & crown
  ctx.fillStyle = "#6b4226";
  ctx.beginPath();
  ctx.ellipse(0, -8.5, r * 0.66, r * 0.22, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#8c5832";
  ctx.beginPath();
  ctx.arc(0, -9, r * 0.38, Math.PI, 0, false);
  ctx.fill();

  // Simple eyes for clear front-facing readability
  ctx.fillStyle = "#1b2a34";
  ctx.beginPath();
  ctx.arc(-2.5, -3.5, 1.4, 0, Math.PI * 2);
  ctx.arc(2.5, -3.5, 1.4, 0, Math.PI * 2);
  ctx.fill();

  // Tiny gold compass badge on chest
  ctx.fillStyle = "#f4c430";
  ctx.beginPath();
  ctx.arc(0, 5.5, 2.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// Render canvas contents
function render() {
  drawMapBackground();

  if (state.screen === "playing") {
    drawStartMarker();
    drawPlayer();

    ctx.fillStyle = "#1b2a34";
    ctx.font = "bold 20px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      `${state.region} Maze (${state.difficulty})`,
      LOGICAL_WIDTH / 2,
      LOGICAL_HEIGHT - 28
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

// Update player position based on held movement keys
function updatePlayer(dt) {
  let dx = 0;
  let dy = 0;

  if (keysPressed.has("ArrowUp") || keysPressed.has("KeyW")) dy -= 1;
  if (keysPressed.has("ArrowDown") || keysPressed.has("KeyS")) dy += 1;
  if (keysPressed.has("ArrowLeft") || keysPressed.has("KeyA")) dx -= 1;
  if (keysPressed.has("ArrowRight") || keysPressed.has("KeyD")) dx += 1;

  if (dx === 0 && dy === 0) return;

  // Normalize diagonal movement so speed stays consistent
  const length = Math.hypot(dx, dy);
  dx /= length;
  dy /= length;

  // Update facing direction
  if (Math.abs(dx) >= Math.abs(dy)) {
    player.facing = dx > 0 ? "right" : "left";
  } else {
    player.facing = dy > 0 ? "down" : "up";
  }

  // Move and clamp within game boundaries
  const radius = player.size / 2;
  player.x = Math.max(radius, Math.min(LOGICAL_WIDTH - radius, player.x + dx * player.speed * dt));
  player.y = Math.max(radius, Math.min(LOGICAL_HEIGHT - radius, player.y + dy * player.speed * dt));

  // Keep grid coordinates in sync
  player.col = Math.floor(player.x / TILE_SIZE);
  player.row = Math.floor(player.y / TILE_SIZE);
}

// Smooth game loop using requestAnimationFrame and delta time
function gameLoop(timestamp) {
  if (state.screen !== "playing") {
    animationFrameId = null;
    return;
  }

  if (!lastTimestamp) lastTimestamp = timestamp;
  const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
  lastTimestamp = timestamp;

  // Pause movement while instructions modal is open
  if (instructionsModal.classList.contains("hidden")) {
    updatePlayer(dt);
  }

  render();
  animationFrameId = requestAnimationFrame(gameLoop);
}

function startLoop() {
  if (animationFrameId !== null) return;
  lastTimestamp = 0;
  animationFrameId = requestAnimationFrame(gameLoop);
}

function stopLoop() {
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }
  keysPressed.clear();
}

function startGame() {
  state.screen = "playing";
  state.score = 0;
  resetPlayerToStart();
  startScreen.classList.add("hidden");
  instructionsModal.classList.add("hidden");
  hud.classList.remove("hidden");
  updateHUD();
  resizeCanvas();
  startLoop();
}

function showMenu() {
  state.screen = "menu";
  stopLoop();
  startScreen.classList.remove("hidden");
  instructionsModal.classList.add("hidden");
  hud.classList.add("hidden");
  resizeCanvas();
}

function openInstructions() {
  keysPressed.clear();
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

// Keyboard movement & modal controls
const MOVEMENT_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "KeyW",
  "KeyA",
  "KeyS",
  "KeyD",
]);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !instructionsModal.classList.contains("hidden")) {
    closeInstructions();
    return;
  }

  if (MOVEMENT_KEYS.has(event.code)) {
    if (state.screen === "playing" && instructionsModal.classList.contains("hidden")) {
      event.preventDefault();
      keysPressed.add(event.code);
    }
  }
});

document.addEventListener("keyup", (event) => {
  keysPressed.delete(event.code);
});

// Clear held keys if window loses focus so movement never gets stuck
window.addEventListener("blur", () => {
  keysPressed.clear();
});

// Keep canvas sharp and properly sized on window resize
window.addEventListener("resize", resizeCanvas);

// Initial setup
updateHUD();
resizeCanvas();
