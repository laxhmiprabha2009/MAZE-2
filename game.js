// 2D Geography Maze Game — Single-Screen Responsive Canvas & Maze Engine

const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const startScreen = document.getElementById("start-screen");
const instructionsModal = document.getElementById("instructions-modal");
const questionModal = document.getElementById("question-modal");
const questionBadge = document.getElementById("question-badge");
const questionTitle = document.getElementById("question-title");
const questionClue = document.getElementById("question-clue");
const questionPrompt = document.getElementById("question-prompt");
const optionsGrid = document.getElementById("options-grid");
const questionFeedback = document.getElementById("question-feedback");
const continueBtn = document.getElementById("continue-btn");
const hud = document.getElementById("hud");
const clueBar = document.getElementById("clue-bar");
const clueText = document.getElementById("clue-text");

const startBtn = document.getElementById("start-btn");
const instructionsBtn = document.getElementById("instructions-btn");
const hudInstructionsBtn = document.getElementById("hud-instructions-btn");
const closeInstructionsBtn = document.getElementById("close-instructions-btn");
const pauseBtn = document.getElementById("pause-btn");
const restartBtn = document.getElementById("restart-btn");
const pauseModal = document.getElementById("pause-modal");
const resumeBtn = document.getElementById("resume-btn");
const pauseRestartBtn = document.getElementById("pause-restart-btn");
const menuBtn = document.getElementById("menu-btn");

const scoreDisplay = document.getElementById("score-display");
const timerDisplay = document.getElementById("timer-display");
const targetsDisplay = document.getElementById("targets-display");
const regionDisplay = document.getElementById("region-display");
const difficultyDisplay = document.getElementById("difficulty-display");
const levelCards = document.querySelectorAll(".level-card");

const resultModal = document.getElementById("result-modal");
const resultBadge = document.getElementById("result-badge");
const resultTitle = document.getElementById("result-title");
const resultSummary = document.getElementById("result-summary");
const retryBtn = document.getElementById("retry-btn");
const resultMenuBtn = document.getElementById("result-menu-btn");

// Fixed logical canvas dimensions (20 x 14 grid)
const LOGICAL_WIDTH = 800;
const LOGICAL_HEIGHT = 560;
const TILE_SIZE = 40;
const COLS = LOGICAL_WIDTH / TILE_SIZE; // 20
const ROWS = LOGICAL_HEIGHT / TILE_SIZE; // 14

