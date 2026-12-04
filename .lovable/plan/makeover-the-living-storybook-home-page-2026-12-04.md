# Makeover: "The Living Storybook" home page

Based on your uploaded brief. A bright, modern Pixar-style storybook look with a moving 3D open book at the top of the home page, and a much simpler home page.

## Adjustments to the brief (so nothing breaks)
- It stays on the site's current setup instead of switching to Next.js and Vercel. Your Hostinger upload, Clubhouse, payments, reader and sign-in keep working unchanged.
- The book list uses your **real books** from Maggie's Bookshelf with their real Amazon links. The brief's example titles (e.g. "Noah's Big Adventure", "Maggie Celebrates America") aren't your books, so they're left out. There's no Apple Books button, because the site has no Apple Books links.
- Characters keep their real roles from your books (Maggie the Yorkie, Matteo, Riley, Artie), not the brief's "Maggie is a girl, Artie is a dog".
- All your games (Pilgrim's Progress, Wonderland, Princess and the Goblin, Sacred Labyrinth, Word Meadow) stay reachable from the new Free Games zone.

## New home page, top to bottom
1. **Slim announcement bar** that visitors can close: "New Release: God's Love for Little Hearts — Order on Amazon →". It replaces the 5-slide rotating banner and the row of game buttons.
2. **Simple menu**: Books, Free Games, Read Free, Coloring Pages, About, plus a Shop Books button. Clubhouse and Account stay.
3. **3D hero**: a glowing open storybook floating on the right. A golden cross, a little Noah's Ark, stars and a friendly robot rise from its pages. It tilts toward the mouse or a tilting phone and opens wider as you scroll. The headline, subheadline and two buttons from the brief sit on the left: "Explore the Books" and "Play Free Games". Older phones show a still picture instead.
4. **Book library** with tabs: All, Bible & Faith, Maggie's AI Adventures, Holiday & History. Cards tilt like real hardcovers. Clicking one opens a pop-up with the description, ages, a sample page, Buy on Amazon and View Details.
5. **Meet the Characters**: four playful cards linking to the Matteo, Riley and Artie pages.
6. **Play & Read Free zone**: three bright cards for Free Games, Read Free Stories and Coloring Pages.
7. **Free coloring pages sign-up**: your existing email form, restyled (still saves to email.csv).
8. **Clean black footer** with Books, Games, Write to Maggie and social links.

Videos, Activities, Write to Maggie, Giveaway, Projects and Blog leave the home page, but nothing is deleted. Each stays reachable from the menu or footer.

## Colors and fonts
Cream #FFFDF9, sky blue #E0F2FE, golden yellow #FBBF24 and navy text #1E293B, with Fredoka headings and Nunito body (already in use).

## Technical details
- Vite + React 18 + HashRouter stay; Hostinger rules and the verify script stay intact.
- Add three, @react-three/fiber@^8.18, @react-three/drei@^9.122 and framer-motion. Lazy-load the 3D hero (React.lazy) so it doesn't slow the first paint. Fallback image when WebGL is unavailable, on low-power devices or with reduced motion.
- Scene: procedural book, cross, ark, stars and robot in `src/components/hero3d/`, with a slot for swapping in Maggie/Artie GLB models later. Local Lightformer environment, no CDN HDR. A `data-scene-ready` attribute for checking.
- New: `AnnouncementBar.tsx`, `Hero3D.tsx`, `BookLibrary.tsx` (category added to `booksData`), `Characters.tsx`, `FreeZone.tsx`. `Index.tsx` is reordered; the old sections stay as files.
- Update tokens in index.css and tailwind.config.ts, and the design memory.
- Check with screenshots on desktop and phone. Feel and frame rate can't be checked here (no GPU in the test browser).

## Open choice
- Which old home sections (Videos, Activities, Write to Maggie, Giveaway, Projects) get their own menu entry versus a footer link. Default: Videos and Activities in the menu, the rest in the footer.
