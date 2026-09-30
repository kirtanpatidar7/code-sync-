/**
 * Code Editor — Core Application Logic
 * Fast, lightweight live playground with debounced run, DevTools console,
 * CDN manager, code beautifier, and keyboard shortcuts.
 */

// Starter templates created with authentic, human-written frontend code
const STARTER_TEMPLATES = {
    todo: {
        html: `<div class="todo-app">
  <header class="app-header">
    <div>
      <h1>Tasks</h1>
      <p class="date" id="date-label">Today</p>
    </div>
    <span class="count-badge" id="task-count">0 items</span>
  </header>

  <form id="todo-form" class="todo-form">
    <input type="text" id="todo-input" placeholder="Add a new task..." autocomplete="off" required>
    <button type="submit" class="submit-btn">Add</button>
  </form>

  <ul class="todo-list" id="todo-list"></ul>

  <footer class="app-footer">
    <span id="completed-stat">0 completed</span>
    <button id="clear-btn" class="clear-btn">Clear completed</button>
  </footer>
</div>`,
        css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: #f4f4f5;
  color: #18181b;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.todo-app {
  background: #ffffff;
  width: 100%;
  max-width: 440px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid #e4e4e7;
  overflow: hidden;
}

.app-header {
  padding: 24px 24px 16px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  border-bottom: 1px solid #f4f4f5;
}

h1 {
  font-size: 22px;
  font-weight: 600;
  color: #09090b;
}

.date {
  font-size: 13px;
  color: #71717a;
  margin-top: 2px;
}

.count-badge {
  background: #f4f4f5;
  color: #52525b;
  font-size: 12px;
  font-weight: 500;
  padding: 3px 8px;
  border-radius: 12px;
}

.todo-form {
  display: flex;
  padding: 16px 24px;
  gap: 8px;
  border-bottom: 1px solid #f4f4f5;
}

#todo-input {
  flex: 1;
  padding: 10px 14px;
  border: 1px solid #e4e4e7;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.15s;
}

#todo-input:focus {
  border-color: #2563eb;
}

.submit-btn {
  background: #2563eb;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 0 16px;
  font-weight: 500;
  font-size: 13.5px;
  cursor: pointer;
  transition: background 0.15s;
}

.submit-btn:hover {
  background: #1d4ed8;
}

.todo-list {
  list-style: none;
  max-height: 280px;
  overflow-y: auto;
}

.todo-item {
  display: flex;
  align-items: center;
  padding: 12px 24px;
  border-bottom: 1px solid #f4f4f5;
  gap: 12px;
  transition: background 0.1s;
}

.todo-item:hover {
  background: #fafafa;
}

.todo-item input[type="checkbox"] {
  width: 16px;
  height: 16px;
  cursor: pointer;
  accent-color: #2563eb;
}

.todo-text {
  flex: 1;
  font-size: 14px;
  color: #27272a;
  word-break: break-word;
}

.todo-item.completed .todo-text {
  text-decoration: line-through;
  color: #a1a1aa;
}

.delete-btn {
  background: transparent;
  border: none;
  color: #a1a1aa;
  cursor: pointer;
  font-size: 14px;
  padding: 4px;
}

.delete-btn:hover {
  color: #ef4444;
}

.app-footer {
  padding: 12px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  color: #71717a;
  background: #fafafa;
}

.clear-btn {
  background: transparent;
  border: none;
  color: #71717a;
  cursor: pointer;
  font-size: 12px;
}

.clear-btn:hover {
  color: #09090b;
}`,
        js: `// Task Manager State
const tasks = [
  { id: 1, text: "Build live code preview", done: true },
  { id: 2, text: "Fix console debugger", done: false },
  { id: 3, text: "Refactor design system", done: false }
];

const listEl = document.getElementById("todo-list");
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const countBadge = document.getElementById("task-count");
const completedStat = document.getElementById("completed-stat");
const clearBtn = document.getElementById("clear-btn");
const dateLabel = document.getElementById("date-label");

// Format date
const today = new Date();
dateLabel.textContent = today.toLocaleDateString("en-US", { 
  weekday: "long", 
  month: "short", 
  day: "numeric" 
});

function render() {
  listEl.innerHTML = "";
  
  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = \`todo-item \${task.done ? "completed" : ""}\`;
    
    li.innerHTML = \`
      <input type="checkbox" \${task.done ? "checked" : ""}>
      <span class="todo-text">\${escapeHtml(task.text)}</span>
      <button class="delete-btn" title="Delete">&times;</button>
    \`;

    // Toggle complete
    li.querySelector("input").addEventListener("change", () => {
      task.done = !task.done;
      render();
      console.log(\`Task "\${task.text}" marked \${task.done ? "done" : "incomplete"}\`);
    });

    // Delete
    li.querySelector(".delete-btn").addEventListener("click", () => {
      const idx = tasks.findIndex(t => t.id === task.id);
      if (idx !== -1) {
        tasks.splice(idx, 1);
        render();
        console.log(\`Deleted task: "\${task.text}"\`);
      }
    });

    listEl.appendChild(li);
  });

  const remaining = tasks.filter(t => !t.done).length;
  const completed = tasks.filter(t => t.done).length;

  countBadge.textContent = \`\${remaining} left\`;
  completedStat.textContent = \`\${completed} completed\`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  tasks.push({
    id: Date.now(),
    text: text,
    done: false
  });

  input.value = "";
  render();
  console.log(\`Added task: "\${text}"\`);
});

clearBtn.addEventListener("click", () => {
  const initialLen = tasks.length;
  for (let i = tasks.length - 1; i >= 0; i--) {
    if (tasks[i].done) tasks.splice(i, 1);
  }
  render();
  console.log(\`Cleared completed tasks\`);
});

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

render();
console.log("Task Board initialized successfully.");`
    },
    blank: {
        html: "",
        css: "",
        js: ""
    },
    particles: {
        html: `<div class="hud">
  <div class="hud-brand">
    <div class="pulse-dot"></div>
    <span>PARTICLE MATRIX</span>
  </div>
  <div class="hud-stats">
    <div class="stat"><span class="stat-num" id="p-count">80</span> NODES</div>
    <div class="stat"><span class="stat-num" id="fps">60</span> FPS</div>
  </div>
</div>

<canvas id="canvas"></canvas>
<div class="hud-hint">Move cursor to warp gravity & connect neural nodes</div>`,
        css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background: #090a0f;
  color: #e2e8f0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  overflow: hidden;
  height: 100vh;
}

#canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.hud {
  position: absolute;
  top: 18px;
  left: 20px;
  right: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 10;
  pointer-events: none;
}

.hud-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: #38bdf8;
}

.pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #38bdf8;
  box-shadow: 0 0 10px #38bdf8;
  animation: pulse 1.8s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
}

.hud-stats {
  display: flex;
  gap: 14px;
}

.stat {
  font-size: 11px;
  color: #94a3b8;
  font-weight: 600;
  background: rgba(15, 23, 42, 0.7);
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid rgba(56, 189, 248, 0.2);
  backdrop-filter: blur(8px);
}

.stat-num {
  color: #f8fafc;
  font-family: monospace;
  font-size: 12px;
}

.hud-hint {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 12px;
  color: #64748b;
  letter-spacing: 0.5px;
  background: rgba(15, 23, 42, 0.6);
  padding: 6px 14px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  pointer-events: none;
}`,
        js: `const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const fpsEl = document.getElementById("fps");

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

const mouse = { x: null, y: null, radius: 120 };

window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

window.addEventListener("mouseleave", () => {
  mouse.x = null;
  mouse.y = null;
});

class Particle {
  constructor() {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.vx = (Math.random() - 0.5) * 1.5;
    this.vy = (Math.random() - 0.5) * 1.5;
    this.radius = Math.random() * 2 + 1.5;
  }

  update() {
    if (this.x < 0 || this.x > width) this.vx *= -1;
    if (this.y < 0 || this.y > height) this.vy *= -1;

    if (mouse.x !== null) {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < mouse.radius) {
        const force = (mouse.radius - dist) / mouse.radius;
        this.x -= (dx / dist) * force * 4;
        this.y -= (dy / dist) * force * 4;
      }
    }

    this.x += this.vx;
    this.y += this.vy;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = "#38bdf8";
    ctx.fill();
  }
}

const particles = Array.from({ length: 80 }, () => new Particle());
let lastTime = performance.now();
let frames = 0;

function animate(now) {
  ctx.clearRect(0, 0, width, height);

  frames++;
  if (now - lastTime >= 1000) {
    fpsEl.textContent = frames;
    frames = 0;
    lastTime = now;
  }

  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].draw();

    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 100) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = \`rgba(56, 189, 248, \${1 - dist / 100})\`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
console.log("Particle Matrix initialized with 80 nodes.");`
    },
    card3d: {
        html: `<div class="card-scene">
  <div class="glass-card" id="card">
    <div class="glare" id="glare"></div>
    <div class="card-header">
      <span class="card-brand">NEO // CARD</span>
      <span class="card-tier">PLATINUM</span>
    </div>
    
    <div class="card-chip">
      <div class="chip-lines"></div>
    </div>
    
    <div class="card-number">4892 •••• •••• 9104</div>
    
    <div class="card-footer">
      <div>
        <div class="card-label">CARD HOLDER</div>
        <div class="card-val">JORDAN VALE</div>
      </div>
      <div>
        <div class="card-label">EXPIRES</div>
        <div class="card-val">09/29</div>
      </div>
    </div>
  </div>
  
  <p class="scene-hint">Move cursor over card to trigger 3D perspective physics</p>
</div>`,
        css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 50% 30%, #1e293b, #0f172a 80%);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  color: #fff;
  perspective: 1000px;
}

.card-scene {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

.glass-card {
  width: 360px;
  height: 220px;
  border-radius: 18px;
  padding: 24px;
  position: relative;
  background: linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.03));
  border: 1px solid rgba(255,255,255,0.18);
  backdrop-filter: blur(20px);
  box-shadow: 0 25px 45px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.3);
  transform-style: preserve-3d;
  transition: transform 0.1s ease-out;
  cursor: pointer;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.glare {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 50%, rgba(255,255,255,0.35) 0%, transparent 60%);
  opacity: 0;
  transition: opacity 0.2s ease;
  pointer-events: none;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-brand {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 2px;
  color: #38bdf8;
}

