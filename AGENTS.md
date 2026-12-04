
## Home page
- Home sections live in `src/components/home/`; the 3D hero scene (`src/components/hero3d/StorybookScene.tsx`) is lazy-loaded with a still-image fallback for no-WebGL/reduced-motion/low-power devices — keeps first paint fast. Uses three@0.160 + fiber v8 + drei v9 (React 18).
- Book categories and detail routes for the home library are mapped by book id in `BookLibrary.tsx`; add new books there too.
