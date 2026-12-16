# Architecture conventions

- Keep the home storybook scene lazy-loaded under `src/components/storybook`; other destinations reuse existing sections and book data so 3D does not slow library or account pages.
- Keep scene opening timing in a pure module and per-frame transforms in refs; this makes Skip/Replay predictable without React updates every frame.
- Source home flip-through artwork from existing public book samples, never protected library pages, so visitors can preview books without changing membership access.
- Use `RouteScroll` inside HashRouter for destination scroll restoration and legacy home-section redirects so old bookmarks remain usable.
- Centralize public book-detail paths and game links in storybook content; preserve provider-specific purchase and library-access logic in their existing modules.
- Resolve generated asset pointers through `assetUrl` for public-host compatibility; no changes to protected library storage are part of visual redesigns.
- Populate the home shelf from the complete public book catalog, looping duplicate covers with ref-driven fractional scrolling; pause only for explicit pause, pointer press, keyboard focus or reduced motion, not hover, so movement stays visible and covers stay accessible without frame-by-frame React updates.
- Start the transparent, partially overlapping opening automatically with the home title above it, load scene artwork in parallel, and attempt music once per home mount without looping or restarting it on Replay/tab return; only label sound as playing after playback succeeds, with a separate music button when browsers block autoplay.
- Share early scene loading and the lazy boundary through `storybook/loadScene` so they reuse one in-flight import; isolate that loader in opening control tests rather than mocking WebGL.
- Drive opening completion from the scene's active elapsed clock, not a separate wall timer, so slow rendering or loading cannot truncate the show. Keep `window.__storybook.seek(seconds)` dev-only for phase screenshots.
- Pop-up worlds are intentional folded-paper sculptures with real book-page textures and illustrated character puppets; do not claim the puppets are rigged 3D character models.
- Use the `sceneElement` classic JSX factory in Three scene modules to strip preview DOM metadata before R3F interprets dashed keys as nested Three properties; preserve actual Three dashed props.
- Giveaways use a public no-private-data edge handler and a service-only atomic insert routine; admins manage settings and read entries through RLS, keeping emails private and stale or closed entries rejected.
- Number giveaway entries under a settings-row lock with per-round email and position uniqueness; preserve history and require an admin-selected different prize after twenty entries before starting the next round.
- Keep the home giveaway cloud within the title layer and use an in-flow placement on smaller screens so it never blocks the scene controls.
