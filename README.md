# CodeSync — Live In-Browser Code Playground

<div align="center">

![CodeSync Banner](https://img.shields.io/badge/CodeSync-Live%20Code%20Editor-2563eb?style=for-the-badge&logo=visualstudiocode&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

A sleek, high-performance in-browser web development playground featuring real-time preview, multi-pane editing, responsive layout engines, an interactive JavaScript console REPL, external CDN library management, and instant export tools.

</div>

---

## ✨ Features

- **⚡ Real-Time Live Preview**: Instant execution with auto-run debouncing and realistic browser URL bar controls.
- **🚨 Live Syntax Error Badges & Diagnostics**:
  - Real-time diagnostic parser detecting unclosed brackets, missing quotes, unclosed HTML tags, and CSS syntax flaws.
  - Animated pulsing red and amber indicator dots on CodeMirror line gutters.
  - Interactive glassmorphic floating tooltips displaying line, column, and exact error message on hover.
  - Header status badges with click-to-jump navigation and line flash focus.
  - Clickable Console error buttons allowing instantaneous navigation to runtime error lines.
- **📐 Dual Dynamic Layouts**:
  - **Split View**: Side-by-side three-editor stack next to the live output and console with horizontal drag resizing.
  - **Stacked View**: Top row of editors and bottom live preview with fluid vertical drag resizing.
- **✅ Integrated Developer Tasks Tool**:
  - Persistent checklist for coding goals, bug fixes, and feature objectives.
  - Active task count badge right in the header navigation.
  - Completion progress tracking with visual percentage and progress bar.
  - Status filters (All, Active, Done) and quick clear tools with LocalStorage persistence.
- **💻 Integrated JavaScript Console REPL**:
  - Live console message capture (`console.log`, `console.warn`, `console.error`, `console.info`, `console.table`).
  - Interactive expression evaluation (`> liveOutput.eval()`).
  - Log filtering by category (All, Errors, Warnings, Logs).
  - Terminal command history navigation via <kbd>↑</kbd> and <kbd>↓</kbd> arrow keys.
- **📱 Responsive Viewport Switcher**:
  - **Desktop**: Full responsive width.
  - **Tablet**: Fixed 768px frame with backdrop shadowing.
  - **Mobile**: Fixed 375px frame.
- **🎨 Modern Themes**:
  - Monokai (Default Dark)
  - Dracula
  - Material Ocean
  - Nord
  - Eclipse (High-Contrast Clean Light Mode)
- **🚀 Prebuilt Showcase Templates**:
  - **Task Board**: Interactive task board with state management and animations.
  - **Particle Matrix**: 60fps canvas physics simulation with interactive cursor forces.
  - **3D Tilt Card**: Glassmorphism holographic UI card with dynamic 3D perspective tilt.
  - **Blank File**: Clean empty canvas for rapid prototyping.
- **📦 External Libraries Manager**: Quick CDN addition for popular libraries (Tailwind, Bootstrap, FontAwesome, Animate.css, Chart.js, Confetti, jQuery, Lodash) or custom URLs.
- **💾 Export & Save**:
  - Download bundled standalone single `.html` file.
  - Copy full source bundle to clipboard.
  - Launch full-page preview in a new browser tab.
  - LocalStorage persistence for drafts and user preferences.

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action | Description |
| :--- | :--- | :--- |
| <kbd>Ctrl</kbd> + <kbd>Enter</kbd> | **Run Code** | Executes source code and refreshes live preview |
| <kbd>Ctrl</kbd> + <kbd>S</kbd> | **Save Project** | Saves editor content to local browser storage |
| <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd> | **Format Code** | Auto-formats HTML, CSS, and JS using `js-beautify` |
| <kbd>Alt</kbd> + <kbd>C</kbd> | **Clear Console** | Wipes all console logs and resets history buffer |
| <kbd>Esc</kbd> | **Close Dialogs** | Closes open modals, dropdown menus, and overlays |

---

## 🛠️ Tech Stack

- **Markup & Styling**: Pure HTML5, Semantic CSS3 (CSS Variables, Flexbox, Glassmorphism design tokens).
- **Editor Engine**: [CodeMirror 5](https://codemirror.net/5/) with custom syntax highlighting, active line highlight, bracket matching, and auto-closing tags.
- **Code Formatter**: [js-beautify](https://github.com/beautifier/js-beautify) with smart indentation.
- **Icons & Typography**: [FontAwesome 6](https://fontawesome.com/), Inter & Fira Code fonts.
- **Zero Build Step**: No `npm install`, Webpack, or Vite required. Runs directly in any modern web browser.

---

## 🚀 Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/kirtanpatidar7/code-sync-.git
cd code-sync-
```

### 2. Run Locally
Open `index.html` directly in your browser:
```bash
# On Windows
start index.html

# On macOS
open index.html

# On Linux
xdg-open index.html
```

Or serve with any static server:
```bash
# Using Python
python -m http.server 3000

# Using Node.js
npx serve .
```

Then visit `http://localhost:3000` in your browser.

---

## 📂 Project Structure

```
├── index.html       # Semantic layout, toolbar, editor containers, modals
├── index.css        # Responsive stylesheet, themes, layout engines, animations
├── index.js         # Editor initialization, live runner, REPL, splitters, templates
└── README.md        # Documentation and guide
```

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
