/**
 * Werkspot-reviews van Kismet Betonboringen.
 *
 * Alleen echte, op Werkspot geplaatste reviews toevoegen (letterlijk overnemen, met naam/plaats zoals op Werkspot).
 * Zolang `reviews` leeg is, toont de site alleen de beoordeling en een link naar het Werkspot-profiel.
 * Vul `reviewCount` pas in als het actuele aantal op het profiel is gecontroleerd.
 */
export interface Review {
  text: string;
  name: string;
  place?: string;
  job?: string;
  date?: string;
  rating?: number;
}

export const werkspot = {
  profileUrl: 'https://www.werkspot.nl/profiel/kismet',
  reviewsUrl: 'https://www.werkspot.nl/profiel/kismet/reviews',
  /** Gemiddelde beoordeling zoals getoond op het Werkspot-profiel (controleren bij wijzigingen) */
  rating: 4.9,
  /** Aantal reviews – laat op null tot het actuele aantal is gecontroleerd */
  reviewCount: null as number | null,
};

export const reviews: Review[] = [];

export const ratingLabel = `${werkspot.rating.toLocaleString('nl-NL', { minimumFractionDigits: 1 })}/5`;
