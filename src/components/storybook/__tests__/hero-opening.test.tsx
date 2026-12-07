import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { useEffect } from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Hero from '@/components/sections/Hero';
vi.mock('@/components/storybook/loadScene', () => ({
 preloadScene: () => Promise.resolve({}),
 StorybookScene: ({skip,playing,onReady,onComplete}: {skip:boolean;playing:boolean;onReady:()=>void;onComplete:()=>void}) => {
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
it('starts automatically on every home visit without a tap, including after an earlier opening',async()=>{
 sessionStorage.setItem('maggie-opening-seen','yes');const first=mount();
 expect(await screen.findByTestId('opening-state')).toHaveTextContent('playing');
 await waitFor(()=>expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1));
 fireEvent.click(screen.getByRole('button',{name:'Skip opening'}));expect(screen.getByTestId('opening-state')).toHaveTextContent('finished');
 first.unmount();mount();expect(await screen.findByTestId('opening-state')).toHaveTextContent('playing');
});
it('does not loop music or restart it when the animation is replayed',async()=>{
 mount();await screen.findByTestId('opening-state');
 await waitFor(()=>expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1));
 const audio=screen.getByTestId('storybook-audio') as HTMLAudioElement;
 expect(audio.loop).toBe(false);
 fireEvent.ended(audio);
 expect(screen.getByRole('button',{name:'Turn music on'})).toBeVisible();
 fireEvent.click(screen.getByRole('button',{name:'Complete scene'}));
 fireEvent.click(screen.getByRole('button',{name:'Replay opening'}));
 expect(screen.getByTestId('opening-state')).toHaveTextContent('playing');
 expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
});
it('keeps the animation running when automatic music is blocked, with a separate sound button',async()=>{
 vi.mocked(HTMLMediaElement.prototype.play).mockRejectedValueOnce(new Error('blocked'));
 mount();expect(await screen.findByTestId('opening-state')).toHaveTextContent('playing');
 expect(await screen.findByRole('status')).toHaveTextContent('Tap Play music');
 expect(screen.getByRole('button',{name:'Turn music on'})).toBeVisible();
 fireEvent.click(screen.getByRole('button',{name:'Turn music on'}));
 await waitFor(()=>expect(screen.getByRole('button',{name:'Turn music off'})).toBeVisible());
});
it('restarts the complete animation but not the music when returning from another tab',async()=>{
 mount();await screen.findByTestId('opening-state');
 await waitFor(()=>expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1));
 fireEvent.click(screen.getByRole('button',{name:'Skip opening'}));
 const hidden=vi.spyOn(document,'hidden','get');hidden.mockReturnValue(true);fireEvent(document,new Event('visibilitychange'));hidden.mockReturnValue(false);fireEvent(document,new Event('visibilitychange'));
 expect(await screen.findByTestId('opening-state')).toHaveTextContent('playing');
 expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
});
