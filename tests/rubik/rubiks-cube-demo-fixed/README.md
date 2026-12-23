# Minimal Rubik's Cube animation demo

A small React + TypeScript + Three.js demo. It uses direct Three.js (not React Three Fiber) to keep the rendering layer simple.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Behaviour

- Starts scrambled.
- Solves by reversing its scramble.
- Scrambles again by reversing that solution.
- Every 90-degree face turn takes 2 seconds.
- No user interaction is required.
- The canvas is transparent and resizes with its container.
- Rendering is paused when the tab is hidden.
- `prefers-reduced-motion` displays a static scrambled cube.

## Important implementation note

This is a prototype to evaluate appearance and runtime cost in isolation. Before integrating it into a production portfolio, verify the cube state transitions and visual orientation in the target browsers. The current component intentionally avoids a full solver: it stores the scramble and reverses it.