.card-tier {
  font-size: 10px;
  letter-spacing: 1px;
  background: rgba(255,255,255,0.15);
  padding: 3px 8px;
  border-radius: 4px;
  font-weight: 600;
}

.card-chip {
  width: 44px;
  height: 32px;
  background: linear-gradient(135deg, #d4af37, #f9df7b);
  border-radius: 6px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.3);
  border: 1px solid rgba(0,0,0,0.2);
}

.card-number {
  font-size: 19px;
  letter-spacing: 3px;
  font-family: 'Courier New', monospace;
  font-weight: 600;
  text-shadow: 0 2px 4px rgba(0,0,0,0.6);
}

.card-footer {
  display: flex;
  justify-content: space-between;
}

.card-label {
  font-size: 9px;
  color: #94a3b8;
  letter-spacing: 1px;
  margin-bottom: 2px;
}

.card-val {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1px;
}

.scene-hint {
  font-size: 12px;
  color: #94a3b8;
  letter-spacing: 0.5px;
}`,
        js: `const card = document.getElementById("card");
const glare = document.getElementById("glare");

let bounds;

function rotateCard(e) {
  bounds = card.getBoundingClientRect();
  const mouseX = e.clientX;
  const mouseY = e.clientY;
  const leftX = mouseX - bounds.x;
  const topY = mouseY - bounds.y;
  const center = {
    x: leftX - bounds.width / 2,
    y: topY - bounds.height / 2
  };

  const xDeg = -(center.y / (bounds.height / 2)) * 14;
  const yDeg = (center.x / (bounds.width / 2)) * 14;

  card.style.transform = \`rotateX(\${xDeg}deg) rotateY(\${yDeg}deg) scale(1.03)\`;
  
  glare.style.opacity = "1";
  glare.style.background = \`radial-gradient(circle at \${(leftX / bounds.width) * 100}% \${(topY / bounds.height) * 100}%, rgba(255,255,255,0.4) 0%, transparent 60%)\`;
}

card.addEventListener("mousemove", rotateCard);

card.addEventListener("mouseleave", () => {
  card.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
  glare.style.opacity = "0";
});

console.log("3D Tilt Card mounted.");`
    }
};

// Popular CDNs
const POPULAR_CDNS = [
    { name: "Tailwind CSS", type: "js", url: "https://cdn.tailwindcss.com" },
    { name: "Bootstrap 5", type: "css", url: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" },
    { name: "FontAwesome 6", type: "css", url: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" },
    { name: "Animate.css", type: "css", url: "https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css" },
    { name: "Chart.js", type: "js", url: "https://cdn.jsdelivr.net/npm/chart.js" },
    { name: "Canvas Confetti", type: "js", url: "https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js" },
    { name: "jQuery 3.7", type: "js", url: "https://code.jquery.com/jquery-3.7.1.min.js" },
    { name: "Lodash", type: "js", url: "https://cdn.jsdelivr.net/npm/lodash@4.17.21/lodash.min.js" }
];

function isCSSResource(url) {
    if (!url) return false;
    const clean = url.toLowerCase().split("?")[0].split("#")[0];
    if (clean.endsWith(".css")) return true;
    if (clean.includes("fonts.googleapis.com/css")) return true;
    if (clean.includes("/css/") || clean.endsWith("/css")) return true;
    return false;
}

// App State
let htmlEditor, cssEditor, jsEditor;
let isResizing = false;
let autoRunTimeout = null;
let autoRunEnabled = localStorage.getItem("autorun_enabled") !== "false";
let currentLayout = "split";
let replHistory = [];
let replHistoryIndex = -1;
let consoleLogs = [];
let activeFilter = "all";

const SPLIT_ICON_SVG = `<svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor"><path d="M1 3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3zm6 0H3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h4V3zm1 0v10h4a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H8z"/></svg>`;
const STACKED_ICON_SVG = `<svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor"><path d="M1 3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3zm0 5v5a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V8H1zm0-1h12V4a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v3z"/></svg>`;

function applyLayout(layout) {
    currentLayout = layout || "split";
    localStorage.setItem("editor_layout", currentLayout);
    const container = document.querySelector("main.container");
    const layoutBtn = document.getElementById("layout-toggle-btn");
    const layoutIcon = layoutBtn ? layoutBtn.querySelector(".layout-icon") : null;
    const layoutText = document.getElementById("layout-btn-text");
    const leftPanel = document.getElementById("left-panel");
    const rightPanel = document.getElementById("right-panel");

    if (leftPanel) {
        leftPanel.style.height = "";
        leftPanel.style.width = "";
    }
    if (rightPanel) {
        rightPanel.style.height = "";
        rightPanel.style.width = "";
    }

    if (currentLayout === "stacked") {
        if (container) container.classList.add("layout-stacked");
        if (layoutIcon) layoutIcon.innerHTML = STACKED_ICON_SVG;
        if (layoutText) layoutText.textContent = "Stacked";
    } else {
        if (container) container.classList.remove("layout-stacked");
        if (layoutIcon) layoutIcon.innerHTML = SPLIT_ICON_SVG;
        if (layoutText) layoutText.textContent = "Split";
    }
    refreshEditors();
}

function updateAutoRunUI() {
    const btn = document.getElementById("autorun-toggle-btn");
    if (!btn) return;
    const icon = btn.querySelector("i");
    const text = btn.querySelector(".autorun-text");
    if (autoRunEnabled) {
        btn.classList.add("active");
        btn.title = "Auto-Run: ON (Click to pause)";
        if (icon) icon.className = "fa-solid fa-bolt";
        if (text) text.textContent = "Auto";
    } else {
        btn.classList.remove("active");
        btn.title = "Auto-Run: PAUSED (Use Run / Ctrl+Enter)";
        if (icon) icon.className = "fa-solid fa-pause";
        if (text) text.textContent = "Manual";
    }
}

// Elements
const output = document.getElementById("output");
const consoleEl = document.getElementById("console-output");
const consoleInput = document.getElementById("console-input");
const resizer = document.getElementById("resizer");
const leftPanel = document.getElementById("left-panel");
const dragShield = document.getElementById("drag-shield");
const cdnModal = document.getElementById("cdn-modal");
const shortcutsModal = document.getElementById("shortcuts-modal");
const cdnLinksInput = document.getElementById("cdn-links");
const cdnCounterBadge = document.getElementById("cdn-counter-badge");
let revertAndCloseCdnModal = null;

const logCountEl = document.getElementById("log-count");
const warnCountEl = document.getElementById("warn-count");
const errorCountEl = document.getElementById("error-count");

const htmlStats = document.getElementById("html-stats");
const cssStats = document.getElementById("css-stats");
const jsStats = document.getElementById("js-stats");

const htmlSyntaxBadge = document.getElementById("html-syntax-badge");
const cssSyntaxBadge = document.getElementById("css-syntax-badge");
const jsSyntaxBadge = document.getElementById("js-syntax-badge");
const syntaxTooltipEl = document.getElementById("syntax-floating-tooltip");

let diagnosticsTimeout = null;
let currentDiagnostics = {
    html: [],
    css: [],
    js: []
};
let markedLineClasses = {
    html: [],
    css: [],
    js: []
};

// Initialize CodeMirror Editors
function initEditors() {
    const defaultTheme = localStorage.getItem("editor_theme") || "monokai";
    const isLight = defaultTheme === "eclipse";
    document.documentElement.setAttribute("data-app-theme", isLight ? "light" : "dark");
    document.body.setAttribute("data-app-theme", isLight ? "light" : "dark");

    const baseConfig = {
        theme: defaultTheme,
        lineNumbers: true,
        lineWrapping: true,
        matchBrackets: true,
        autoCloseBrackets: true,
        styleActiveLine: true,
        tabSize: 2,
        indentUnit: 2,
        gutters: ["CodeMirror-linenumbers", "syntax-error-gutter"],
        extraKeys: {
            "Shift-Alt-F": () => formatAllCode(),
            "Alt-Shift-F": () => formatAllCode(),
            "Ctrl-Shift-F": () => formatAllCode(),
            "Cmd-Shift-F": () => formatAllCode(),
            "Ctrl-Enter": () => triggerRunFeedback(),
            "Cmd-Enter": () => triggerRunFeedback(),
            "Ctrl-S": () => saveProject(),
            "Cmd-S": () => saveProject(),
            "Alt-C": () => clearConsole(true),
            "Esc": () => closeAllDialogs()
        }
    };

    htmlEditor = CodeMirror.fromTextArea(document.getElementById("html-code"), {
        ...baseConfig,
        mode: "htmlmixed",
        autoCloseTags: true
    });

    cssEditor = CodeMirror.fromTextArea(document.getElementById("css-code"), {
        ...baseConfig,
        mode: "css"
    });

    jsEditor = CodeMirror.fromTextArea(document.getElementById("js-code"), {
        ...baseConfig,
        mode: "javascript"
    });

    [htmlEditor, cssEditor, jsEditor].forEach(editor => {
        editor.on("change", () => {
            updateLineStats();
            scheduleRun();
            scheduleDiagnostics();
        });
        editor.on("scroll", hideSyntaxTooltip);
    });

    document.querySelectorAll(".theme-option").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.theme === defaultTheme);
    });
}

function updateLineStats() {
    if (htmlEditor && cssEditor && jsEditor) {
        htmlStats.textContent = `${htmlEditor.getValue().trim() ? htmlEditor.lineCount() : 0} lines`;
        cssStats.textContent = `${cssEditor.getValue().trim() ? cssEditor.lineCount() : 0} lines`;
        jsStats.textContent = `${jsEditor.getValue().trim() ? jsEditor.lineCount() : 0} lines`;
    }
}

// ==========================================================================
// Live Syntax Error Diagnostics System
// ==========================================================================

