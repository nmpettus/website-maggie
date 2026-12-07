import { lazy } from 'react';

// Share the in-flight import between early loading and React's lazy boundary.
let pending: Promise<typeof import('./StorybookScene')> | undefined;
export const preloadScene = () => pending ??= import('./StorybookScene');
export const StorybookScene = lazy(preloadScene);