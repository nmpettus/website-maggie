# Books by Maggie — Enchanted Pop-up Storybook

## Your chosen direction

A warm, illustrated world with parchment, honey, sky and sage; real books rise from an interactive 3D storybook. A **big, playful entrance** turns the pages and reveals Maggie and her friends, then settles into an easy-to-use home page. Books remain the main attraction.

This is a fresh interpretation of your guide—not a return to the earlier generic floating-book makeover. Your current website stays unchanged until you approve.

## 1. A memorable opening

- A full-width, unframed storybook scene with tactile paper, real cover artwork, warm light and dimensional cutout portraits of your existing characters.
- A short entrance, approximately 4–6 seconds: the book opens, pages turn and characters appear. **Skip** is available immediately; **Replay** is available afterward. Returning visitors are not forced to watch again.
- Gentle movement responds to a mouse; touch and keyboard visitors get equally clear controls. No autoplay sound.
- **Books by Maggie** is prominent, with **Explore the Books** as the main action and **Read Free Stories** as the secondary action. Both remain available while the scene loads or animates.
- Keep a glimpse of the next section visible on phones and computers. Reduced-motion settings and unavailable 3D receive a composed illustrated alternative, not a blank screen.

## 2. A cleaner home page

1. Concise navigation and the animated opening.
2. A compact strip of verified family-reading information—no invented ratings or review counts.
3. Selected real books, prioritizing the latest titles alongside Creation, Noah's Ark, Jonah and God's Love. Each has its cover, brief description, Amazon link where available and a real preview where supplied.
4. Meet Maggie and friends, linking to the full Characters page.
5. Genuine existing reader reviews, if available.
6. The free coloring-page email offer and a clear footer.

Move the long activities, games, videos, projects and contact sections to appropriate destinations. Keep all game names easily discoverable through a compact, always-visible game-link row rather than stacking announcement banners.

## 3. Separate destinations

| Destination | What visitors find |
| --- | --- |
| **Books** | The complete Maggie's Bookshelf, existing purchase links and details pages; reusable sample-page previews using actual pages. |
| **Games** | Pilgrim's Progress, Wonderland, Princess and the Goblin, Sacred Labyrinth, Word Meadow and existing activities/games; preserve each current play link and any limited-time wording. |
| **Free Downloads** | Coloring pages, mazes, puzzles and current free downloadable resources, clearly distinguished from paid downloads. |
| **Characters** | Maggie, Matteo, Riley and Artie with their existing artwork and descriptions, connected to their books and adventures. |
| **Maggie's Clubhouse** | The existing membership offer and member library, presented consistently; the tagline appears only where useful. |
| **Videos** | The existing video collection in the new visual style. |
| **Free Stories** | The existing free online library and reading experience. |
| **Parents & Teachers / About / Contact** | Existing supporting information, author story, projects and ways to write to Maggie. |

Main navigation: **Books, Games, Free Downloads, Characters**, plus a prominent **Maggie's Clubhouse** action. An accessible **More** menu holds Videos, Free Stories and supporting pages. Preserve Account, Sign In and authorized Admin access.

Existing URLs continue to work. Every destination opens at the top, and external games and Amazon pages open in a new tab. Preserve old home-section links by forwarding them to their new destinations where needed.

## 4. Visual polish

- Follow the saved design guide: Lora headings, Nunito Sans body text, paper texture, tactile book covers, rounded book cards and restrained warm shadows.
- Use honey for primary actions, sky and sage for supporting highlights, and dark readable text. Adjust button shades where needed for contrast.
- Meaningful motion: page turns, character reveals, book lifts and sample-page transitions—not endless bouncing everywhere.
- Show full covers and readable preview pages without awkward cropping. Use actual supplied assets; do not invent character identities, testimonials or missing book information.

## 5. Preserve what already works

- No changes to membership prices, credits, access rules, checkout behavior or current subscriptions; no new free trial.
- No deletion or replacement of uploaded books, manuscripts, page images or protected library files.
- Preserve narration, reader settings, downloads, password controls and admin privileges.
- Keep the existing Hostinger newsletter email capture and `email.csv` logging.
- Keep existing purchase links, book details and legal pages.

## Technical approach

- Keep React 18 and Vite. Use Three.js with React Three Fiber 8 and Drei 9 for the home opening only; lazy-load it so other pages do not pay the 3D loading cost.
- Reuse existing book data, preview controls and page sections; separate presentation from animation timing. Keep frame-by-frame scene values outside React state.
- Centralize semantic colors, shadows and motion choices in the existing theme system. Follow the art pipeline for storybook lighting, textured paper and local environment lighting; avoid runtime third-party lighting downloads.
- Preserve HashRouter, relative Vite base, stable deployment filenames, public asset paths, loading/error fallbacks and the mandatory Hostinger verification script.
- Record the new structural conventions in `AGENTS.md` during implementation.

## Delivery and checks

1. Build the theme and opening first, then create the destination pages and reconnect navigation.
2. Finish with actual cover/sample previews and the shared styling across existing public pages.
3. Check desktop and phone layouts, Skip/Replay, reduced motion, illustrated fallback, scene rendering/movement and all new destination links.
4. Exercise affected member-only flows signed in, confirm existing book access and run relevant existing tests. Do not create paid purchases merely to check styling.
5. Check current error reports and required deployment verification before handing over. Save the work to the connected repository; publishing or uploading to Hostinger remains a separate action.

Real-device animation smoothness cannot be proven in the sandbox; the handoff will say what was checked and how to test the opening on your own phone or computer.