// Tile Legend:
// 0 = Open parchment path
// 1 = Mountain / border wall
// 2 = Water / ocean barrier
const MAZE_DATA = {
  Europe: {
    // Level 1: Clear objective, 3 map clues, extra static obstacles & engaging paths
    objective: "Solve all 3 map clues (Paris, Berlin, Venice) and navigate around obstacles to reach Rome!",
    start: { col: 1, row: 2, label: "London" },
    destination: { col: 18, row: 11, label: "Rome" },
    grid: [
      [2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
      [2,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,2],
      [2,0,0,1,1,0,1,0,1,1,1,1,0,1,0,1,1,1,0,2],
      [2,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,2],
      [2,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,0,1,0,2],
      [2,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,2],
      [2,0,1,1,1,1,1,1,0,1,1,1,1,1,0,1,1,1,0,2],
      [2,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,2],
      [2,1,1,1,1,1,0,1,1,1,1,1,0,1,1,1,1,1,0,2],
      [2,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,2],
      [2,0,1,1,1,1,1,1,1,1,0,1,1,1,1,1,0,1,0,2],
      [2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,2],
      [2,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,0,2],
      [2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
    ],
    clues: [
      {
        col: 4,
        row: 1,
        label: "Paris",
        clue: "Clue 1/3 · Western Europe · Along the Seine River · Home of the Eiffel Tower & the Louvre.",
        question: "Which country is Paris the capital of?",
        options: ["France", "Spain", "Belgium", "Italy"],
        answer: "France",
      },
      {
        col: 10,
        row: 5,
        label: "Berlin",
        clue: "Clue 2/3 · Central Europe · East of France · Famous for the Brandenburg Gate.",
        question: "Which country is Berlin the capital of?",
        options: ["Austria", "Poland", "Germany", "Netherlands"],
        answer: "Germany",
      },
      {
        col: 14,
        row: 9,
        label: "Venice",
        clue: "Clue 3/3 · Southern Europe · Built on canals with gondolas — head south-east to Rome!",
        question: "Which country is Venice located in?",
        options: ["Greece", "Portugal", "Croatia", "Italy"],
        answer: "Italy",
      },
    ],
    obstacles: [
      { col: 2, row: 3, type: "tree" },
      { col: 8, row: 1, type: "rock" },
      { col: 5, row: 5, type: "tree" },
      { col: 12, row: 7, type: "rock" },
      { col: 7, row: 11, type: "tree" },
      { col: 16, row: 11, type: "rock" },
    ],
  },
  Asia: {
    // Level 2: Two simultaneous targets — reach both Beijing & Tokyo
    objective: "Reach BOTH targets: Beijing (China) AND Tokyo (Japan)!",
    start: { col: 1, row: 1, label: "Delhi" },
    destination: { col: 18, row: 12, label: "Tokyo" },
    targets: [
      { id: "beijing", col: 13, row: 3, label: "Beijing", hint: "Target 1: China (Great Wall)" },
      { id: "tokyo", col: 18, row: 12, label: "Tokyo", hint: "Target 2: Japan (Mount Fuji)" },
    ],
    grid: [
      [2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
      [2,0,0,1,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,2],
      [2,1,0,1,0,1,1,0,1,0,1,1,1,0,1,0,1,1,0,2],
      [2,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,1,0,0,2],
      [2,0,1,1,1,1,0,1,1,1,1,0,1,1,1,1,1,0,1,2],
      [2,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,2],
      [2,1,1,1,0,1,1,1,0,1,1,0,1,0,1,1,1,1,0,2],
      [2,0,0,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,2],
      [2,0,1,1,1,1,1,1,0,1,0,1,1,1,1,0,1,1,1,2],
      [2,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,2],
      [2,1,1,0,1,0,1,1,1,1,1,1,0,1,1,1,1,1,0,2],
      [2,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,2],
      [2,0,1,1,1,0,0,0,1,1,1,1,0,0,0,1,1,1,0,2],
      [2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
    ],
    clues: [
      {
        col: 7,
        row: 1,
        label: "Kathmandu",
        clue: "Himalayan region · Gateway to Mount Everest, the world's tallest peak.",
        question: "Which country is Kathmandu the capital of?",
        options: ["Bhutan", "Nepal", "India", "Tibet"],
        answer: "Nepal",
      },
      {
        col: 13,
        row: 3,
        label: "Beijing",
        clue: "East Asia · Near the Great Wall stretching thousands of miles.",
        question: "Which country is Beijing located in?",
        options: ["Japan", "Mongolia", "China", "Vietnam"],
        answer: "China",
      },
      {
        col: 5,
        row: 7,
        label: "Bangkok",
        clue: "Southeast Asia · Known for ornate temples, floating markets, and street food.",
        question: "Which country is Bangkok the capital of?",
        options: ["Thailand", "Malaysia", "Laos", "Cambodia"],
        answer: "Thailand",
      },
      {
        col: 16,
        row: 9,
        label: "Seoul",
        clue: "Korean Peninsula · A tech hub famed for royal palaces and K-culture.",
        question: "Which country is home to Seoul?",
        options: ["Taiwan", "Philippines", "South Korea", "Indonesia"],
        answer: "South Korea",
      },
    ],
    obstacles: [
      { col: 4, row: 3, type: "tree" },
      { col: 10, row: 5, type: "rock" },
      { col: 17, row: 5, type: "tree" },
      { col: 7, row: 9, type: "rock" },
      { col: 11, row: 11, type: "tree" },
    ],
    // Moving hazards patrolling along predefined paths
    hazards: [
      {
        speed: 95,
        path: [
          { col: 4, row: 5 },
          { col: 6, row: 5 },
          { col: 4, row: 5 },
        ],
      },
      {
        speed: 110,
        path: [
          { col: 13, row: 5 },
          { col: 18, row: 5 },
          { col: 13, row: 5 },
        ],
      },
      {
        speed: 105,
        path: [
          { col: 12, row: 9 },
          { col: 18, row: 9 },
          { col: 12, row: 9 },
        ],
      },
    ],
  },
  World: {
    // Level 3: Challenging maze, precision navigation, 3 required destinations & hazards
    objective: "Precision Mode: Reach ALL 3 targets — Rio, Cairo, and Sydney!",
    start: { col: 1, row: 1, label: "New York" },
    destination: { col: 18, row: 12, label: "Sydney" },
    targets: [
      { id: "rio", col: 3, row: 3, label: "Rio", hint: "Target 1: South America (Brazil)" },
      { id: "cairo", col: 11, row: 1, label: "Cairo", hint: "Target 2: Africa (Egypt)" },
      { id: "sydney", col: 18, row: 12, label: "Sydney", hint: "Target 3: Oceania (Australia)" },
    ],
    grid: [
      [2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
      [2,0,0,0,1,0,0,0,2,0,0,0,0,1,0,0,0,0,0,2],
      [2,1,1,0,1,0,1,0,2,0,1,1,0,1,0,1,1,1,0,2],
      [2,0,0,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,2],
      [2,0,1,1,1,1,1,1,1,0,1,0,1,1,1,1,0,1,1,2],
      [2,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,2],
      [2,1,1,1,0,1,1,0,1,1,1,0,1,0,1,1,1,1,0,2],
      [2,0,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,0,0,2],
      [2,0,1,1,1,1,0,1,1,0,1,1,1,0,1,0,1,1,1,2],
      [2,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,2],
      [2,1,1,1,1,1,0,1,0,1,1,0,1,1,1,1,1,1,0,2],
      [2,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,2],
      [2,0,1,1,1,1,1,1,0,0,0,1,1,1,1,1,0,0,0,2],
      [2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
    ],
    clues: [
      {
        col: 3,
        row: 3,
        label: "Rio",
        clue: "Southern Hemisphere · Portuguese-speaking nation bordering every South American country except Chile & Ecuador.",
        question: "Which country is home to Rio de Janeiro and the Amazon Basin?",
        options: ["Argentina", "Brazil", "Colombia", "Peru"],
        answer: "Brazil",
      },
      {
        col: 11,
        row: 1,
        label: "Cairo",
        clue: "Transcontinental crossroads · Sinai Peninsula connects Africa to Asia · Controlled by the Suez Canal.",
        question: "Which strategic waterway lies in Egypt linking the Mediterranean & Red Sea?",
        options: ["Panama Canal", "Strait of Hormuz", "Suez Canal", "Bosphorus Strait"],
        answer: "Suez Canal",
      },
      {
        col: 7,
        row: 7,
        label: "Nairobi",
        clue: "East African Rift Valley · Located right near the Equator · Borders Lake Victoria.",
        question: "Which East African country has Nairobi as its capital?",
        options: ["Tanzania", "Kenya", "Ethiopia", "Uganda"],
        answer: "Kenya",
      },
      {
        col: 15,
        row: 9,
        label: "Singapore",
        clue: "Maritime choke point · Sits at the southern tip of the Malay Peninsula along the Strait of Malacca.",
        question: "Which ocean lies immediately west of the Strait of Malacca?",
        options: ["Atlantic Ocean", "Arctic Ocean", "Indian Ocean", "Southern Ocean"],
        answer: "Indian Ocean",
      },
    ],
    obstacles: [
      { col: 2, row: 1, type: "rock" },
      { col: 5, row: 5, type: "tree" },
      { col: 10, row: 3, type: "rock" },
      { col: 16, row: 5, type: "tree" },
      { col: 6, row: 11, type: "rock" },
      { col: 13, row: 9, type: "tree" },
      { col: 18, row: 7, type: "rock" },
    ],
    hazards: [
      {
        speed: 115,
        path: [
          { col: 1, row: 5 },
          { col: 7, row: 5 },
          { col: 1, row: 5 },
        ],
      },
      {
        speed: 125,
        path: [
          { col: 13, row: 5 },
          { col: 18, row: 5 },
          { col: 13, row: 5 },
        ],
      },
      {
        speed: 110,
        path: [
          { col: 6, row: 9 },
          { col: 1, row: 9 },
          { col: 6, row: 9 },
        ],
      },
      {
        speed: 130,
        path: [
          { col: 10, row: 11 },
          { col: 16, row: 11 },
          { col: 10, row: 11 },
        ],
      },
    ],
  },
};

// Player character state
const player = {
  col: 1,
  row: 1,
  x: 60,
  y: 60,
  size: 26,
  speed: 220,
  facing: "right",
};

// Unified scoring rules across all three levels
const SCORING = {
  CORRECT_CLUE: 150,
  EXPLORE_CLUE: 50,
  TARGET_REACHED: 250,
  ALL_CLUES_BONUS: 200,
  CLEAN_NAV_BONUS: 150,
  HAZARD_PENALTY: 50,
};

const LEVEL_TIME_LIMITS = {
  Europe: 90,
  Asia: 120,
  World: 150,
};

// Game state: "start" | "playing" | "paused" | "level_completed" | "win" | "lose"
const state = {
  screen: "start",
  score: 0,
  timeLeft: 90,
  region: "Europe",
  difficulty: "Easy",
  collectedClues: new Set(),
  completedTargets: new Set(),
  hazardHits: 0,
  reachedDestination: false,
  gameOver: false,
};

// Active keyboard input state
const keysPressed = new Set();
let activeHazards = [];
let hazardCooldown = 0;
let animationFrameId = null;
let lastTimestamp = 0;

function initHazards() {
  const maze = getCurrentMaze();
  hazardCooldown = 0;
  activeHazards = (maze.hazards || []).map((h) => ({
    ...h,
    segment: 0,
    x: h.path[0].col * TILE_SIZE + TILE_SIZE / 2,
    y: h.path[0].row * TILE_SIZE + TILE_SIZE / 2,
  }));
}

function updateHazards(dt) {
  if (hazardCooldown > 0) hazardCooldown = Math.max(0, hazardCooldown - dt);

  activeHazards.forEach((h) => {
    if (!h.path || h.path.length < 2) return;
    const nextIndex = (h.segment + 1) % h.path.length;
    const targetX = h.path[nextIndex].col * TILE_SIZE + TILE_SIZE / 2;
    const targetY = h.path[nextIndex].row * TILE_SIZE + TILE_SIZE / 2;
    const dx = targetX - h.x;
    const dy = targetY - h.y;
    const dist = Math.hypot(dx, dy);
    const step = h.speed * dt;

    if (dist <= step) {
      h.x = targetX;
      h.y = targetY;
      h.segment = nextIndex;
    } else {
      h.x += (dx / dist) * step;
      h.y += (dy / dist) * step;
    }
  });
}

function drawHazards() {
  activeHazards.forEach((h) => {
    // Draw faint dashed patrol path so players can anticipate movement
    if (h.path && h.path.length >= 2) {
      ctx.save();
      ctx.strokeStyle = "rgba(220, 38, 38, 0.25)";
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      h.path.forEach((pt, idx) => {
        const px = pt.col * TILE_SIZE + TILE_SIZE / 2;
        const py = pt.row * TILE_SIZE + TILE_SIZE / 2;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.restore();
    }

    // Draw moving storm/hazard sprite
    ctx.save();
    ctx.translate(h.x, h.y);

    ctx.fillStyle = "rgba(220, 38, 38, 0.22)";
    ctx.beginPath();
    ctx.arc(0, 0, 14, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#dc2626";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Inner exclamation warning mark
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 12px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("!", 0, 1);

    ctx.restore();
  });
}

function getCurrentMaze() {
  return MAZE_DATA[state.region] || MAZE_DATA.Europe;
}

function resetPlayerToStart() {
  const maze = getCurrentMaze();
  player.col = maze.start.col;
  player.row = maze.start.row;
  player.x = maze.start.col * TILE_SIZE + TILE_SIZE / 2;
  player.y = maze.start.row * TILE_SIZE + TILE_SIZE / 2;
  player.facing = "right";
}

// Resize canvas backing buffer to match its displayed CSS size and DPR
function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);

  const scaleX = canvas.width / LOGICAL_WIDTH;
  const scaleY = canvas.height / LOGICAL_HEIGHT;
  ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);

  render();
}

// Check circle-vs-AABB overlap between a sprite circle and a rectangular tile
function circleIntersectsRect(cx, cy, radius, rx, ry, rw, rh) {
  const closestX = Math.max(rx, Math.min(cx, rx + rw));
  const closestY = Math.max(ry, Math.min(cy, ry + rh));
  return Math.hypot(cx - closestX, cy - closestY) < radius;
}

// Check if the player sprite at (x, y) collides with any wall tile or static obstacle
function collidesWithWall(x, y, radius) {
  const maze = getCurrentMaze();
  const minCol = Math.floor((x - radius) / TILE_SIZE);
  const maxCol = Math.floor((x + radius) / TILE_SIZE);
  const minRow = Math.floor((y - radius) / TILE_SIZE);
  const maxRow = Math.floor((y + radius) / TILE_SIZE);

  // Wall & ocean border tile collision (circle vs AABB for smooth corner sliding)
  for (let row = minRow; row <= maxRow; row++) {
    for (let col = minCol; col <= maxCol; col++) {
      if (row < 0 || row >= ROWS || col < 0 || col >= COLS) return true;
      if (maze.grid[row][col] !== 0) {
        const tx = col * TILE_SIZE;
        const ty = row * TILE_SIZE;
        if (circleIntersectsRect(x, y, radius, tx, ty, TILE_SIZE, TILE_SIZE)) {
          return true;
        }
      }
    }
  }

  // Static obstacle sprite collision (circle vs circle)
  const obstacles = maze.obstacles || [];
  for (const obs of obstacles) {
    const ox = obs.col * TILE_SIZE + TILE_SIZE / 2;
    const oy = obs.row * TILE_SIZE + TILE_SIZE / 2;
    const obsRadius = obs.type === "rock" ? 12 : 11;
    if (Math.hypot(x - ox, y - oy) < radius + obsRadius) {
      return true;
    }
  }

  return false;
}

// Draw parchment map background with subtle grid
function drawMapBackground() {
  ctx.fillStyle = "#f2e8cf";
  ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  ctx.strokeStyle = "rgba(139, 119, 82, 0.16)";
  ctx.lineWidth = 1;

  for (let x = 0; x <= LOGICAL_WIDTH; x += TILE_SIZE) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, LOGICAL_HEIGHT);
    ctx.stroke();
  }
  for (let y = 0; y <= LOGICAL_HEIGHT; y += TILE_SIZE) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(LOGICAL_WIDTH, y);
    ctx.stroke();
  }
}

// Draw geography-based maze tiles (water borders & mountain walls)
function drawMaze() {
  const maze = getCurrentMaze();

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const tile = maze.grid[row][col];
      const x = col * TILE_SIZE;
      const y = row * TILE_SIZE;

      if (tile === 2) {
        // Ocean / water border tile
        ctx.fillStyle = "#1b4d63";
        ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);

        // Subtle wave line
        ctx.strokeStyle = "rgba(173, 216, 230, 0.25)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x + 6, y + TILE_SIZE / 2);
        ctx.quadraticCurveTo(x + 14, y + TILE_SIZE / 2 - 4, x + 22, y + TILE_SIZE / 2);
        ctx.quadraticCurveTo(x + 30, y + TILE_SIZE / 2 + 4, x + 36, y + TILE_SIZE / 2);
        ctx.stroke();
      } else if (tile === 1) {
        // Mountain / terrain barrier tile
        ctx.fillStyle = "#4f6d52";
        ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);

        // Soft border bevel for clear path separation
        ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 0.5, y + 0.5, TILE_SIZE - 1, TILE_SIZE - 1);

        // Simple mountain peak icon
        ctx.fillStyle = "#3c543e";
        ctx.beginPath();
        ctx.moveTo(x + 8, y + TILE_SIZE - 8);
        ctx.lineTo(x + TILE_SIZE / 2, y + 10);
        ctx.lineTo(x + TILE_SIZE - 8, y + TILE_SIZE - 8);
        ctx.closePath();
        ctx.fill();

        // Snow cap highlight
        ctx.fillStyle = "rgba(248, 243, 230, 0.72)";
        ctx.beginPath();
        ctx.moveTo(x + TILE_SIZE / 2, y + 10);
        ctx.lineTo(x + TILE_SIZE / 2 - 5, y + 18);
        ctx.lineTo(x + TILE_SIZE / 2 + 5, y + 18);
        ctx.closePath();
        ctx.fill();
      }
    }
  }
}

