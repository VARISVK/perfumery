import { useMemo, useSyncExternalStore } from 'react';
import type { Perfume } from './types';

// The catalog lives only in the visitor's browser; there is no backend.
const STORAGE_KEY = 'perfume_data';

export function imagePaths(name: string) {
  const file = encodeURIComponent(name);
  return {
    bottleImage: `/perfume_data/bottle/${file}.png`,
    scentProfileImage: `/perfume_data/Scent%20profile/${file}%20(2).png`,
    notesImage: `/perfume_data/Notes/${file}%20(3).png`,
  };
}

/** Upgrades paths saved by older versions (.jpg, unencoded file names). */
function upgradeImagePath(path: string | undefined) {
  return path
    ?.replace('.jpg', '.png')
    .split('/')
    .map((part) => (part.endsWith('.png') ? encodeURIComponent(decodeURIComponent(part)) : part))
    .join('/');
}

export function parseCatalog(saved: string | null): Perfume[] {
  if (!saved) return [];
  try {
    const items: Perfume[] = JSON.parse(saved);
    return items.map((item) => ({
      ...item,
      bottleImage: upgradeImagePath(item.bottleImage),
      scentProfileImage: upgradeImagePath(item.scentProfileImage),
      notesImage: upgradeImagePath(item.notesImage),
    }));
  } catch (error) {
    console.error('Ignoring unreadable saved catalog', error);
    return [];
  }
}

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener('storage', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

export function saveCatalog(perfumes: Perfume[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(perfumes));
  listeners.forEach((listener) => listener());
}

/** The saved catalog, or `null` until the browser has had a chance to read it. */
export function useCatalog(): Perfume[] | null {
  const saved = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(STORAGE_KEY),
    () => undefined,
  );
  return useMemo(() => (saved === undefined ? null : parseCatalog(saved)), [saved]);
}
