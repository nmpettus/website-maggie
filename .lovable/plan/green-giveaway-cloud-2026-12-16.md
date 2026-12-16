# Green giveaway cloud

## Goal
Add a noticeable green cloud beside “Books by Maggie” on the home page, linking to the existing giveaway page.

## Design
- Use a soft, cloud-shaped green bubble with bold, high-contrast “Win a Maggie Book!” lettering and a small gift icon.
- Place it beside the title on wider screens. On phones, place it immediately below the title so neither is squeezed or clipped.
- Keep the main title readable and the transparent storybook animation unchanged.
- Keep the cloud clear of Play music, Skip opening, and Replay controls, including while the animation plays.
- Provide an obvious keyboard focus state and a comfortable clickable area. Decorative cloud shapes must not block clicks.

## Implementation
1. Add a home-page link to `/giveaway` near the title in `src/components/sections/Hero.tsx`.
2. Add narrowly scoped cloud styling in `src/index.css`, using the existing green accent and contrasting foreground tokens.
3. Preserve the existing bookshelf giveaway links, opening timing, music behavior, and giveaway rules.

## Email storage
The giveaway handler saves entries through `enter_giveaway_round`. The owner page reads addresses from `giveaway_round_entries` and displays signup numbers and winners after checking admin access. These entries are stored in Lovable Cloud, not Hostinger’s `email.csv`, and are not automatically added to the newsletter. No email-storage changes are part of this request.

## Verification
- Check desktop and phone layouts while the animation is playing and after it finishes.
- Click the cloud and confirm it opens the giveaway page.
- Verify keyboard access, readable text, no horizontal overflow, and unobstructed music and Skip/Replay controls.
- Confirm the latest build checks are clean before saving the approved change to Git.