// Draw Start & Destination markers with readable labels
function drawEndpoints() {
  const maze = getCurrentMaze();

  // Start Marker
  const sx = maze.start.col * TILE_SIZE;
  const sy = maze.start.row * TILE_SIZE;
  ctx.fillStyle = "rgba(34, 122, 91, 0.22)";
  ctx.fillRect(sx + 2, sy + 2, TILE_SIZE - 4, TILE_SIZE - 4);
  ctx.strokeStyle = "#227a5b";
  ctx.lineWidth = 2;
  ctx.strokeRect(sx + 2, sy + 2, TILE_SIZE - 4, TILE_SIZE - 4);

  drawTinyLabel(maze.start.label, sx + TILE_SIZE / 2, sy - 6, "#14533c");

  // Destination Flag Marker(s) — supports single destination or simultaneous targets
  const targets = maze.targets || [{ id: "main", ...maze.destination }];
  targets.forEach((target) => {
    const done = state.completedTargets.has(target.id);
    const dx = target.col * TILE_SIZE;
    const dy = target.row * TILE_SIZE;
    const cx = dx + TILE_SIZE / 2;
    const cy = dy + TILE_SIZE / 2;

    ctx.fillStyle = done ? "rgba(34, 122, 91, 0.25)" : "rgba(217, 119, 6, 0.22)";
    ctx.fillRect(dx + 2, dy + 2, TILE_SIZE - 4, TILE_SIZE - 4);
    ctx.strokeStyle = done ? "#227a5b" : "#d97706";
    ctx.lineWidth = 2;
    ctx.strokeRect(dx + 2, dy + 2, TILE_SIZE - 4, TILE_SIZE - 4);

    // Flag pole & pennant
    ctx.strokeStyle = "#1b2a34";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx - 5, cy + 12);
    ctx.lineTo(cx - 5, cy - 11);
    ctx.stroke();

    ctx.fillStyle = done ? "#227a5b" : "#e63946";
    ctx.beginPath();
    ctx.moveTo(cx - 4, cy - 11);
    ctx.lineTo(cx + 11, cy - 5);
    ctx.lineTo(cx - 4, cy + 2);
    ctx.closePath();
    ctx.fill();

    const labelText = done ? `✓ ${target.label}` : target.label;
    drawTinyLabel(labelText, cx, dy - 6, done ? "#14533c" : "#92400e");
  });
}