function escapeSyntaxHtml(str) {
    if (!str) return "";
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function checkHTMLSyntax(code) {
    if (!code || !code.trim()) return [];
    const lines = code.split("\n");
    const issues = [];
    const voidTags = new Set([
        'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 
        'link', 'meta', 'param', 'source', 'track', 'wbr', '!doctype'
    ]);
    
    let inComment = false;
    let commentStartLine = 0;
    let rawTagMode = null; // 'script' | 'style'
    
    const tagStack = [];

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        let j = 0;
        
        while (j < line.length) {
            if (inComment) {
                const endComment = line.indexOf("-->", j);
                if (endComment !== -1) {
                    inComment = false;
                    j = endComment + 3;
                    continue;
                } else {
                    break;
                }
            }
            
            if (rawTagMode) {
                const closeRegex = new RegExp(`</${rawTagMode}>`, 'i');
                const closeMatch = line.substr(j).match(closeRegex);
                if (closeMatch) {
                    j += closeMatch.index + closeMatch[0].length;
                    if (tagStack.length > 0 && tagStack[tagStack.length - 1].tag === rawTagMode) {
                        tagStack.pop();
                    }
                    rawTagMode = null;
                    continue;
                } else {
                    break;
                }
            }
            
            if (line.substr(j, 4) === "<!--") {
                inComment = true;
                commentStartLine = i;
                j += 4;
                continue;
            }
            
            if (line[j] === '<') {
                const tagMatch = line.substr(j).match(/^<(\/)?([a-zA-Z0-9\-]+)([^>]*)(\/?)>/);
                if (tagMatch) {
                    const fullTag = tagMatch[0];
                    const isClosing = Boolean(tagMatch[1]);
                    const tagName = tagMatch[2].toLowerCase();
                    const attributes = tagMatch[3];
                    const isSelfClosing = Boolean(tagMatch[4]) || voidTags.has(tagName);
                    
                    // Check quotes inside attributes
                    let inAttrQuote = null;
                    for (let c = 0; c < attributes.length; c++) {
                        const ch = attributes[c];
                        if (ch === '"' || ch === "'") {
                            if (!inAttrQuote) inAttrQuote = ch;
                            else if (inAttrQuote === ch) inAttrQuote = null;
                        }
                    }
                    if (inAttrQuote) {
                        issues.push({
                            line: i,
                            col: j,
                            message: `Unclosed attribute quote (${inAttrQuote}) in <${tagName}> tag`,
                            type: 'error'
                        });
                    }

                    if (!isSelfClosing) {
                        if (isClosing) {
                            if (tagStack.length === 0) {
                                issues.push({
                                    line: i,
                                    col: j,
                                    message: `Unexpected closing tag </${tagName}> without matching opening tag`,
                                    type: 'error'
                                });
                            } else {
                                const lastTag = tagStack[tagStack.length - 1];
                                if (lastTag.tag === tagName) {
                                    tagStack.pop();
                                } else {
                                    const matchIndex = tagStack.map(t => t.tag).lastIndexOf(tagName);
                                    if (matchIndex !== -1) {
                                        for (let u = matchIndex + 1; u < tagStack.length; u++) {
                                            issues.push({
                                                line: tagStack[u].line,
                                                col: tagStack[u].col,
                                                message: `Unclosed tag <${tagStack[u].tag}> before closing </${tagName}>`,
                                                type: 'warning'
                                            });
                                        }
                                        tagStack.splice(matchIndex);
                                    } else {
                                        issues.push({
                                            line: i,
                                            col: j,
                                            message: `Unexpected closing tag </${tagName}> without matching opening tag`,
                                            type: 'error'
                                        });
                                    }
                                }
                            }
                        } else {
                            tagStack.push({ tag: tagName, line: i, col: j });
                            if (tagName === 'script' || tagName === 'style') {
                                rawTagMode = tagName;
                            }
                        }
                    }
                    j += fullTag.length;
                    continue;
                }
            }
            j++;
        }
    }

    if (inComment) {
        issues.push({
            line: commentStartLine,
            col: 0,
            message: "Unclosed HTML comment <!--",
            type: 'error'
        });
    }

    while (tagStack.length > 0) {
        const unclosed = tagStack.pop();
        issues.push({
            line: unclosed.line,
            col: unclosed.col,
            message: `Unclosed HTML tag <${unclosed.tag}>`,
            type: 'warning'
        });
    }

    return issues;
}

function checkCSSSyntax(code) {
    if (!code || !code.trim()) return [];
    const lines = code.split("\n");
    const issues = [];
    
    let inComment = false;
    let commentStartLine = 0;
    let inString = false;
    let stringChar = '';
    const braceStack = [];
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        let j = 0;
        
        while (j < line.length) {
            const ch = line[j];
            const next = line[j + 1];
            
            if (inComment) {
                if (ch === '*' && next === '/') {
                    inComment = false;
                    j += 2;
                    continue;
                }
                j++;
                continue;
            }
            
            if (inString) {
                if (ch === '\\') {
                    j += 2;
                    continue;
                }
                if (ch === stringChar) {
                    inString = false;
                    stringChar = '';
                }
                j++;
                continue;
            }
            
            if (ch === '/' && next === '*') {
                inComment = true;
                commentStartLine = i;
                j += 2;
                continue;
            }
            
            if (ch === '"' || ch === "'") {
                inString = true;
                stringChar = ch;
                j++;
                continue;
            }
            
            if (ch === '{') {
                braceStack.push({ line: i, col: j });
            } else if (ch === '}') {
                if (braceStack.length === 0) {
                    issues.push({
                        line: i,
                        col: j,
                        message: "Unexpected closing brace '}' without matching '{'",
                        type: 'error'
                    });
                } else {
                    braceStack.pop();
                }
            }
            
            j++;
        }

        // Check for missing colon inside rule declarations
        if (braceStack.length > 0 && !inComment) {
            const trimmed = line.trim();
            if (trimmed && !trimmed.startsWith('/*') && !trimmed.startsWith('//') && !trimmed.startsWith('@') && !trimmed.includes('{') && !trimmed.includes('}')) {
                if (trimmed.endsWith(';') && !trimmed.includes(':')) {
                    issues.push({
                        line: i,
                        col: 0,
                        message: "Missing colon ':' in CSS declaration",
                        type: 'error'
                    });
                }
            }
        }
    }
    
    if (inComment) {
        issues.push({
            line: commentStartLine,
            col: 0,
            message: "Unclosed CSS comment /*",
            type: 'error'
        });
    }
    
    while (braceStack.length > 0) {
        const unclosed = braceStack.pop();
        issues.push({
            line: unclosed.line,
            col: unclosed.col,
            message: "Unclosed CSS block (missing closing '}')",
            type: 'error'
        });
    }
    
    return issues;
}

function checkJSSyntax(code) {
    if (!code || !code.trim()) return [];
    try {
        new Function(code);
        return [];
    } catch (e) {
        const errorMsg = e.message;
        const lines = code.split("\n");
        
        // 1. Check brackets, quotes, and strings
        const bracketStack = [];
        let inString = false;
        let stringChar = '';
        let inComment = false;
        let inBlockComment = false;

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            inComment = false;
            for (let j = 0; j < line.length; j++) {
                const char = line[j];
                const next = line[j+1];

                if (inBlockComment) {
                    if (char === '*' && next === '/') {
                        inBlockComment = false;
                        j++;
                    }
                    continue;
                }
                if (inComment) continue;

                if (inString) {
                    if (char === '\\') { j++; continue; }
                    if (char === stringChar) {
                        inString = false;
                        stringChar = '';
                    }
                    continue;
                }

                if (char === '/' && next === '/') { inComment = true; continue; }
                if (char === '/' && next === '*') { inBlockComment = true; j++; continue; }

                if (char === '"' || char === "'" || char === '`') {
                    inString = true;
                    stringChar = char;
                    bracketStack.push({ type: 'string', char, line: i, col: j });
                    continue;
                }

                if (char === '(' || char === '{' || char === '[') {
                    bracketStack.push({ type: 'bracket', char, line: i, col: j });
                } else if (char === ')' || char === '}' || char === ']') {
                    const expected = char === ')' ? '(' : (char === '}' ? '{' : '[');
                    if (bracketStack.length === 0 || bracketStack[bracketStack.length - 1].char !== expected) {
                        return [{
                            line: i,
                            col: j,
                            message: `Unexpected closing '${char}' without matching '${expected}'`,
                            type: 'error'
                        }];
                    }
                    bracketStack.pop();
                }
            }
        }

        if (bracketStack.length > 0) {
            const unclosed = bracketStack[bracketStack.length - 1];
            return [{
                line: unclosed.line,
                col: unclosed.col,
                message: unclosed.type === 'string' 
                    ? `Unclosed string literal starting with ${unclosed.char}` 
                    : `Unclosed bracket '${unclosed.char}'`,
                type: 'error'
            }];
        }

        // 2. Progressive syntax parsing to pinpoint line
        for (let i = 1; i <= lines.length; i++) {
            const prefix = lines.slice(0, i).join("\n");
            try {
                new Function(prefix);
            } catch (err) {
                const msg = err.message.toLowerCase();
                if (!msg.includes("unexpected end of input") && !msg.includes("missing ) after argument list")) {
                    return [{
                        line: i - 1,
                        col: 0,
                        message: err.message,
                        type: 'error'
                    }];
                }
            }
        }

        return [{
            line: lines.length - 1,
            col: 0,
            message: errorMsg,
            type: 'error'
        }];
    }
}

function getEditorByLang(lang) {
    if (lang === "html") return htmlEditor;
    if (lang === "css") return cssEditor;
    if (lang === "js") return jsEditor;
    return null;
}

function getBadgeByLang(lang) {
    if (lang === "html") return htmlSyntaxBadge;
    if (lang === "css") return cssSyntaxBadge;
    if (lang === "js") return jsSyntaxBadge;
    return null;
}

function clearEditorDiagnostics(lang) {
    const editor = getEditorByLang(lang);
    if (!editor) return;

    editor.clearGutter("syntax-error-gutter");

    if (markedLineClasses[lang] && markedLineClasses[lang].length > 0) {
        markedLineClasses[lang].forEach(line => {
            try {
                editor.removeLineClass(line, "background", "line-syntax-error");
                editor.removeLineClass(line, "background", "line-syntax-warning");
            } catch(e) {}
        });
    }
    markedLineClasses[lang] = [];
    currentDiagnostics[lang] = [];
}

