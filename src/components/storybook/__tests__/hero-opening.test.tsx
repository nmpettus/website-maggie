import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Hero from '@/components/sections/Hero';

vi.mock('@/components/storybook/StorybookScene', () => ({
  default: ({ skip }: { skip: boolean }) => <div data-testid="opening-state">{skip ? 'finished' : 'playing'}</div>,
}));

afterEach(() => {
  cleanup();
  sessionStorage.clear();
  vi.restoreAllMocks();
});

it('automatically plays on each home visit even when an earlier opening was seen', async () => {
  sessionStorage.setItem('maggie-opening-seen', 'yes');
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(() => ({ getExtension: () => null }) as unknown as WebGLRenderingContext);
  const firstVisit = render(<MemoryRouter><Hero /></MemoryRouter>);
  expect(await screen.findByTestId('opening-state')).toHaveTextContent('playing');
  fireEvent.click(screen.getByRole('button', { name: 'Skip opening' }));
  expect(screen.getByTestId('opening-state')).toHaveTextContent('finished');
  firstVisit.unmount();
  render(<MemoryRouter><Hero /></MemoryRouter>);
  expect(await screen.findByTestId('opening-state')).toHaveTextContent('playing');
});