# Books by Maggie — Storybook Redesign Rulebook

Status: Norman approved Enchanted pop-up storybook with a Big playful entrance. Implemented with real cover artwork, dimensional character cutouts, Skip/Replay and dedicated destination pages.

## 1. Color palette

| Role | Specification |
| --- | --- |
| Primary background | Warm cream / soft parchment `#FDFBF7` |
| Elevated card surface | Soft white `#FFFFFF` |
| Warm borders | Sand `#EAE3D5` |
| Primary text | Deep warm espresso `#2C221E` |
| Muted text | Warm taupe `#6B5E57` |
| Primary accent | Golden honey / marigold `#E08E36` |
| Secondary accents | Sky `#5B9AA0` and sage `#6B8E78` |

Define colors, shadows and gradients centrally as semantic theme tokens. Honey with white small text does not meet normal-text contrast requirements: preserve honey as the brand accent, and use a contrast-tested darker honey button token for white button labels. Balance parchment with sky, sage, white and book artwork rather than a uniformly brown page.

## 2. Typography

- Proposed display face: Lora, warm and book-like.
- Proposed body and controls: Nunito Sans, approachable and readable.
- Stable, responsive type sizes; no negative tracking or viewport-scaled text.
- Clear book titles and comfortable parent-facing descriptions.

## 3. Components and depth

- Repeated book cards: 16–24px corners, as requested in the supplied brief.
- Clear pill-shaped primary actions and existing accessible control components.
- Warm shadow token: `0 10px 30px -10px rgba(44, 34, 30, 0.08)`.
- Full-width or unframed sections, not cards nested inside cards.
- Real covers, sample pages and the official Maggie portrait; no invented testimonials, ratings or book details.
- Subtle paper texture, tactile covers and meaningful movement. No decorative glowing blobs.

## 4. Recommended opening

An enchanted pop-up storybook, using actual cover artwork as dimensional books. Keep the scene full-width and integrated into the opening rather than confined to a decorative preview card. Books remain the primary destination; free reading is the secondary action. Buttons stay usable while the 3D scene loads.

Selected opening: a short, skippable entrance with page turns and character reveals, followed by easy-to-find book buttons. Keep navigation and book actions available throughout; offer replay without forcing returning visitors to watch again. Use existing character artwork as dimensional paper cutouts rather than inventing replacement mascots.

## 5. Cleaner website structure

- **Home:** immersive opening, concise trust strip using verified facts, selected books, character introduction, genuine reviews and the coloring-page email offer.
- **Books:** complete Maggie’s Bookshelf, existing Amazon links, details pages and sample previews.
- **Games:** clearly named destinations for all existing games, with existing external links preserved.
- **Free Downloads:** coloring pages, puzzles and activities; distinguish downloads from free online reading.
- **Characters:** Maggie, Matteo, Riley and Artie, linking to their existing stories and pages.
- **Maggie’s Clubhouse:** existing membership offer and member library; use the tagline only when appropriate.
- **Videos:** existing videos page.
- **Parents & Teachers / About / Contact:** useful existing information and contact options without crowding Home.
- **Free Stories:** retain the existing online library and reader.

Keep the main menu concise; group secondary destinations into an accessible More menu. Preserve current URLs and make every new page start at the top. New external links open in a new tab.

## 6. Interaction and accessibility

- Click, touch and keyboard access to major destinations; hover is never required.
- Gentle card lifts, page turns and character reveals, depending on the selected direction.
- Reduced-motion mode uses a stable illustrated opening; lightweight devices receive a useful image fallback.
- No autoplay sound, forced opening sequence or content hidden until animation ends.
- Sample previews use existing real pages with readable controls on phones and computers.
- Keep the next section visibly discoverable below the opening on phone and desktop.

## 7. Preservation and validation

- Do not delete or replace uploaded books, pages or stored files.
- Preserve membership pricing, access, payments, admin controls, narration and newsletter email capture.
- Preserve Hostinger-compatible routing, asset paths, loading fallback and required deployment verification.
- Load 3D only where needed; use locally available lighting and validated assets.
- Before delivery, check desktop and phone layouts, scene rendering and interaction, new navigation, real sample previews and existing user-facing flows touched by the redesign.
- Do not claim real-device frame rate or sound has been verified in the sandbox.