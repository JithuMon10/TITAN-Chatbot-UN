# 🤖 TITAN-Chatbot-UN

[![Electron](https://img.shields.io/badge/Electron-40.x-47848F?style=flat-square&logo=electron&logoColor=white)](https://www.electronjs.org/)
[![Platform](https://img.shields.io/badge/Platform-Windows%20x64-0078D6?style=flat-square&logo=windows&logoColor=white)](https://github.com/JithuMon10/TITAN-Chatbot-UN)
[![License: MIT](https://img.shields.io/badge/License-MIT-76b900?style=flat-square)](./LICENSE)

**TITAN-Chatbot-UN** is a desktop AI chat application built with **Electron**, featuring a cyber-terminal interface designed for direct technical interaction, code generation, and local LLM integration—packaged as a portable Windows `.exe`.

---

## ✨ Features

- **Cyber-Terminal UI**: Dark, high-contrast desktop interface built with custom HTML/CSS (`index.html`, `styles.css`).
- **Local LLM Ready**: Designed for direct, unfiltered technical workflows under operator control.
- **Secure IPC Bridge**: Uses Electron `preload.js` context isolation between `main.js` and `renderer.js`.
- **Portable Windows Build**: Packages into a standalone `.exe` via `electron-builder`.

---

## 📂 Project Structure

```text
TITAN-Chatbot-UN/
├── index.html      # Application UI shell
├── styles.css      # Cyber-terminal styling
├── main.js         # Electron main process
├── preload.js      # Context-isolated IPC preload script
├── renderer.js     # Frontend chat & interaction logic
└── package.json    # Dependencies & electron-builder config
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)

### Run Locally
```bash
git clone https://github.com/JithuMon10/TITAN-Chatbot-UN.git
cd TITAN-Chatbot-UN
npm install
npm start
```

### Build Portable Windows Executable
```bash
npm run build
```
The output portable binary is generated in `dist/`.

---

## 📄 License

Licensed under the [MIT License](./LICENSE).