function applyEditorDiagnostics(lang, issues) {
    const editor = getEditorByLang(lang);
    if (!editor) return;

    clearEditorDiagnostics(lang);
    currentDiagnostics[lang] = issues;

    // Group issues by line
    const issuesByLine = new Map();
    issues.forEach(issue => {
        const line = Math.max(0, Math.min(issue.line, editor.lineCount() - 1));
        if (!issuesByLine.has(line)) {
            issuesByLine.set(line, []);
        }
        issuesByLine.get(line).push(issue);
    });

    issuesByLine.forEach((lineIssues, line) => {
        const hasError = lineIssues.some(iss => iss.type === "error");
        const markerType = hasError ? "error" : "warning";

        const markerEl = document.createElement("div");
        markerEl.className = `syntax-gutter-marker marker-${markerType}`;
        markerEl.setAttribute("data-line", line + 1);

        const dot = document.createElement("span");
        dot.className = "syntax-marker-dot";
        markerEl.appendChild(dot);

        // Tooltip hover handlers
        markerEl.addEventListener("mouseenter", () => {
            showSyntaxTooltip(markerEl, lineIssues, lang, line);
        });

        markerEl.addEventListener("mouseleave", () => {
            hideSyntaxTooltip();
        });

        markerEl.addEventListener("click", (e) => {
            e.stopPropagation();
            editor.setCursor({ line: line, ch: lineIssues[0].col || 0 });
            editor.focus();
        });

        editor.setGutterMarker(line, "syntax-error-gutter", markerEl);
        editor.addLineClass(line, "background", hasError ? "line-syntax-error" : "line-syntax-warning");
        markedLineClasses[lang].push(line);
    });

    updateSyntaxHeaderBadge(lang, issues);
}

function updateSyntaxHeaderBadge(lang, issues) {
    const badge = getBadgeByLang(lang);
    if (!badge) return;

    if (!issues || issues.length === 0) {
        badge.style.display = "none";
        badge.innerHTML = "";
        return;
    }

    const errorCount = issues.filter(i => i.type === "error").length;
    const warningCount = issues.filter(i => i.type === "warning").length;

    badge.style.display = "inline-flex";

    if (errorCount > 0) {
        badge.className = "syntax-panel-badge error";
        badge.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> <span>${errorCount} ${errorCount === 1 ? 'error' : 'errors'}</span>`;
        badge.title = `${errorCount} ${errorCount === 1 ? 'error' : 'errors'} detected. Click to jump.`;
    } else {
        badge.className = "syntax-panel-badge warning";
        badge.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> <span>${warningCount} ${warningCount === 1 ? 'warning' : 'warnings'}</span>`;
        badge.title = `${warningCount} ${warningCount === 1 ? 'warning' : 'warnings'} detected. Click to jump.`;
    }
}

function showSyntaxTooltip(markerEl, lineIssues, lang, line) {
    if (!syntaxTooltipEl) return;

    const hasError = lineIssues.some(i => i.type === "error");
    const primaryType = hasError ? "error" : "warning";
    const langNames = { html: "HTML", css: "CSS", js: "JavaScript" };
    const langLabel = langNames[lang] || lang.toUpperCase();

    const iconClass = hasError ? "fa-circle-xmark tooltip-icon" : "fa-triangle-exclamation tooltip-icon";
    const titleText = `${langLabel} ${hasError ? 'Syntax Error' : 'Warning'}`;

    let bodyHtml = "";
    if (lineIssues.length === 1) {
        bodyHtml = escapeSyntaxHtml(lineIssues[0].message);
    } else {
        bodyHtml = "<ul>" + lineIssues.map(i => `<li>${escapeSyntaxHtml(i.message)}</li>`).join("") + "</ul>";
    }

    const col = lineIssues[0].col !== undefined ? `, Col ${lineIssues[0].col + 1}` : "";

    syntaxTooltipEl.className = `syntax-floating-tooltip type-${primaryType}`;
    syntaxTooltipEl.innerHTML = `
        <div class="tooltip-header">
            <i class="fa-solid ${iconClass}"></i>
            <span class="tooltip-title">${titleText}</span>
            <span class="tooltip-badge">Line ${line + 1}${col}</span>
        </div>
        <div class="tooltip-body">${bodyHtml}</div>
        <div class="tooltip-hint"><i class="fa-solid fa-arrow-pointer"></i> Click marker or line to inspect</div>
    `;

    syntaxTooltipEl.style.display = "block";

    const rect = markerEl.getBoundingClientRect();
    let left = rect.right + 10;
    let top = rect.top + (rect.height / 2) - (syntaxTooltipEl.offsetHeight / 2);

    if (top + syntaxTooltipEl.offsetHeight > window.innerHeight - 10) {
        top = window.innerHeight - syntaxTooltipEl.offsetHeight - 10;
    }
    if (top < 10) top = 10;
    if (left + syntaxTooltipEl.offsetWidth > window.innerWidth - 10) {
        left = rect.left - syntaxTooltipEl.offsetWidth - 10;
    }

    syntaxTooltipEl.style.left = `${left}px`;
    syntaxTooltipEl.style.top = `${top}px`;
}

function hideSyntaxTooltip() {
    if (syntaxTooltipEl) {
        syntaxTooltipEl.style.display = "none";
    }
}

function jumpToFirstEditorIssue(lang) {
    const editor = getEditorByLang(lang);
    const issues = currentDiagnostics[lang];
    if (!editor || !issues || issues.length === 0) return;

    const firstIssue = issues[0];
    const targetLine = Math.max(0, Math.min(firstIssue.line, editor.lineCount() - 1));
    const targetCol = firstIssue.col || 0;

    editor.setCursor({ line: targetLine, ch: targetCol });
    editor.focus();
    editor.scrollIntoView({ line: targetLine, ch: targetCol }, 100);

    // Briefly pulse the line
    editor.addLineClass(targetLine, "background", "line-syntax-error");
    setTimeout(() => {
        if (!issues.some(i => i.line === targetLine)) {
            editor.removeLineClass(targetLine, "background", "line-syntax-error");
        }
    }, 1200);
}

function scheduleDiagnostics() {
    clearTimeout(diagnosticsTimeout);
    diagnosticsTimeout = setTimeout(runDiagnostics, 250);
}

function runDiagnostics() {
    if (!htmlEditor || !cssEditor || !jsEditor) return;

    const htmlCode = htmlEditor.getValue();
    const cssCode = cssEditor.getValue();
    const jsCode = jsEditor.getValue();

    const htmlIssues = checkHTMLSyntax(htmlCode);
    const cssIssues = checkCSSSyntax(cssCode);
    const jsIssues = checkJSSyntax(jsCode);

    applyEditorDiagnostics("html", htmlIssues);
    applyEditorDiagnostics("css", cssIssues);
    applyEditorDiagnostics("js", jsIssues);
}

function initDiagnostics() {
    [
        { badge: htmlSyntaxBadge, lang: "html" },
        { badge: cssSyntaxBadge, lang: "css" },
        { badge: jsSyntaxBadge, lang: "js" }
    ].forEach(({ badge, lang }) => {
        if (badge) {
            badge.addEventListener("click", (e) => {
                e.stopPropagation();
                jumpToFirstEditorIssue(lang);
            });
        }
    });

    window.addEventListener("scroll", hideSyntaxTooltip, true);
    window.addEventListener("resize", hideSyntaxTooltip);
    document.addEventListener("mousedown", (e) => {
        if (!e.target.closest('.syntax-gutter-marker') && !e.target.closest('.syntax-floating-tooltip')) {
            hideSyntaxTooltip();
        }
    });
}

function addRuntimeDiagnostic(lang, line, message) {
    const editor = getEditorByLang(lang);
    if (!editor || line < 0 || line >= editor.lineCount()) return;

    if (currentDiagnostics[lang].some(iss => iss.line === line)) return;

    const cleanMsg = typeof message === "string" ? message.split("\n")[0] : String(message);
    const runtimeIssue = {
        line: line,
        col: 0,
        message: `Runtime Error: ${cleanMsg}`,
        type: 'error',
        isRuntime: true
    };

    currentDiagnostics[lang].push(runtimeIssue);
    applyEditorDiagnostics(lang, currentDiagnostics[lang]);
}

// Execution
function triggerRunFeedback() {
    runCode();
    showToast("Preview updated");

    const runBtn = document.getElementById("run-btn");
    if (runBtn) {
        const icon = runBtn.querySelector("i");
        if (icon) {
            icon.className = "fa-solid fa-check";
            setTimeout(() => {
                icon.className = "fa-solid fa-play";
            }, 350);
        }
    }
}

function saveProject() {
    if (htmlEditor && cssEditor && jsEditor) {
        localStorage.setItem("savedHTML", htmlEditor.getValue());
        localStorage.setItem("savedCSS", cssEditor.getValue());
        localStorage.setItem("savedJS", jsEditor.getValue());
        if (cdnLinksInput) {
            localStorage.setItem("savedCDNs", cdnLinksInput.value);
        }
    }
    runCode();
    showToast("Project saved");
}

function scheduleRun() {
    if (!autoRunEnabled) return;
    clearTimeout(autoRunTimeout);
    autoRunTimeout = setTimeout(runCode, 400);
}

