import type { ImageMetadata } from 'astro';

/**
 * Echte foto's van Kismet Betonboringen.
 *
 * Plaats foto's in src/assets/photos/ – ze worden automatisch opgepikt:
 *   hero.jpg                 → groot beeld bovenaan de homepage
 *   over-ons.jpg             → sectie "Over Kismet"
 *   betonboringen.jpg        → dienst Betonboren
 *   betonzagen.jpg           → dienst Betonzagen
 *   betonfrezen.jpg          → dienst Betonfrezen
 *   sloopwerkzaamheden.jpg   → dienst Sloopwerk
 *   werk/*.jpg               → galerij "Ons werk" (op bestandsnaam gesorteerd)
 *
 * Ontbreekt een foto, dan wordt die plek netjes overgeslagen (geen nep- of stockbeelden).
 */
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}', {
  eager: true,
});

const entries = Object.entries(files).map(([path, mod]) => ({
  path: path.replace('../assets/photos/', ''),
  image: mod.default,
}));

const base = (p: string) => p.replace(/\.[^.]+$/, '').toLowerCase();

export function photo(name: string): ImageMetadata | undefined {
  return entries.find((e) => !e.path.includes('/') && base(e.path) === name)?.image;
}

export const workPhotos: ImageMetadata[] = entries
  .filter((e) => e.path.startsWith('werk/'))
  .sort((a, b) => a.path.localeCompare(b.path, 'nl', { numeric: true }))
  .map((e) => e.image);
