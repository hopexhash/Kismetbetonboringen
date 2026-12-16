import type { ImageMetadata } from 'astro';
import p1 from '../assets/images/project-01.jpg';
import p2 from '../assets/images/project-02.jpg';
import p3 from '../assets/images/project-03.jpg';
import p4 from '../assets/images/project-04.jpg';
import p5 from '../assets/images/project-05.jpg';
import p6 from '../assets/images/project-06.jpg';

export type ProjectCategory = 'Betonboringen' | 'Betonzagen' | 'Betonfrezen' | 'Sloopwerk';

export interface ProjectItem {
  image: ImageMetadata;
  alt: string;
  category: ProjectCategory;
  title: string;
  description?: string;
  /**
   * true = sfeerbeeld / tijdelijke afbeelding, géén afgerond Kismet-project.
   * Zet op false zodra een echte projectfoto is geplaatst en vul een echte titel/omschrijving in.
   */
  illustrative: boolean;
  orientation: 'portrait' | 'landscape';
}

export const projectCategories: ProjectCategory[] = ['Betonboringen', 'Betonzagen', 'Betonfrezen', 'Sloopwerk'];

export const projects: ProjectItem[] = [
  { image: p1, alt: 'Kernboring in een betonnen wand', category: 'Betonboringen', title: 'Doorvoer in betonwand', description: 'Boring voor een leiding- of ventilatiedoorvoer.', illustrative: true, orientation: 'portrait' },
  { image: p2, alt: 'Gezaagde opening in beton', category: 'Betonzagen', title: 'Sparing in wand', description: 'Strak gezaagde opening voor een nieuwe doorgang.', illustrative: true, orientation: 'landscape' },
  { image: p3, alt: 'Gefreesde sleuven in een betonvloer', category: 'Betonfrezen', title: 'Sleuven voor installaties', description: 'Sleuven voor het wegwerken van leidingen.', illustrative: true, orientation: 'landscape' },
  { image: p4, alt: 'Reeks boringen in beton', category: 'Betonboringen', title: 'Meerdere doorvoeren', description: 'Een reeks boringen voor technische installaties.', illustrative: true, orientation: 'portrait' },
  { image: p5, alt: 'Beton met breukvlakken bij sloopwerk', category: 'Sloopwerk', title: 'Gecontroleerd sloopwerk', description: 'Zorgvuldig verwijderen van betonnen onderdelen.', illustrative: true, orientation: 'landscape' },
  { image: p6, alt: 'Zaagsneden in een betonvloer', category: 'Betonzagen', title: 'Zaagwerk in vloer', description: 'Zaagsneden voor een opening in een betonvloer.', illustrative: true, orientation: 'landscape' },
];
