# House

3D house builder web app with architectural design brief constraints.

Built with React, TypeScript, Vite, and React Three Fiber (Three.js).

## Features

- Interactive 3D preview of the lot, buildable envelope, and multi-floor house
- Room editor with per-room dimensions, types, and floor assignment
- Design brief constraint validation with pass/fail feedback for every rule
- Colored room patches on each floor, with a legend

## Design brief defaults

The validator enforces these constraints (see `src/constraints.ts`):

- Lot coverage ≤ 40% of lot area
- Floors ≤ 2, total building height ≤ 6.5 m
- Floor height between 2.4 m and 3.2 m
- Minimum setbacks: front 5 m, rear 3 m, sides 2 m each (house centered left/right)
- Minimum room dimensions: 2 m per side
- Minimum room areas: living 16 m², bedroom 9 m², bathroom 4.5 m², kitchen 6 m², other 4 m²
- Per-floor total room area ≤ house footprint area

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