function runCode() {
    if (!htmlEditor || !cssEditor || !jsEditor) return;
    runDiagnostics();

    const html = htmlEditor.getValue();
    const css = cssEditor.getValue();
    const js = jsEditor.getValue();
    const cdnInput = document.getElementById("cdn-links");
    const cdns = cdnInput ? cdnInput.value.trim() : "";

    try {
        localStorage.setItem("savedHTML", html);
        localStorage.setItem("savedCSS", css);
        localStorage.setItem("savedJS", js);
        localStorage.setItem("savedCDNs", cdns);
    } catch(e) {}

    const cdnList = parseCDNUrls(cdns);
    let cdnTags = "";
    cdnList.forEach(url => {
        if (isCSSResource(url)) {
            cdnTags += `<link rel="stylesheet" href="${url}" onerror="console.warn('Failed to load stylesheet: ' + ${JSON.stringify(url)})">\n`;
        } else {
            cdnTags += `<script src="${url}" onerror="console.warn('Failed to load library: ' + ${JSON.stringify(url)})"><\/script>\n`;
        }
    });

    const safeJs = js.replace(/<\/script>/gi, "<\\/script>");

    const combinedHTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    ${cdnTags}
    <style>
${css}
    </style>
    <script>
        (function() {
            function __serialize(arg) {
                if (arg === undefined) return "undefined";
                if (arg === null) return "null";
                if (typeof arg === "function") return arg.toString();
                if (arg instanceof Error) return arg.name + ": " + arg.message + (arg.stack ? "\\n" + arg.stack : "");
                if (arg instanceof HTMLElement) return arg.outerHTML || arg.tagName;
                if (typeof arg === "object") {
                    try {
                        const seen = new WeakSet();
                        return JSON.stringify(arg, (k, v) => {
                            if (typeof v === "object" && v !== null) {
                                if (seen.has(v)) return "[Circular]";
                                seen.add(v);
                            }
                            return v;
                        }, 2);
                    } catch(e) {
                        return String(arg);
                    }
                }
                return String(arg);
            }

            function __sendConsole(level, args) {
                const formatted = args.map(__serialize).join(" ");
                try {
                    if (window.parent && window.parent.printToConsole) {
                        window.parent.printToConsole(formatted, level);
                    }
                } catch(e) {}
                try {
                    window.parent.postMessage({ type: 'console', level: level, message: formatted }, '*');
                } catch(e) {}
            }

            const _origLog = console.log;
            const _origWarn = console.warn;
            const _origError = console.error;
            const _origInfo = console.info;

            console.log = function(...args) {
                __sendConsole('log', args);
                _origLog.apply(console, args);
            };

            console.warn = function(...args) {
                __sendConsole('warn', args);
                _origWarn.apply(console, args);
            };

            console.error = function(...args) {
                __sendConsole('error', args);
                _origError.apply(console, args);
            };

            console.info = function(...args) {
                __sendConsole('log', args);
                _origInfo.apply(console, args);
            };

            window.onerror = function(msg, url, line, col, error) {
                const detail = error ? __serialize(error) : (msg + " (Line " + line + ")");
                __sendConsole('error', [detail]);
                return false;
            };
        })();
    <\/script>
</head>
<body>
${html}
    <script>
        try {
            ${safeJs}
        } catch (err) {
            console.error(err);
        }
    <\/script>
</body>
</html>`;

    const oldIframe = document.getElementById("output");
    if (!oldIframe || !oldIframe.parentNode) return;

    // Cleanly replace iframe to reset the JS context and avoid identifier collisions
    const newIframe = document.createElement("iframe");
    newIframe.id = "output";
    newIframe.title = "Preview";
    if (oldIframe.className) newIframe.className = oldIframe.className;

    oldIframe.parentNode.replaceChild(newIframe, oldIframe);

    try {
        const doc = newIframe.contentDocument || newIframe.contentWindow.document;
        doc.open();
        doc.write(combinedHTML);
        doc.close();
    } catch (e) {
        newIframe.srcdoc = combinedHTML;
    }
}

// Console Handling
window.addEventListener("message", (event) => {
    if (event.data && event.data.type === "console") {
        appendConsoleMessage(event.data.level, event.data.message);
    }
});

function appendConsoleMessage(level, message) {
    const now = new Date();
    const timeStr = now.toTimeString().split(" ")[0];

    const logEntry = {
        level: level,
        message: message,
        time: timeStr
    };

    consoleLogs.push(logEntry);
    renderConsoleMessage(logEntry);
    updateConsoleCounts();

    if (level === "error" && typeof jsEditor !== "undefined" && jsEditor) {
        const lineMatch = String(message).match(/(?:line|:)\s*(\d+)/i) || String(message).match(/<anonymous>:(\d+)/i);
        if (lineMatch) {
            const lineNum = parseInt(lineMatch[1], 10);
            if (!isNaN(lineNum) && lineNum > 0) {
                addRuntimeDiagnostic("js", lineNum - 1, message);
            }
        }
    }
}

function renderConsoleMessage(entry) {
    if (activeFilter !== "all" && entry.level !== activeFilter) {
        return;
    }

    const msgDiv = document.createElement("div");
    msgDiv.className = `console-msg ${entry.level}`;

    const timeSpan = document.createElement("span");
    timeSpan.className = "msg-time";
    timeSpan.textContent = entry.time;

    const contentSpan = document.createElement("span");
    contentSpan.className = "msg-content";
    contentSpan.textContent = entry.message;

    msgDiv.appendChild(timeSpan);
    msgDiv.appendChild(contentSpan);

    if (entry.level === "error") {
        const lineMatch = entry.message.match(/(?:line|:)\s*(\d+)/i) || entry.message.match(/<anonymous>:(\d+)/i);
        if (lineMatch) {
            const lineNum = parseInt(lineMatch[1], 10);
            if (!isNaN(lineNum) && lineNum > 0) {
                const jumpBtn = document.createElement("button");
                jumpBtn.className = "console-jump-btn";
                jumpBtn.innerHTML = `<i class="fa-solid fa-arrow-turn-down"></i> Line ${lineNum}`;
                jumpBtn.title = `Jump to line ${lineNum} in JavaScript editor`;
                jumpBtn.addEventListener("click", (e) => {
                    e.stopPropagation();
                    if (jsEditor) {
                        const targetLine = Math.min(lineNum - 1, jsEditor.lineCount() - 1);
                        jsEditor.setCursor({ line: targetLine, ch: 0 });
                        jsEditor.focus();
                        jsEditor.scrollIntoView({ line: targetLine, ch: 0 }, 100);
                        jsEditor.addLineClass(targetLine, "background", "line-syntax-error");
                        setTimeout(() => {
                            if (!currentDiagnostics.js.some(iss => iss.line === targetLine)) {
                                jsEditor.removeLineClass(targetLine, "background", "line-syntax-error");
                            }
                        }, 1200);
                    }
                });
                msgDiv.appendChild(jumpBtn);
            }
        }
    }

    consoleEl.appendChild(msgDiv);
    consoleEl.scrollTop = consoleEl.scrollHeight;
}

function filterConsole(filterType) {
    activeFilter = filterType;
    consoleEl.innerHTML = "";
    
    const filtered = activeFilter === "all" 
        ? consoleLogs 
        : consoleLogs.filter(item => item.level === activeFilter);
        
    filtered.forEach(renderConsoleMessage);
}

function clearConsole(notify = false) {
    consoleLogs = [];
    consoleEl.innerHTML = `
        <div class="console-welcome">
            <i class="fa-regular fa-circle-check"></i> Console cleared.
        </div>
    `;
    updateConsoleCounts();
    if (notify) {
        showToast("Console cleared");
    }
}

function updateConsoleCounts() {
    const logs = consoleLogs.filter(l => l.level === "log").length;
    const warns = consoleLogs.filter(l => l.level === "warn").length;
    const errors = consoleLogs.filter(l => l.level === "error").length;

    logCountEl.textContent = logs;
    warnCountEl.textContent = warns;
    errorCountEl.textContent = errors;
}

function evaluateConsoleInput() {
    const code = consoleInput.value.trim();
    if (!code) return;

    if (replHistory[replHistory.length - 1] !== code) {
        replHistory.push(code);
    }
    replHistoryIndex = replHistory.length;

    appendConsoleMessage("log", `> ${code}`);
    consoleInput.value = "";

    try {
        const liveOutput = document.getElementById("output");
        if (liveOutput && liveOutput.contentWindow) {
            const result = liveOutput.contentWindow.eval(code);
            const formatted = result !== undefined ? (typeof result === "object" ? JSON.stringify(result, null, 2) : result) : "undefined";
            appendConsoleMessage("log", `< ${formatted}`);
        }
    } catch (err) {
        appendConsoleMessage("error", `< Error: ${err.message}`);
    }
}

// Resizer Dragging
function initSplitter() {
    resizer.addEventListener("mousedown", (e) => {
        isResizing = true;
        document.body.classList.add("resizing");
        resizer.classList.add("active");
        e.preventDefault();
    });

    document.addEventListener("mousemove", (e) => {
        if (!isResizing) return;

        const container = document.querySelector(".container");
        const containerRect = container.getBoundingClientRect();

        if (currentLayout === "stacked") {
            let newHeight = e.clientY - containerRect.top;
            const minHeight = 100;
            const maxHeight = containerRect.height - 130;

            if (newHeight < minHeight) newHeight = minHeight;
            if (newHeight > maxHeight) newHeight = maxHeight;

            leftPanel.style.height = `${newHeight}px`;
            const rightPanel = document.getElementById("right-panel");
            if (rightPanel) rightPanel.style.height = "";
            refreshEditors();
        } else {
            let newWidth = e.clientX - containerRect.left;
            const minWidth = 200;
            const maxWidth = containerRect.width - 250;

            if (newWidth < minWidth) newWidth = minWidth;
            if (newWidth > maxWidth) newWidth = maxWidth;

            leftPanel.style.width = `${newWidth}px`;
            refreshEditors();
        }
    });

    document.addEventListener("mouseup", () => {
        if (isResizing) {
            isResizing = false;
            document.body.classList.remove("resizing");
            resizer.classList.remove("active");

            if (htmlEditor && cssEditor && jsEditor) {
                htmlEditor.refresh();
                cssEditor.refresh();
                jsEditor.refresh();
            }
        }
    });
}

// Code Formatter — Robust zero-dependency formatters with CodeMirror smart indent
function autoIndentEditor(cm) {
    if (!cm) return;
    try {
        cm.operation(() => {
            const count = cm.lineCount();
            for (let i = 0; i < count; i++) {
                cm.indentLine(i, "smart");
            }
        });
    } catch (e) {
        console.warn("Auto-indent warning:", e);
    }
}

function formatHTML(html) {
    if (!html || typeof html !== "string") return "";
    const clean = html.replace(/\r\n/g, "\n").replace(/\r/g, "\n").trim();
    if (!clean) return "";

    const tab = "  ";
    let indent = 0;
    let result = "";

    const formatted = clean
        .replace(/>\s*</g, ">\n<")
        .replace(/(>)(<[^\/])/g, "$1\n$2");

    const lines = formatted.split("\n");
    const voidTags = /^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/i;

    lines.forEach(rawLine => {
        const line = rawLine.trim();
        if (!line) return;

        if (line.startsWith("</")) {
            indent = Math.max(0, indent - 1);
            result += tab.repeat(indent) + line + "\n";
        } else if (line.startsWith("<") && !line.startsWith("<!") && !line.startsWith("<?")) {
            const tagNameMatch = line.match(/^<([a-zA-Z0-9\-]+)/);
            const tagName = tagNameMatch ? tagNameMatch[1].toLowerCase() : "";
            const isSelfClosing = line.endsWith("/>") || voidTags.test(tagName);
            const hasInlineClosing = line.includes(`</${tagName}>`);

            result += tab.repeat(indent) + line + "\n";

            if (!isSelfClosing && !hasInlineClosing) {
                indent++;
            }
        } else {
            result += tab.repeat(indent) + line + "\n";
        }
    });

    return result.trim();
}

function formatCSS(css) {
    if (!css || typeof css !== "string") return "";
    const clean = css.replace(/\r\n/g, "\n").replace(/\r/g, "\n").trim();
    if (!clean) return "";

    const tab = "  ";
    let indent = 0;

    const code = clean
        .replace(/\s*\{\s*/g, " {\n")
        .replace(/\s*\}\s*/g, "\n}\n")
        .replace(/\s*;\s*/g, ";\n")
        .replace(/\n\s*\n+/g, "\n");

    const lines = code.split("\n");
    let result = "";

    lines.forEach(rawLine => {
        let line = rawLine.trim();
        if (!line) return;

        if (line.startsWith("}")) {
            indent = Math.max(0, indent - 1);
            result += tab.repeat(indent) + line + "\n\n";
        } else if (line.endsWith("{")) {
            result += tab.repeat(indent) + line + "\n";
            indent++;
        } else {
            if (line.includes(":") && !line.startsWith("/*") && !line.startsWith("@")) {
                const colonIdx = line.indexOf(":");
                const prop = line.slice(0, colonIdx).trim();
                const val = line.slice(colonIdx + 1).trim();
                line = prop + ": " + val;
            }
            result += tab.repeat(indent) + line + "\n";
        }
    });

    return result.replace(/\n{3,}/g, "\n\n").trim();
}

function formatJS(js) {
    if (!js || typeof js !== "string") return "";
    const clean = js.replace(/\r\n/g, "\n").replace(/\r/g, "\n").trim();
    if (!clean) return "";

    const tab = "  ";
    let indent = 0;

    const code = clean
        .replace(/\s*\{\s*/g, " {\n")
        .replace(/\s*\}\s*/g, "\n}\n")
        .replace(/;\s*(?!\s*\*\/)/g, ";\n")
        .replace(/\n\s*\n+/g, "\n");

    const lines = code.split("\n");
    let result = "";

    lines.forEach(rawLine => {
        let line = rawLine.trim();
        if (!line) return;

        if (line.startsWith("}") || line.startsWith("]") || line.startsWith(")")) {
            indent = Math.max(0, indent - 1);
            result += tab.repeat(indent) + line + "\n";
        } else if (line.endsWith("{") || line.endsWith("[") || line.endsWith("(")) {
            result += tab.repeat(indent) + line + "\n";
            indent++;
        } else {
            result += tab.repeat(indent) + line + "\n";
        }
    });

    return result.trim();
}

function formatAllCode() {
    try {
        // HTML Format
        if (htmlEditor) {
            const current = htmlEditor.getValue();
            let formatted = current;
            if (typeof window.html_beautify === "function") {
                try {
                    formatted = window.html_beautify(current, { indent_size: 2, wrap_line_length: 0 });
                } catch (e) {
                    formatted = formatHTML(current);
                }
            } else {
                formatted = formatHTML(current);
            }
            if (formatted !== current) {
                htmlEditor.setValue(formatted);
            }
            autoIndentEditor(htmlEditor);
        }

        // CSS Format
        if (cssEditor) {
            const current = cssEditor.getValue();
            let formatted = current;
            if (typeof window.css_beautify === "function") {
                try {
                    formatted = window.css_beautify(current, { indent_size: 2 });
                } catch (e) {
                    formatted = formatCSS(current);
                }
            } else {
                formatted = formatCSS(current);
            }
            if (formatted !== current) {
                cssEditor.setValue(formatted);
            }
            autoIndentEditor(cssEditor);
        }

        // JavaScript Format
        if (jsEditor) {
            const current = jsEditor.getValue();
            let formatted = current;
            if (typeof window.js_beautify === "function") {
                try {
                    formatted = window.js_beautify(current, { indent_size: 2 });
                } catch (e) {
                    formatted = formatJS(current);
                }
            } else {
                formatted = formatJS(current);
            }
            if (formatted !== current) {
                jsEditor.setValue(formatted);
            }
            autoIndentEditor(jsEditor);
        }

        updateLineStats();
        runCode();
        showToast("Code formatted");
    } catch (e) {
        showToast("Formatting error: " + e.message);
    }
}

// CDNs
function parseCDNUrls(str) {
    if (!str) return [];
    return str.split(/[\n,]+/)
        .map(u => u.trim())
        .filter(u => u.length > 0 && (u.startsWith("http://") || u.startsWith("https://")));
}

function renderCDNPresetGrid() {
    const grid = document.getElementById("preset-grid");
    if (!grid || !cdnLinksInput) return;
    grid.innerHTML = "";

    const activeList = parseCDNUrls(cdnLinksInput.value);

    POPULAR_CDNS.forEach(preset => {
        const isActive = activeList.includes(preset.url);

        const card = document.createElement("div");
        card.className = `preset-card ${isActive ? "active" : ""}`;
        card.setAttribute("role", "button");
        card.setAttribute("tabindex", "0");
        card.innerHTML = `
            <span class="preset-name">${preset.name}</span>
            <span class="preset-toggle-badge">${isActive ? '<i class="fa-solid fa-check"></i> Added' : '+ Add'}</span>
        `;

        card.addEventListener("click", () => {
            toggleCDNPreset(preset.url);
        });
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggleCDNPreset(preset.url);
            }
        });

        grid.appendChild(card);
    });

    renderActiveCDNList();
    updateCDNBadge();
}

function renderActiveCDNList() {
    const listEl = document.getElementById("active-cdn-list");
    const countEl = document.getElementById("active-cdn-count");
    if (!listEl || !countEl || !cdnLinksInput) return;

    const activeList = parseCDNUrls(cdnLinksInput.value);

    countEl.textContent = `${activeList.length} ${activeList.length === 1 ? "library" : "libraries"}`;

    if (activeList.length === 0) {
        listEl.innerHTML = `<div class="empty-state-text">No external libraries added.</div>`;
        return;
    }

    listEl.innerHTML = "";
    activeList.forEach((url, idx) => {
        const matched = POPULAR_CDNS.find(p => p.url === url);
        const name = matched ? matched.name : (url.split("/").pop().split("?")[0] || "Custom");
        const isCSS = isCSSResource(url);

        const item = document.createElement("div");
        item.className = "active-cdn-item";
        item.innerHTML = `
            <div class="active-cdn-info">
                <span class="active-cdn-badge ${isCSS ? "badge-css" : "badge-js"}">${isCSS ? "CSS" : "JS"}</span>
                <span class="active-cdn-name">${name}</span>
                <span class="cdn-url-text" title="${url}">${url}</span>
            </div>
            <button class="remove-cdn-btn" data-index="${idx}" title="Remove library">&times;</button>
        `;

        item.querySelector(".remove-cdn-btn").addEventListener("click", () => {
            removeCDNByIndex(idx);
        });

        listEl.appendChild(item);
    });
}

function toggleCDNPreset(url) {
    if (!cdnLinksInput) return;
    let list = parseCDNUrls(cdnLinksInput.value);
    if (list.includes(url)) {
        list = list.filter(u => u !== url);
    } else {
        list.push(url);
    }
    cdnLinksInput.value = list.join(", ");
    renderCDNPresetGrid();
}

function removeCDNByIndex(index) {
    if (!cdnLinksInput) return;
    let list = parseCDNUrls(cdnLinksInput.value);
    list.splice(index, 1);
    cdnLinksInput.value = list.join(", ");
    renderCDNPresetGrid();
}

function addCustomCDN() {
    const input = document.getElementById("custom-cdn-input");
    if (!input || !cdnLinksInput) return;
    let url = input.value.trim();

    if (!url) return;
    if (url.startsWith("//")) {
        url = "https:" + url;
    } else if (!url.startsWith("http://") && !url.startsWith("https://")) {
        if (url.includes(".") && !url.includes(" ")) {
            url = "https://" + url;
        } else {
            showToast("Please enter a valid HTTP/HTTPS URL");
            return;
        }
    }

    let list = parseCDNUrls(cdnLinksInput.value);
    if (list.includes(url)) {
        showToast("Library already added");
        return;
    }

    list.push(url);
    cdnLinksInput.value = list.join(", ");
    input.value = "";
    renderCDNPresetGrid();
    showToast("Library added");
}

function updateCDNBadge() {
    if (!cdnCounterBadge || !cdnLinksInput) return;
    const list = parseCDNUrls(cdnLinksInput.value);
    cdnCounterBadge.textContent = list.length;
}

// Export / Download
function buildBundledHTML() {
    const html = htmlEditor.getValue();
    const css = cssEditor.getValue();
    const js = jsEditor.getValue();
    const cdns = parseCDNUrls(cdnLinksInput ? cdnLinksInput.value : "");

    let cdnTags = "";
    cdns.forEach(url => {
        if (isCSSResource(url)) {
            cdnTags += `    <link rel="stylesheet" href="${url}">\n`;
        } else {
            cdnTags += `    <script src="${url}"><\/script>\n`;
        }
    });

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exported Project</title>
${cdnTags}    <style>
${css}
    </style>
</head>
<body>
${html}

    <script>
${js}
    <\/script>
</body>
</html>`;
}

