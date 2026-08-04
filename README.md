# ▸ md Editor
[![GitHub stars](https://img.shields.io/github/stars/kurtwp/template-generator-2d?style=flat-square&color=gold)](https://github.com/kurtwp/template-generator-2d/stargazers)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)](https://github.com/kurtwp/template-generator-2d/pulls)

A lightweight, Markdown editor with live preview, modular architecture, and a focused writing experience.<br>


![Preview Placeholder](markdown1.png)

## ✨ Core Features
- **Live Preview**: Real-time rendering as you type using `marked.js` with debounced performance optimization.
- **Split View & Toggles**: Switch between Editor, Preview, and Split views seamlessly.
- **Modular Architecture**: Built with modern ES Modules for scalability (State, UI, Physics, Interactions).
- **Find & Replace**: Built-in search utility with regex and replace-all capabilities (accessible via toolbar or `Ctrl+F`).
- **Toolbar Shortcuts**: Quick commands for headers, bold, italics, lists, tables, images, and code fences.
- **Font & Theme Controls**: Adjustable editor font sizes and persistent Light/Dark themes.
- **Auto-Save & Exports**: Automatic persistence to `localStorage` and timestamped file exports to prevent data loss.
- **Statistics**: Word count, line count, read-time estimates, and cursor position tracking.

## 🛠️ Tech Stack
- **Languages**: HTML5, CSS3, JavaScript (ES6+ Modules)
- **Engine**: `marked.js` (Markdown parsing)
- **Architecture**: Modular Component-based UI

## 🏁 Getting Started

### Prerequisites
- A modern web browser.
- Node.js or Python for a local web server.

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/kurtwp/markdown.git
   ```
2. Navigate to the project directory:
   ```bash
   cd markdown
   ```
3. Install dependencies (optional):
   ```bash
   npm install
   ```

### Usage
The app uses ES Modules, so it should be served from a local web server.

```bash
# Start the built-in project server
npm start
```

Then open `http://localhost:4173` in your browser.

If you prefer Python:

```bash
python3 -m http.server 4173
```

## 🧪 Scripts
- `npm start` — start a local server at `http://localhost:4173`
- `npm run lint` — check JavaScript syntax in `src/`
- `npm test` — run the lint script

## 📁 Project Structure
```text
/
├── index.html       # Main application entry
├── src/
│   ├── main.js      # Bootstrapper
│   ├── state.js     # Shared application state
│   ├── ui/          # UI Component modules
│   ├── physics/     # (Upcoming) Physics engine
│   └── interactions/# (Upcoming) Event mechanics
└── README.md        # Professional documentation
```

## 🤝 Contribution
- Submit PRs for improvements.

## 📜 License
This project is licensed for free non-commercial use under the terms of the
LICENSE file. If you want to use this software in a commercial product or
service, please contact the author to discuss a commercial license.

---
## 📫 Contact

**Kurt** - [@kurtwp](https://github.com/kurtwp)

Project Link: [Markdown Editor](https://pasewaldt.com/markdown)

> [!TIP]
> Use `Ctrl+S` to quickly download your document as a `.md` file!