// Draw country clue pins along the maze
function drawClues() {
  const maze = getCurrentMaze();

  maze.clues.forEach((item, index) => {
    const cx = item.col * TILE_SIZE + TILE_SIZE / 2;
    const cy = item.row * TILE_SIZE + TILE_SIZE / 2;
    const collected = state.collectedClues.has(index);

    ctx.save();
    ctx.translate(cx, cy);

    // Outer halo
    ctx.fillStyle = collected ? "rgba(34, 122, 91, 0.2)" : "rgba(230, 57, 70, 0.24)";
    ctx.beginPath();
    ctx.arc(0, 0, collected ? 10 : 12, 0, Math.PI * 2);
    ctx.fill();

    // Pin body
    ctx.fillStyle = collected ? "#227a5b" : "#e63946";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -1, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Center dot / checkmark dot
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(0, -1, 2.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    drawTinyLabel(item.label, cx, item.row * TILE_SIZE - 5, collected ? "#14533c" : "#7f1d1d");
  });
}

// Helper for crisp pill labels on map landmarks
function drawTinyLabel(text, x, y, textColor) {
  ctx.font = "bold 10px 'Segoe UI', system-ui, sans-serif";
  const metrics = ctx.measureText(text);
  const padX = 5;
  const w = metrics.width + padX * 2;
  const h = 15;
  const rx = Math.max(4, Math.min(LOGICAL_WIDTH - w - 4, x - w / 2));
  const ry = Math.max(2, y - h / 2);

  ctx.fillStyle = "rgba(248, 243, 230, 0.92)";
  ctx.strokeStyle = "rgba(27, 42, 52, 0.22)";
  ctx.lineWidth = 1;
  ctx.fillRect(rx, ry, w, h);
  ctx.strokeRect(rx, ry, w, h);

  ctx.fillStyle = textColor;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, rx + w / 2, ry + h / 2 + 0.5);
  ctx.textBaseline = "alphabetic";
}

