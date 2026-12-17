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
  reviewCount: 107 as number | null,
};

export const reviews: Review[] = [
  {
    text: 'Goed verholpen, zoals afgesproken',
    name: 'Werkspot-gebruiker',
    place: 'Hilversum',
    job: 'Gaten boren: 1 gat; muurafvoer/gevelafvoer',
    date: '14 okt 2026',
    rating: 5,
  },
  {
    text: 'Goede communicatie, goed werk geleverd met de gaten zodat wij weer verder kunnen met onze verbouwing.',
    name: 'Werkspot-gebruiker',
    place: 'Naarden',
    job: 'Gaten boren: 7 gaten; elektra of kabels aanleggen',
    date: '8 okt 2026',
    rating: 5,
  },
  {
    text: 'Prima volgens afspraak de klus geklaard 👌',
    name: 'Werkspot-gebruiker',
    place: 'Lemmer',
    job: 'Gaten boren: 2 gaten; ventilatie',
    date: '4 okt 2026',
    rating: 5,
  },
];

export const ratingLabel = `${werkspot.rating.toLocaleString('nl-NL', { minimumFractionDigits: 1 })}/5`;
