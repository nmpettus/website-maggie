# Spectacular storybook opening

## What visitors will see (about 20 seconds, skippable)

```text
 ┌───────────────────────────── full screen ─────────────────────────────┐
 │  menu fades back while the show plays                                 │
 │                                                                       │
 │   1. Dark starry "night sky" curtain. A glowing golden book flies in  │
 │      from far away, spinning, leaving a trail of sparkles.            │
 │                                                                       │
 │   2. The book lands huge in the middle (about 80% of the screen),     │
 │      covering the title text, and bursts open with a flash of light.  │
 │                                                                       │
 │   3. Pop-up scenes rise out of the pages in 3D, one book at a time:   │
 │      Noah's ark rocking on waves, Jonah's whale leaping, the Creation │
 │      sun and stars, Maggie's robot friend. Real pages flip between.   │
 │                                                                       │
 │   4. Camera swoops around the book; Maggie, Matteo, Riley and Artie   │
 │      jump out and run toward the viewer, waving.                      │
 │                                                                       │
 │   5. Covers fan out like a rainbow arc, then the scene shrinks into   │
 │      place and the title "Discover Bible..." and Shop Books button    │
 │      fade in on top.                                                  │
 └───────────────────────────────────────────────────────────────────────┘
```

## Music
- A big glowing "Tap to start the magic ♪" button appears first. Browsers only allow sound after a tap, so this guarantees visitors hear the music, and the show starts with it.
- Louder, fuller fantasy theme timed to the show (whoosh on fly-in, chime on opening, sparkle sounds on page turns).
- Music on/off button stays; muted visitors still see the full show.

## Keeps working
- Skip and Replay stay. Phones get a lighter version. Reduced-motion visitors get the still picture.
- Books, Clubhouse, reader and payments are untouched.

## Technical details
- Hero becomes a full-viewport overlay stage (`fixed inset-0`) during the opening, then collapses to the current hero size; text layer z-index raised after the finale.
- `opening.ts` gets new phases (fly-in, burst, pop-ups, character run, fan-out) with updated tests; per-frame motion stays in refs.
- `StorybookScene.tsx`: low-poly pop-up props built from Three primitives, particle trail, bloom-like glow sprites, camera orbit path; `dpr` capped and props reduced on mobile.
- Start gate button calls `audio.play()` in the click handler; new music track plus short sound effects generated with the media CLI and stored as assets.
- Verify with Playwright screenshots at desktop and phone sizes at each phase.

## Optional ideas
- Before building, I can make 3 still concept pictures of key moments for you to approve.
