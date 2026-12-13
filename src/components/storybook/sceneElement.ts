import { createElement, type ReactNode } from 'react';

// Preview DOM metadata is not a Three property: dashed keys traverse objects in R3F.
// Filter at the JSX factory, including helpers that forward props into Three nodes.
export function sceneElement(type: Parameters<typeof createElement>[0], props: Record<string, unknown> | null, ...children: ReactNode[]) {
  const clean = props && Object.fromEntries(Object.entries(props).filter(([key]) => !key.startsWith('data-') && !key.startsWith('aria-')));
  return createElement(type, clean, ...children);
}