function downloadProjectHTML() {
    const content = buildBundledHTML();
    const blob = new Blob([content], { type: "text/html" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "index.html";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast("Downloaded index.html");
}

function copyBundledCode() {
    const content = buildBundledHTML();
    navigator.clipboard.writeText(content).then(() => {
        showToast("Code copied to clipboard");
    });
}

function openInNewTab() {
    const content = buildBundledHTML();
    const blob = new Blob([content], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank");
}

// ==========================================================================
// Developer Tasks Tool
// ==========================================================================
let devTasks = [];
try {
    const saved = localStorage.getItem("developer_tasks");
    devTasks = saved ? JSON.parse(saved) : [
        { id: "1", text: "Create HTML markup structure", completed: true, createdAt: Date.now() - 3600000 },
        { id: "2", text: "Style with responsive CSS & Flexbox", completed: false, createdAt: Date.now() - 1800000 },
        { id: "3", text: "Add interactive JavaScript functionality", completed: false, createdAt: Date.now() }
    ];
} catch (e) {
    devTasks = [];
}
let currentTaskFilter = "all";

function escapeHTML(str) {
    if (!str) return "";
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function saveDevTasks() {
    try {
        localStorage.setItem("developer_tasks", JSON.stringify(devTasks));
    } catch(e) {}
    renderDevTasks();
}

function addDevTask(text) {
    const clean = text.trim();
    if (!clean) return;
    devTasks.unshift({
        id: Date.now().toString(),
        text: clean,
        completed: false,
        createdAt: Date.now()
    });
    saveDevTasks();
    showToast("Task added");
}

function toggleDevTask(id) {
    const task = devTasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveDevTasks();
    }
}

function deleteDevTask(id) {
    devTasks = devTasks.filter(t => t.id !== id);
    saveDevTasks();
}

function clearCompletedDevTasks() {
    const initialCount = devTasks.length;
    devTasks = devTasks.filter(t => !t.completed);
    if (devTasks.length < initialCount) {
        saveDevTasks();
        showToast("Cleared completed tasks");
    }
}

function renderDevTasks() {
    const listEl = document.getElementById("tasks-list");
    const emptyEl = document.getElementById("tasks-empty-state");
    const badgeEl = document.getElementById("tasks-counter-badge");
    const progressBadge = document.getElementById("task-progress-badge");
    const progressFill = document.getElementById("task-progress-fill");

    const countAll = document.getElementById("count-all-tasks");
    const countActive = document.getElementById("count-active-tasks");
    const countCompleted = document.getElementById("count-completed-tasks");

    const total = devTasks.length;
    const completed = devTasks.filter(t => t.completed).length;
    const active = total - completed;

    if (countAll) countAll.textContent = total;
    if (countActive) countActive.textContent = active;
    if (countCompleted) countCompleted.textContent = completed;

    // Header badge
    if (badgeEl) {
        if (active > 0) {
            badgeEl.style.display = "inline-flex";
            badgeEl.textContent = active;
        } else {
            badgeEl.style.display = "none";
        }
    }

    // Progress
    const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
    if (progressBadge) progressBadge.textContent = `${completed} / ${total} completed (${pct}%)`;
    if (progressFill) progressFill.style.width = `${pct}%`;

    // Filter items
    const filtered = devTasks.filter(t => {
        if (currentTaskFilter === "active") return !t.completed;
        if (currentTaskFilter === "completed") return t.completed;
        return true;
    });

    if (!listEl) return;
    listEl.innerHTML = "";

    if (filtered.length === 0) {
        if (emptyEl) {
            emptyEl.style.display = "flex";
            const emptyP = emptyEl.querySelector("p");
            if (emptyP) {
                emptyP.textContent = currentTaskFilter === "all" 
                    ? "No tasks yet" 
                    : (currentTaskFilter === "active" ? "No active tasks!" : "No completed tasks yet");
            }
        }
    } else {
        if (emptyEl) emptyEl.style.display = "none";
        filtered.forEach(task => {
            const li = document.createElement("li");
            li.className = `task-item ${task.completed ? "completed" : ""}`;
            li.innerHTML = `
                <div class="task-item-left">
                    <button class="task-checkbox" data-task-id="${task.id}" title="${task.completed ? "Mark active" : "Mark done"}">
                        <i class="fa-solid fa-check"></i>
                    </button>
                    <span class="task-title">${escapeHTML(task.text)}</span>
                </div>
                <button class="task-item-delete" data-task-id="${task.id}" title="Delete task">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            `;
            listEl.appendChild(li);
        });
    }
}

// UI Interactions
function initUIInteractions() {
    // Run button
    const runBtn = document.getElementById("run-btn");
    if (runBtn) {
        runBtn.addEventListener("click", triggerRunFeedback);
    }

    // Format button
    document.getElementById("format-btn").addEventListener("click", formatAllCode);

    // Dropdowns
    document.querySelectorAll(".dropdown-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const container = btn.closest(".header-dropdown-container");
            const isOpen = container.classList.contains("open");

            document.querySelectorAll(".header-dropdown-container").forEach(c => {
                c.classList.remove("open");
                c.querySelector(".dropdown-menu").classList.remove("show");
            });

            if (!isOpen) {
                container.classList.add("open");
                container.querySelector(".dropdown-menu").classList.add("show");
            }
        });
    });

    window.addEventListener("click", () => {
        document.querySelectorAll(".header-dropdown-container").forEach(c => {
            c.classList.remove("open");
            const menu = c.querySelector(".dropdown-menu");
            if (menu) menu.classList.remove("show");
        });
    });

    // Templates
    document.querySelectorAll("[data-template]").forEach(btn => {
        btn.addEventListener("click", () => {
            loadTemplate(btn.dataset.template);
        });
    });

    // Themes
    document.querySelectorAll(".theme-option").forEach(btn => {
        btn.addEventListener("click", () => {
            setEditorTheme(btn.dataset.theme);
        });
    });

    // Modals
    let initialCdnState = "";
    document.getElementById("open-cdn-btn").addEventListener("click", () => {
        initialCdnState = cdnLinksInput ? cdnLinksInput.value : "";
        renderCDNPresetGrid();
        openModal(cdnModal);
    });

    revertAndCloseCdnModal = () => {
        if (cdnLinksInput) cdnLinksInput.value = initialCdnState;
        renderCDNPresetGrid();
        updateCDNBadge();
        closeModal(cdnModal);
    };

    document.getElementById("close-modal").addEventListener("click", revertAndCloseCdnModal);
    document.getElementById("cancel-cdn-btn").addEventListener("click", revertAndCloseCdnModal);
    document.getElementById("save-cdn-btn").addEventListener("click", () => {
        closeModal(cdnModal);
        updateCDNBadge();
        runCode();
        const count = parseCDNUrls(cdnLinksInput ? cdnLinksInput.value : "").length;
        showToast(count > 0 ? `Applied ${count} ${count === 1 ? "library" : "libraries"}` : "Libraries updated");
    });

    if (cdnLinksInput) {
        cdnLinksInput.addEventListener("input", () => {
            renderCDNPresetGrid();
            updateCDNBadge();
        });
    }

    document.getElementById("add-custom-cdn-btn").addEventListener("click", addCustomCDN);
    document.getElementById("custom-cdn-input").addEventListener("keydown", (e) => {
        if (e.key === "Enter") addCustomCDN();
    });

    document.getElementById("shortcuts-btn").addEventListener("click", () => openModal(shortcutsModal));
    document.getElementById("close-shortcuts-modal").addEventListener("click", () => closeModal(shortcutsModal));

    // Tasks Modal & Management
    const tasksBtn = document.getElementById("tasks-toggle-btn");
    const tasksModal = document.getElementById("tasks-modal");
    const closeTasksBtn = document.getElementById("close-tasks-modal");
    const newTaskInput = document.getElementById("new-task-input");
    const addTaskBtn = document.getElementById("add-task-btn");
    const clearCompletedBtn = document.getElementById("clear-completed-tasks-btn");

    if (tasksBtn && tasksModal) {
        tasksBtn.addEventListener("click", () => {
            openModal(tasksModal);
            renderDevTasks();
            setTimeout(() => {
                if (newTaskInput) newTaskInput.focus();
            }, 50);
        });
    }

    if (closeTasksBtn && tasksModal) {
        closeTasksBtn.addEventListener("click", () => closeModal(tasksModal));
    }

    if (addTaskBtn && newTaskInput) {
        addTaskBtn.addEventListener("click", () => {
            const val = newTaskInput.value.trim();
            if (val) {
                addDevTask(val);
                newTaskInput.value = "";
                newTaskInput.focus();
            }
        });

        newTaskInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                const val = newTaskInput.value.trim();
                if (val) {
                    addDevTask(val);
                    newTaskInput.value = "";
                }
            }
        });
    }

    if (clearCompletedBtn) {
        clearCompletedBtn.addEventListener("click", clearCompletedDevTasks);
    }

    const tasksListEl = document.getElementById("tasks-list");
    if (tasksListEl) {
        tasksListEl.addEventListener("click", (e) => {
            const checkBtn = e.target.closest(".task-checkbox");
            if (checkBtn) {
                const id = checkBtn.dataset.taskId;
                toggleDevTask(id);
                return;
            }
            const delBtn = e.target.closest(".task-item-delete");
            if (delBtn) {
                const id = delBtn.dataset.taskId;
                deleteDevTask(id);
                return;
            }
        });
    }

    document.querySelectorAll(".task-filter-pills .filter-pill").forEach(pill => {
        pill.addEventListener("click", () => {
            document.querySelectorAll(".task-filter-pills .filter-pill").forEach(p => p.classList.remove("active"));
            pill.classList.add("active");
            currentTaskFilter = pill.dataset.taskFilter;
            renderDevTasks();
        });
    });

    document.getElementById("download-btn").addEventListener("click", downloadProjectHTML);
    document.getElementById("copy-bundle-btn").addEventListener("click", copyBundledCode);
    document.getElementById("open-new-tab-btn").addEventListener("click", openInNewTab);

    // Clear all panels
    const clearAllBtn = document.getElementById("clear-all-btn");
    if (clearAllBtn) {
        clearAllBtn.addEventListener("click", () => {
            if (htmlEditor) htmlEditor.setValue("");
            if (cssEditor) cssEditor.setValue("");
            if (jsEditor) jsEditor.setValue("");

            const cdnInput = document.getElementById("cdn-links");
            if (cdnInput) cdnInput.value = "";
            updateCDNBadge();

            try {
                localStorage.removeItem("savedHTML");
                localStorage.removeItem("savedCSS");
                localStorage.removeItem("savedJS");
                localStorage.removeItem("savedCDNs");
            } catch(e) {}

            clearConsole();
            updateLineStats();
            runCode();
            showToast("All panels cleared");
        });
    }

    document.querySelectorAll(".copy-code-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const target = btn.dataset.editor;
            let code = "";
            if (target === "html") code = htmlEditor.getValue();
            if (target === "css") code = cssEditor.getValue();
            if (target === "js") code = jsEditor.getValue();

            navigator.clipboard.writeText(code).then(() => {
                showToast(`${target.toUpperCase()} copied`);
            });
        });
    });

    document.querySelectorAll(".max-toggle-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const targetId = btn.dataset.target;
            const container = document.getElementById(targetId);
            const wasMax = container.classList.contains("maximized");

            document.querySelectorAll(".editor-container.maximized").forEach(c => {
                c.classList.remove("maximized");
                const b = c.querySelector(".max-toggle-btn");
                if (b) {
                    b.querySelector("i").className = "fa-solid fa-expand";
                    b.title = "Maximize";
                }
            });

            if (!wasMax) {
                container.classList.add("maximized");
                btn.querySelector("i").className = "fa-solid fa-compress";
                btn.title = "Restore";
                showToast("Panel maximized (Esc to restore)");
            } else {
                btn.querySelector("i").className = "fa-solid fa-expand";
                btn.title = "Maximize";
            }

            refreshEditors();
        });
    });

    document.querySelectorAll(".collapse-toggle-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const container = document.getElementById(btn.dataset.target);
            container.classList.toggle("collapsed");
            setTimeout(refreshEditors, 50);
        });
    });

    document.getElementById("reload-iframe-btn").addEventListener("click", () => {
        runCode();
        showToast("Preview reloaded");
    });

    // Layout Toggle
    const layoutBtn = document.getElementById("layout-toggle-btn");
    if (layoutBtn) {
        applyLayout(currentLayout);
        layoutBtn.addEventListener("click", () => {
            const nextLayout = currentLayout === "split" ? "stacked" : "split";
            applyLayout(nextLayout);
            showToast(nextLayout === "stacked" ? "Stacked layout (top/bottom)" : "Split layout (side-by-side)");
        });
    }

    // Auto-Run Toggle
    const autorunBtn = document.getElementById("autorun-toggle-btn");
    if (autorunBtn) {
        updateAutoRunUI();
        autorunBtn.addEventListener("click", () => {
            autoRunEnabled = !autoRunEnabled;
            localStorage.setItem("autorun_enabled", autoRunEnabled);
            updateAutoRunUI();
            if (autoRunEnabled) {
                runCode();
                showToast("Auto-run enabled");
            } else {
                showToast("Auto-run paused (Ctrl+Enter to run)");
            }
        });
    }

    document.querySelectorAll(".vp-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".vp-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const width = btn.dataset.width;
            const liveOutput = document.getElementById("output");
            if (liveOutput) {
                liveOutput.className = "";
                if (width === "768px") liveOutput.classList.add("device-tablet");
                else if (width === "375px") liveOutput.classList.add("device-mobile");
            }
        });
    });

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            filterConsole(btn.dataset.filter);
        });
    });

    document.getElementById("clear-console-btn").addEventListener("click", () => clearConsole(true));

    document.getElementById("console-send-btn").addEventListener("click", evaluateConsoleInput);
    consoleInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey) {
            e.preventDefault();
            evaluateConsoleInput();
        } else if (e.key === "ArrowUp") {
            if (replHistory.length > 0 && replHistoryIndex > 0) {
                e.preventDefault();
                replHistoryIndex--;
                consoleInput.value = replHistory[replHistoryIndex];
                setTimeout(() => consoleInput.setSelectionRange(consoleInput.value.length, consoleInput.value.length), 0);
            }
        } else if (e.key === "ArrowDown") {
            if (replHistoryIndex < replHistory.length - 1) {
                e.preventDefault();
                replHistoryIndex++;
                consoleInput.value = replHistory[replHistoryIndex];
                setTimeout(() => consoleInput.setSelectionRange(consoleInput.value.length, consoleInput.value.length), 0);
            } else if (replHistoryIndex === replHistory.length - 1) {
                e.preventDefault();
                replHistoryIndex = replHistory.length;
                consoleInput.value = "";
            }
        }
    });

    // Shortcuts
    window.addEventListener("keydown", (e) => {
        const key = e.key ? e.key.toLowerCase() : "";
        const code = e.code || "";

        // 1. Run and refresh preview: Ctrl + Enter
        if ((e.ctrlKey || e.metaKey) && (e.key === "Enter" || code === "Enter" || code === "NumpadEnter")) {
            e.preventDefault();
            triggerRunFeedback();
            return;
        }

        // 2. Save project: Ctrl + S
        if ((e.ctrlKey || e.metaKey) && (key === "s" || code === "KeyS")) {
            e.preventDefault();
            saveProject();
            return;
        }

        // 3. Format all code: Alt + Shift + F (or Shift + Alt + F, or Ctrl + Shift + F)
        if (((e.altKey && e.shiftKey) || ((e.ctrlKey || e.metaKey) && e.shiftKey)) && (key === "f" || code === "KeyF")) {
            e.preventDefault();
            formatAllCode();
            return;
        }

        // 4. Clear console: Alt + C
        if (e.altKey && !e.ctrlKey && !e.metaKey && (key === "c" || code === "KeyC")) {
            e.preventDefault();
            clearConsole(true);
            return;
        }

        // 5. Close dialog: Esc
        if (e.key === "Escape" || code === "Escape") {
            if (closeAllDialogs()) {
                e.preventDefault();
            }
            return;
        }
    });

    [cdnModal, shortcutsModal].forEach(modal => {
        const backdrop = modal ? modal.querySelector(".modal-backdrop") : null;
        if (backdrop) {
            backdrop.addEventListener("click", () => {
                if (modal === cdnModal && typeof revertAndCloseCdnModal === "function") {
                    revertAndCloseCdnModal();
                } else {
                    closeModal(modal);
                }
            });
        }
    });
}

