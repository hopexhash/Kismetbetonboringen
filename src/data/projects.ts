import type { ImageMetadata } from 'astro';
import { workPhotos } from '../lib/photos';

export interface ProjectItem {
  image: ImageMetadata;
  alt: string;
  title: string;
  tag: string;
}

/**
 * Beelden in src/assets/photos/werk/ (op bestandsnaam gesorteerd).
 * Let op: de huidige beelden zijn AI-gegenereerde sfeerbeelden, géén foto's van specifieke Kismet-projecten.
 * Vervang ze door eigen projectfoto's en zet ILLUSTRATIVE dan op false.
 */
export const ILLUSTRATIVE = true;

const meta: Omit<ProjectItem, 'image'>[] = [
  { title: 'Kernboringen voor doorvoeren', tag: 'Betonboren', alt: 'Kerngaten in een betonnen wand met doorgevoerde afvoer- en ventilatiebuizen' },
  { title: 'Gezaagde opening in betonwand', tag: 'Betonzagen', alt: 'Strak gezaagde deuropening in een betonnen wand' },
  { title: 'Sleuven voor leidingwerk', tag: 'Betonfrezen', alt: 'Gefreesde sleuven in een betonvloer met nieuwe leidingen' },
];

export const projects: ProjectItem[] = workPhotos.map((image, i) => ({
  image,
  ...(meta[i] ?? { title: 'Ons vakgebied', tag: 'Beton', alt: `Betonwerk – beeld ${i + 1}` }),
}));
