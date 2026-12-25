import { describe, expect, it, vi } from 'vitest';
import { imagePaths, parseCatalog } from './catalog';

describe('parseCatalog', () => {
  it('returns an empty catalog for missing or unreadable data', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(parseCatalog(null)).toEqual([]);
    expect(parseCatalog('not json')).toEqual([]);
    expect(parseCatalog('{"name":"x"}')).toEqual([]);
  });

  it('upgrades legacy image paths', () => {
    const [item] = parseCatalog(
      JSON.stringify([{ name: 'A B', bottleImage: '/perfume_data/bottle/A B.jpg' }]),
    );
    expect(item.bottleImage).toBe('/perfume_data/bottle/A%20B.png');
  });
});

describe('imagePaths', () => {
  it('encodes names so they cannot leave their folder', () => {
    expect(imagePaths('../../x?y#z').bottleImage).toBe(
      '/perfume_data/bottle/..%2F..%2Fx%3Fy%23z.png',
    );
  });
});
