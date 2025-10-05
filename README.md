# Three.js Vite App

A simple Three.js scene with a rotating cube built with Vite and TypeScript. This project demonstrates two implementations of the same scene:

1. **Vanilla Three.js** - Traditional imperative approach
2. **React Three Fiber** - Declarative React approach

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The app will open in your browser at `http://localhost:3000`.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Switching Between Implementations

Open `src/main.ts` and comment/uncomment the desired implementation:

```typescript
// Option 1: Vanilla Three.js (currently active)
import { initVanillaScene } from "./SceneWithVanilla";
initVanillaScene();

// Option 2: React Three Fiber (commented out)
// import { createRoot } from "react-dom/client";
// import { SceneWithR3F } from "./SceneWithR3F";
// const root = createRoot(document.getElementById("app")!);
// root.render(<SceneWithR3F />);
```

**To switch to React Three Fiber:**

- Comment out the Vanilla Three.js section
- Uncomment the React Three Fiber section

## Features

- ⚡️ Vite for fast development
- 📦 TypeScript for type safety
- 🎨 Three.js for 3D graphics
- ⚛️ React Three Fiber for declarative 3D
- 🎲 Animated rotating cube in the center
- 🔄 Easy switching between implementations

## Project Structure

```
├── src/
│   ├── main.ts            # Entry point with implementation switcher
│   ├── SceneWithVanilla.ts  # Vanilla Three.js implementation
│   ├── SceneWithR3F.tsx     # React Three Fiber implementation
│   └── style.css            # Global styles
├── index.html             # HTML entry point
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript configuration
└── vite.config.ts         # Vite configuration
```

## Comparison

### Vanilla Three.js (`SceneWithVanilla.ts`)

- Imperative approach
- Direct manipulation of Three.js objects
- Manual lifecycle management
- Traditional requestAnimationFrame loop

### React Three Fiber (`SceneWithR3F.tsx`)

- Declarative approach
- React components for Three.js objects
- Automatic lifecycle management
- Built-in render loop and performance optimizations
