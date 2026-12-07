import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { useEffect } from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Hero from '@/components/sections/Hero';
vi.mock('@/components/storybook/StorybookScene', () => ({
 default: ({skip,playing,onReady,onComplete}: {skip:boolean;playing:boolean;onReady:()=>void;onComplete:()=>void}) => {
  useEffect(()=>onReady(),[onReady]);
  return <div><div data-testid="opening-state">{skip?'finished':playing?'playing':'waiting'}</div><button onClick={onComplete}>Complete scene</button></div>;
 }
}));
beforeEach(()=>{
 vi.spyOn(HTMLCanvasElement.prototype,'getContext').mockImplementation(()=>({getExtension:()=>null}) as unknown as WebGLRenderingContext);
 vi.spyOn(HTMLMediaElement.prototype,'play').mockResolvedValue();
 vi.spyOn(HTMLMediaElement.prototype,'pause').mockImplementation(()=>{});
});
afterEach(()=>{cleanup();sessionStorage.clear();vi.restoreAllMocks();});
const mount=()=>render(<MemoryRouter><Hero /></MemoryRouter>);
it('shows the sound gate on every home visit, including after an earlier opening',async()=>{
 sessionStorage.setItem('maggie-opening-seen','yes');const first=mount();
 expect(await screen.findByTestId('opening-state')).toHaveTextContent('waiting');
 fireEvent.click(screen.getByRole('button',{name:'Tap to start the magic'}));
 expect(screen.getByTestId('opening-state')).toHaveTextContent('playing');
 await waitFor(()=>expect(HTMLMediaElement.prototype.play).toHaveBeenCalled());
 fireEvent.click(screen.getByRole('button',{name:'Skip opening'}));expect(screen.getByTestId('opening-state')).toHaveTextContent('finished');
 first.unmount();mount();expect(await screen.findByTestId('opening-state')).toHaveTextContent('waiting');
});
it('allows the full animation without playing sound',async()=>{
 mount();await screen.findByTestId('opening-state');fireEvent.click(screen.getByRole('button',{name:'Watch without sound'}));
 expect(screen.getByTestId('opening-state')).toHaveTextContent('playing');expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
 fireEvent.click(screen.getByRole('button',{name:'Complete scene'}));expect(screen.getByTestId('opening-state')).toHaveTextContent('finished');
 fireEvent.click(screen.getByRole('button',{name:'Replay opening'}));expect(screen.getByTestId('opening-state')).toHaveTextContent('playing');
});
it('only labels music as playing after playback succeeds',async()=>{
 vi.mocked(HTMLMediaElement.prototype.play).mockRejectedValue(new Error('blocked'));
 mount();await screen.findByTestId('opening-state');fireEvent.click(screen.getByRole('button',{name:'Tap to start the magic'}));
 expect(await screen.findByRole('status')).toHaveTextContent('Sound didn’t start');
 expect(screen.getByRole('button',{name:'Turn music on'})).toBeVisible();
});
it('restarts the complete animation when returning from another tab',async()=>{
 mount();await screen.findByTestId('opening-state');fireEvent.click(screen.getByRole('button',{name:'Watch without sound'}));fireEvent.click(screen.getByRole('button',{name:'Skip opening'}));
 const hidden=vi.spyOn(document,'hidden','get');hidden.mockReturnValue(true);fireEvent(document,new Event('visibilitychange'));hidden.mockReturnValue(false);fireEvent(document,new Event('visibilitychange'));
 expect(await screen.findByTestId('opening-state')).toHaveTextContent('playing');
});