// Draw the 2D explorer player sprite
function drawPlayer() {
  const { x, y, size } = player;
  const r = size / 2;

  ctx.save();
  ctx.translate(x, y);

  // Subtle ground shadow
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

  // Explorer jacket/body
  ctx.fillStyle = "#227a5b";
  ctx.beginPath();
  ctx.arc(0, -1, r - 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = "#f4cfa0";
  ctx.beginPath();
  ctx.arc(0, -4, r * 0.48, 0, Math.PI * 2);
  ctx.fill();

  // Explorer hat
  ctx.fillStyle = "#6b4226";
  ctx.beginPath();
  ctx.ellipse(0, -8.5, r * 0.66, r * 0.22, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#8c5832";
  ctx.beginPath();
  ctx.arc(0, -9, r * 0.38, Math.PI, 0, false);
  ctx.fill();

  // Eyes
  ctx.fillStyle = "#1b2a34";
  ctx.beginPath();
  ctx.arc(-2.5, -3.5, 1.35, 0, Math.PI * 2);
  ctx.arc(2.5, -3.5, 1.35, 0, Math.PI * 2);
  ctx.fill();

  // Tiny gold compass badge
  ctx.fillStyle = "#f4c430";
  ctx.beginPath();
  ctx.arc(0, 5.2, 2.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// Draw static geography obstacles (boulders & pine trees) inside the maze
function drawObstacles() {
  const maze = getCurrentMaze();
  const obstacles = maze.obstacles || [];

  obstacles.forEach((obs) => {
    const cx = obs.col * TILE_SIZE + TILE_SIZE / 2;
    const cy = obs.row * TILE_SIZE + TILE_SIZE / 2;

    ctx.save();
    ctx.translate(cx, cy);

    // Ground shadow
    ctx.fillStyle = "rgba(11, 34, 48, 0.22)";
    ctx.beginPath();
    ctx.ellipse(0, 10, 12, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();

    if (obs.type === "rock") {
      // Boulder obstacle
      ctx.fillStyle = "#6c757d";
      ctx.beginPath();
      ctx.moveTo(-12, 8);
      ctx.lineTo(-9, -6);
      ctx.lineTo(1, -11);
      ctx.lineTo(11, -5);
      ctx.lineTo(12, 8);
      ctx.closePath();
      ctx.fill();

      // Highlight facet
      ctx.fillStyle = "#adb5bd";
      ctx.beginPath();
      ctx.moveTo(-8, -5);
      ctx.lineTo(1, -11);
      ctx.lineTo(4, -2);
      ctx.lineTo(-4, 2);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#495057";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-12, 8);
      ctx.lineTo(-9, -6);
      ctx.lineTo(1, -11);
      ctx.lineTo(11, -5);
      ctx.lineTo(12, 8);
      ctx.closePath();
      ctx.stroke();
    } else {
      // Pine tree obstacle
      ctx.fillStyle = "#6b4226";
      ctx.fillRect(-3, 2, 6, 9);

      ctx.fillStyle = "#2d6a4f";
      ctx.beginPath();
      ctx.moveTo(-12, 4);
      ctx.lineTo(0, -10);
      ctx.lineTo(12, 4);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#40916c";
      ctx.beginPath();
      ctx.moveTo(-9, -2);
      ctx.lineTo(0, -14);
      ctx.lineTo(9, -2);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  });
}

// Render canvas contents
function render() {
  drawMapBackground();
  drawMaze();

  if (state.screen === "playing") {
    drawEndpoints();
    drawObstacles();
    drawClues();
    drawHazards();
    drawPlayer();
  }
}

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function updateHUD() {
  const maze = getCurrentMaze();
  const targets = maze.targets || [{ id: "main", ...maze.destination }];

  scoreDisplay.textContent = state.score;
  regionDisplay.textContent = state.region;
  difficultyDisplay.textContent = state.difficulty;
  timerDisplay.textContent = formatTime(state.timeLeft);
  timerDisplay.classList.toggle("timer-low", state.timeLeft <= 15);
  targetsDisplay.textContent = `${state.completedTargets.size}/${targets.length}`;
}

function isModalOpen() {
  return (
    !instructionsModal.classList.contains("hidden") ||
    !questionModal.classList.contains("hidden") ||
    !pauseModal.classList.contains("hidden") ||
    !resultModal.classList.contains("hidden")
  );
}

function showResultModal(won, summaryText) {
  state.gameOver = true;
  if (won) {
    state.screen = state.region === "World" ? "win" : "level_completed";
  } else {
    state.screen = "lose";
  }
  keysPressed.clear();
  resultBadge.textContent = won ? (state.screen === "win" ? "Victory" : "Level Complete") : "Time's Up";
  resultTitle.textContent = won ? "You Won!" : "Level Failed";
  resultSummary.textContent = summaryText;
  retryBtn.textContent = won ? "Play Again" : "Retry Level";
  resultModal.classList.remove("hidden");
}

function openQuestionModal(item) {
  keysPressed.clear();
  questionBadge.textContent = `Map Clue · ${item.label}`;
  questionTitle.textContent = "Identify the Country";
  questionClue.textContent = item.clue;
  questionPrompt.textContent = item.question;
  questionFeedback.textContent = "";
  questionFeedback.className = "question-feedback hidden";
  continueBtn.classList.add("hidden");

  optionsGrid.innerHTML = "";
  item.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => handleAnswer(btn, opt, item));
    optionsGrid.appendChild(btn);
  });

  questionModal.classList.remove("hidden");
}

function handleAnswer(selectedBtn, selectedOption, item) {
  const buttons = optionsGrid.querySelectorAll(".option-btn");
  buttons.forEach((btn) => {
    btn.disabled = true;
    if (btn.textContent === item.answer) {
      btn.classList.add("correct");
    }
  });

  if (selectedOption === item.answer) {
    state.score += 150;
    questionFeedback.textContent = `Correct! ${item.label} is in ${item.answer}. (+150 pts)`;
    questionFeedback.className = "question-feedback success";
    clueText.textContent = `Correct! ${item.label} → ${item.answer}. Keep heading to the destination flag!`;
  } else {
    selectedBtn.classList.add("wrong");
    state.score += 50;
    questionFeedback.textContent = `Good try! The correct answer is ${item.answer}. (+50 pts for exploring)`;
    questionFeedback.className = "question-feedback error";
    clueText.textContent = `Hint learned: ${item.label} → ${item.answer}. Keep exploring!`;
  }

  updateHUD();
  continueBtn.classList.remove("hidden");
}

function closeQuestionModal() {
  questionModal.classList.add("hidden");
}

function checkInteractions() {
  const maze = getCurrentMaze();

  // Check country clue pins
  maze.clues.forEach((item, index) => {
    if (state.collectedClues.has(index)) return;
    const cx = item.col * TILE_SIZE + TILE_SIZE / 2;
    const cy = item.row * TILE_SIZE + TILE_SIZE / 2;
    if (Math.hypot(player.x - cx, player.y - cy) < TILE_SIZE * 0.6) {
      state.collectedClues.add(index);
      openQuestionModal(item);
    }
  });

  // Check target destination(s) reached (supports simultaneous targets in Level 2)
  const targets = maze.targets || [{ id: "main", ...maze.destination }];
  targets.forEach((target) => {
    if (state.completedTargets.has(target.id)) return;
    const dx = target.col * TILE_SIZE + TILE_SIZE / 2;
    const dy = target.row * TILE_SIZE + TILE_SIZE / 2;
    if (Math.hypot(player.x - dx, player.y - dy) < TILE_SIZE * 0.6) {
      state.completedTargets.add(target.id);
      state.score += SCORING.TARGET_REACHED;

      const statusList = targets
        .map((t) => `${state.completedTargets.has(t.id) ? "✓" : "○"} ${t.label}`)
        .join("  |  ");

      if (state.completedTargets.size === targets.length) {
        state.reachedDestination = true;
        const bonuses = [];

        if (state.hazardHits === 0) {
          state.score += SCORING.CLEAN_NAV_BONUS;
          bonuses.push(`Clean Navigation +${SCORING.CLEAN_NAV_BONUS}`);
        }
        if (state.collectedClues.size === maze.clues.length) {
          state.score += SCORING.ALL_CLUES_BONUS;
          bonuses.push(`All Clues +${SCORING.ALL_CLUES_BONUS}`);
        }

        const bonusText = bonuses.length > 0 ? ` · Bonuses: ${bonuses.join(", ")}` : "";
        clueText.textContent = `Level Complete! [${statusList}] (+${SCORING.TARGET_REACHED} pts${bonusText}) Total: ${state.score} pts`;
        updateHUD();
        showResultModal(
          true,
          `You reached ${targets.map((t) => t.label).join(" & ")} with ${formatTime(state.timeLeft)} remaining! Final Score: ${state.score} pts.`
        );
        return;
      } else {
        clueText.textContent = `Target reached: ${target.label}! (+${SCORING.TARGET_REACHED} pts)  Status: ${statusList}`;
      }
      updateHUD();
    }
  });

  // Check moving hazard collision every frame (even when the player is standing still)
  checkHazardCollision();
}

function checkHazardCollision() {
  if (hazardCooldown > 0 || state.reachedDestination) return;

  for (const h of activeHazards) {
    const hitDistance = player.size / 2 + 10; // player radius + hazard radius
    if (Math.hypot(player.x - h.x, player.y - h.y) < hitDistance) {
      hazardCooldown = 1.2;
      state.hazardHits += 1;
      state.score = Math.max(0, state.score - SCORING.HAZARD_PENALTY);
      resetPlayerToStart();
      clueText.textContent =
        `⚠ Hit a moving hazard! Sent back to start (-${SCORING.HAZARD_PENALTY} pts). Watch the dashed patrol paths!`;
      updateHUD();
      break;
    }
  }
}

// Update player position with smooth wall sliding
function updatePlayer(dt) {
  let dx = 0;
  let dy = 0;

  if (keysPressed.has("ArrowUp") || keysPressed.has("KeyW")) dy -= 1;
  if (keysPressed.has("ArrowDown") || keysPressed.has("KeyS")) dy += 1;
  if (keysPressed.has("ArrowLeft") || keysPressed.has("KeyA")) dx -= 1;
  if (keysPressed.has("ArrowRight") || keysPressed.has("KeyD")) dx += 1;

  if (dx === 0 && dy === 0) return;

  const length = Math.hypot(dx, dy);
  dx /= length;
  dy /= length;

  if (Math.abs(dx) >= Math.abs(dy)) {
    player.facing = dx > 0 ? "right" : "left";
  } else {
    player.facing = dy > 0 ? "down" : "up";
  }

  // Level 3 uses precision navigation speed and tighter hitbox for narrow corridors
  const isPrecision = state.region === "World";
  const activeSpeed = isPrecision ? 165 : player.speed;
  const radius = isPrecision ? player.size / 2 - 1 : player.size / 2 - 2;
  const moveX = dx * activeSpeed * dt;
  const moveY = dy * activeSpeed * dt;

  // Separate X and Y checks allow smooth sliding along walls
  const nextX = Math.max(radius, Math.min(LOGICAL_WIDTH - radius, player.x + moveX));
  if (!collidesWithWall(nextX, player.y, radius)) {
    player.x = nextX;
  }

  const nextY = Math.max(radius, Math.min(LOGICAL_HEIGHT - radius, player.y + moveY));
  if (!collidesWithWall(player.x, nextY, radius)) {
    player.y = nextY;
  }

  player.col = Math.floor(player.x / TILE_SIZE);
  player.row = Math.floor(player.y / TILE_SIZE);

  checkInteractions();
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

  if (!isModalOpen() && !state.gameOver) {
    state.timeLeft = Math.max(0, state.timeLeft - dt);
    updateHUD();

    if (state.timeLeft <= 0) {
      showResultModal(
        false,
        `Time ran out in ${state.region} (${state.difficulty})! Final Score: ${state.score} pts.`
      );
      render();
      animationFrameId = requestAnimationFrame(gameLoop);
      return;
    }

    updateHazards(dt);
    updatePlayer(dt);
    checkHazardCollision();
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
  render();
}

function startGame() {
  const maze = getCurrentMaze();
  state.screen = "playing";
  state.score = 0;
  state.timeLeft = LEVEL_TIME_LIMITS[state.region] || 90;
  state.collectedClues.clear();
  state.completedTargets.clear();
  state.hazardHits = 0;
  state.reachedDestination = false;
  state.gameOver = false;
  resetPlayerToStart();
  initHazards();

  clueText.textContent = maze.objective
    ? `Objective: ${maze.objective}`
    : `Start: ${maze.start.label} → Destination: ${maze.destination.label}. Collect pins for country clues!`;
  startScreen.classList.add("hidden");
  instructionsModal.classList.add("hidden");
  questionModal.classList.add("hidden");
  pauseModal.classList.add("hidden");
  resultModal.classList.add("hidden");
  hud.classList.remove("hidden");
  clueBar.classList.remove("hidden");
  updateHUD();
  resizeCanvas();
  startLoop();
}

function pauseGame() {
  if (state.screen !== "playing") return;
  state.screen = "paused";
  keysPressed.clear();
  pauseModal.classList.remove("hidden");
}

function resumeGame() {
  if (state.screen !== "paused") return;
  state.screen = "playing";
  lastTimestamp = 0;
  pauseModal.classList.add("hidden");
}

function restartLevel() {
  startGame();
}

function showMenu() {
  state.screen = "start";
  stopLoop();
  startScreen.classList.remove("hidden");
  instructionsModal.classList.add("hidden");
  questionModal.classList.add("hidden");
  pauseModal.classList.add("hidden");
  resultModal.classList.add("hidden");
  hud.classList.add("hidden");
  clueBar.classList.add("hidden");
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
pauseBtn.addEventListener("click", pauseGame);
restartBtn.addEventListener("click", restartLevel);
resumeBtn.addEventListener("click", resumeGame);
pauseRestartBtn.addEventListener("click", restartLevel);
instructionsBtn.addEventListener("click", openInstructions);
hudInstructionsBtn.addEventListener("click", openInstructions);
closeInstructionsBtn.addEventListener("click", closeInstructions);
continueBtn.addEventListener("click", closeQuestionModal);
retryBtn.addEventListener("click", restartLevel);
resultMenuBtn.addEventListener("click", showMenu);

instructionsModal.addEventListener("click", (event) => {
  if (event.target === instructionsModal) {
    closeInstructions();
  }
});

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
  if (event.key === "Escape") {
    if (!instructionsModal.classList.contains("hidden")) {
      closeInstructions();
      return;
    }
    if (state.screen === "paused") {
      resumeGame();
      return;
    }
    if (state.screen === "playing" && !isModalOpen()) {
      pauseGame();
      return;
    }
  }

  if (event.code === "KeyP" && (state.screen === "playing" || state.screen === "paused")) {
    if (state.screen === "playing" && !isModalOpen()) pauseGame();
    else if (state.screen === "paused") resumeGame();
    return;
  }

  if (MOVEMENT_KEYS.has(event.code)) {
    if (state.screen === "playing" && !isModalOpen()) {
      event.preventDefault();
      keysPressed.add(event.code);
    }
  }
});

document.addEventListener("keyup", (event) => {
  keysPressed.delete(event.code);
});

window.addEventListener("blur", () => {
  keysPressed.clear();
});

window.addEventListener("resize", resizeCanvas);

// Initial setup
updateHUD();
resizeCanvas();
