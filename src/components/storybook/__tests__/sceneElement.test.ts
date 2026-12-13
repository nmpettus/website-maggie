import { describe, expect, it } from 'vitest';
import { sceneElement } from '../sceneElement';

describe('Three scene JSX factory', () => {
  it('removes preview DOM metadata without stripping Three dashed properties or refs', () => {
    const ref = { current: null };
    const element = sceneElement('directionalLight', {
      'data-tsd-source': 'scene:1', 'data-lov-id': 'scene:1', 'aria-label': 'light',
      'shadow-mapSize': [512, 512], intensity: 2.5, ref,
    });
    expect(element.props).not.toHaveProperty('data-tsd-source');
    expect(element.props).not.toHaveProperty('data-lov-id');
    expect(element.props).not.toHaveProperty('aria-label');
    expect(element.props['shadow-mapSize']).toEqual([512, 512]);
    expect(element.props).toHaveProperty('intensity', 2.5);
    expect(element).toHaveProperty('ref', ref);
  });
  it('also cleans helper props before they can be forwarded into Three objects', () => {
    const Helper = () => null;
    expect(sceneElement(Helper, { 'data-tsd-source': 'scene:2', speed: 1.2 }).props).toEqual({ speed: 1.2 });
  });
});