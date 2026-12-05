# Architecture conventions

- Keep the home storybook scene lazy-loaded under `src/components/storybook`; other destinations reuse existing sections and book data so 3D does not slow library or account pages.
- Keep scene opening timing in a pure module and per-frame transforms in refs; this makes Skip/Replay predictable without React updates every frame.
- Use `RouteScroll` inside HashRouter for destination scroll restoration and legacy home-section redirects so old bookmarks remain usable.
- Centralize public book-detail paths and game links in storybook content; preserve provider-specific purchase and library-access logic in their existing modules.
- Resolve generated asset pointers through `assetUrl` for public-host compatibility; no changes to protected library storage are part of visual redesigns.
