# ⚡ Interactive React Counter App

A premium, highly polished, and responsive React counter application built with Vite. It features a modern glassmorphism design, smooth interactive animations, and structural component design.

## ✨ Features

- **Increment / Decrement / Reset**: Fully functional counter controls.
- **State Management**: Uses React's `useState` hook for local state management and tracks session-high count (`maxReached`).
- **Interactive Progress Ring**: The circular progress ring dynamically adjusts its conic-gradient progress relative to the defined limit.
- **Visual Feedback & Micro-Animations**:
  - Soft background drift animations.
  - Directional "bump" animations (up/down) when the counter changes.
  - Interactive hover transitions on buttons and the card surface.
- **Conditional Rendering**:
  - The **Decrease** button is automatically disabled when the count is `0`.
  - A slide-in warning banner (`role="alert"`) is rendered dynamically once the count exceeds the recommended limit.
- **Accessibility & SEO**: Semantic HTML, screen-reader friendly attributes (`aria-label`, `aria-live`, `role="status"`), and search-engine optimized metadata.

---

## 🏗️ Project Architecture & Components

The application is modularized into dedicated functional components:

```mermaid
graph TD
    App --> Counter
    Counter --> CounterDisplay
    Counter --> CounterControls
    Counter --> WarningMessage
```

* **[App.jsx](file:///src/App.jsx)**: The root layout shell.
* **[Counter.jsx](file:///src/components/Counter.jsx)**: The main orchestrator. Owns state (`count`, `maxReached`) and passes state/callbacks down to children.
* **[CounterDisplay.jsx](file:///src/components/CounterDisplay.jsx)**: Renders the circular progress ring and handles numerical bump animations.
* **[CounterControls.jsx](file:///src/components/CounterControls.jsx)**: Contains the interactive controls (Increase, Decrease, Reset) with accessibility attributes.
* **[WarningMessage.jsx](file:///src/components/WarningMessage.jsx)**: Renders the slide-in alert banner if the count exceeds the recommended limit.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed.

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Build the application for production:
   ```bash
   npm run build
   ```

4. Lint the source code:
   ```bash
   npm run lint
   ```