function refreshEditors() {
    if (htmlEditor && cssEditor && jsEditor) {
        htmlEditor.refresh();
        cssEditor.refresh();
        jsEditor.refresh();
    }
}

function setEditorTheme(theme) {
    if (htmlEditor && cssEditor && jsEditor) {
        htmlEditor.setOption("theme", theme);
        cssEditor.setOption("theme", theme);
        jsEditor.setOption("theme", theme);
        localStorage.setItem("editor_theme", theme);

        const isLight = theme === "eclipse";
        document.documentElement.setAttribute("data-app-theme", isLight ? "light" : "dark");
        document.body.setAttribute("data-app-theme", isLight ? "light" : "dark");

        document.querySelectorAll(".theme-option").forEach(btn => {
            btn.classList.toggle("active", btn.dataset.theme === theme);
        });

        showToast(isLight ? "Light theme applied" : `Theme set to ${theme}`);
    }
}

function loadTemplate(templateKey) {
    const tpl = STARTER_TEMPLATES[templateKey];
    if (!tpl) return;

    htmlEditor.setValue(tpl.html);
    cssEditor.setValue(tpl.css);
    jsEditor.setValue(tpl.js);

    runCode();
    const names = {
        todo: "Task Board",
        particles: "Particle Matrix",
        card3d: "3D Tilt Card",
        blank: "Blank template"
    };
    showToast(`Loaded ${names[templateKey] || templateKey}`);
}

