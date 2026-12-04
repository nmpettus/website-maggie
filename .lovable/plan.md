# Makeover: Classic Storybook

The site gets the look of a treasured bedtime Bible storybook. Every page, book, game and the Clubhouse keep working exactly as they do now. Only the look changes.

## What changes
- Colors: warm cream "paper" background, deep storybook red, gold accents and dark brown text that's easy to read.
- Titles: an elegant, old-fashioned book-style font for headings. The body text stays the friendly rounded font for easy reading.
- Decorations: soft painted-style borders, gentle page-corner details, and gold dividers between sections.
- Buttons: rounded red and gold buttons with a soft shadow. Amazon buttons stay orange.
- Home page top: the rotating banner and game buttons are restyled as gold-framed storybook "plates".
- Book cards on Maggie's Bookshelf look like books on a wooden shelf.
- Footer stays black, with gold accents.

## Order of work
1. Update the site's color and font settings in one place.
2. Restyle the home page sections (top banner, bookshelf, games, newsletter, footer).
3. Restyle the Clubhouse, Join, Sign In, book details and game pages.
4. Check every page for easy-to-read text on phone and computer.

## Technical details
- Update HSL tokens in src/index.css and tailwind.config.ts (background, foreground, primary, gold, rose, card, border); add a serif heading font (e.g. Cormorant/Lora) via index.html, keep Nunito body.
- Replace hard-coded colors found in Hero.tsx, Games.tsx, Videos.tsx with semantic tokens.
- Keep motion subtle and reduced-motion safe; no changes to logic, data or Hostinger build settings.
- Update the design memory to the new direction.
