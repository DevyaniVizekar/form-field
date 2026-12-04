# TheWebVale — Ivory Bouclé Armchair

A React + Vite + Three.js website with a real downloadable GLB asset and interactive 3D viewer.

## Requirements
- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm

## Run on Windows
1. Extract `thewebvale-react-final.zip` to a normal folder (do not open the ZIP as a VS Code text file).
2. In VS Code choose **File → Open Folder** and select the extracted `thewebvale-react-final` folder.
3. Open **Terminal → New Terminal**.
4. Run:
   ```bash
   npm install
   npm run dev
   ```
5. Open the local URL Vite prints (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Download button
The website's **Download 3D model** button downloads:
`public/models/ivory-boucle-armchair.glb`

The GLB contains chair geometry and PBR material data. It is a procedural 3D approximation guided by the six supplied reference images; exact physical dimensions were not supplied, so proportions are estimated. Review and refine the model if exact manufacturing-grade dimensions/topology are required.

## Viewer controls
- Drag: rotate/orbit
- Mouse wheel: zoom
- Rotation button: toggle automatic rotation
- Sparkle button: reset camera view

## Project structure
- `src/main.jsx` — React app and Three.js viewer
- `src/style.css` — responsive aesthetic styling
- `public/models/` — GLB and fabric texture
- `public/references/` — supplied reference views