function openModal(modal) {
    modal.style.display = "flex";
}

function closeModal(modal) {
    modal.style.display = "none";
}

function closeAllDialogs() {
    let closed = false;
    const maxed = document.querySelectorAll(".editor-container.maximized");
    if (maxed.length > 0) {
        maxed.forEach(c => {
            c.classList.remove("maximized");
            const b = c.querySelector(".max-toggle-btn");
            if (b) {
                b.querySelector("i").className = "fa-solid fa-expand";
                b.title = "Maximize";
            }
        });
        refreshEditors();
        closed = true;
    }
    if (shortcutsModal && shortcutsModal.style.display === "flex") {
        closeModal(shortcutsModal);
        closed = true;
    }
    if (cdnModal && cdnModal.style.display === "flex") {
        if (typeof revertAndCloseCdnModal === "function") {
            revertAndCloseCdnModal();
        } else {
            closeModal(cdnModal);
        }
        closed = true;
    }
    document.querySelectorAll(".modal").forEach(modal => {
        if (modal.style.display === "flex") {
            closeModal(modal);
            closed = true;
        }
    });
    document.querySelectorAll(".header-dropdown-container .dropdown-menu.show").forEach(menu => {
        menu.classList.remove("show");
        closed = true;
    });
    return closed;
}

function showToast(message) {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<i class="fa-solid fa-check"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transition = "opacity 0.2s";
        setTimeout(() => toast.remove(), 200);
    }, 2000);
}

window.printToConsole = function(message, type = 'log') {
    appendConsoleMessage(type, message);
};

// Ready
function initApp() {
    initEditors();
    initSplitter();
    initUIInteractions();

    const cdnInput = document.getElementById("cdn-links");
    const leftPanel = document.getElementById("left-panel");
    const rightPanel = document.getElementById("right-panel");

    if (leftPanel) {
        leftPanel.style.height = "";
        leftPanel.style.width = "";
    }
    if (rightPanel) {
        rightPanel.style.height = "";
        rightPanel.style.width = "";
    }

    // Always start with a completely blank page on opening the web app
    htmlEditor.setValue("");
    cssEditor.setValue("");
    jsEditor.setValue("");
    if (cdnInput) cdnInput.value = "";

    updateLineStats();
    updateCDNBadge();
    renderDevTasks();
    applyLayout("split");
    updateAutoRunUI();
    initDiagnostics();
    runCode();
    runDiagnostics();
}

window.addEventListener("resize", () => {
    refreshEditors();
});

if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", initApp);
} else {
    initApp();
}