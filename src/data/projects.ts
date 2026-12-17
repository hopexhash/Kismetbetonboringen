import type { ImageMetadata } from 'astro';
import { workPhotos } from '../lib/photos';

export interface ProjectItem {
  image: ImageMetadata;
  alt: string;
}

/** Echte werkfoto's uit src/assets/photos/werk/ */
export const projects: ProjectItem[] = workPhotos.map((image, i) => ({
  image,
  alt: `Werk van Kismet Betonboringen – foto ${i + 1}`,
}));
