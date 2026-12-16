/** Gedeelde validatieregels voor het offerteformulier (client én server). */
export const WORK_TYPES = ['Betonboringen', 'Betonzagen', 'Betonfrezen', 'Sloopwerk', 'Anders'] as const;
export const MAX_FILES = 5;
export const MAX_TOTAL_BYTES = 4 * 1024 * 1024; // Vercel limiet voor request body is 4,5 MB
export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];
export const MIN_FILL_MS = 3000;

export interface QuoteFields {
  naam: string;
  bedrijf: string;
  telefoon: string;
  email: string;
  type: string;
  locatie: string;
  omschrijving: string;
  privacy: boolean;
}

export type QuoteErrors = Partial<Record<keyof QuoteFields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s\-().]{8,20}$/;

export function validateQuote(f: QuoteFields): QuoteErrors {
  const e: QuoteErrors = {};
  if (f.naam.trim().length < 2) e.naam = 'Vul uw naam in.';
  else if (f.naam.length > 120) e.naam = 'Naam is te lang.';
  if (f.bedrijf.length > 160) e.bedrijf = 'Bedrijfsnaam is te lang.';
  const digits = f.telefoon.replace(/\D/g, '');
  if (!f.telefoon.trim()) e.telefoon = 'Vul uw telefoonnummer in.';
  else if (!PHONE_RE.test(f.telefoon.trim()) || digits.length < 9 || digits.length > 15) e.telefoon = 'Vul een geldig telefoonnummer in.';
  if (!f.email.trim()) e.email = 'Vul uw e-mailadres in.';
  else if (!EMAIL_RE.test(f.email.trim()) || f.email.length > 200) e.email = 'Vul een geldig e-mailadres in.';
  if (!(WORK_TYPES as readonly string[]).includes(f.type)) e.type = 'Kies het type werkzaamheden.';
  if (f.locatie.trim().length < 2) e.locatie = 'Vul de locatie van de werkzaamheden in.';
  else if (f.locatie.length > 200) e.locatie = 'Locatie is te lang.';
  if (f.omschrijving.trim().length < 10) e.omschrijving = 'Geef een korte omschrijving van de opdracht (minimaal 10 tekens).';
  else if (f.omschrijving.length > 5000) e.omschrijving = 'Omschrijving is te lang (maximaal 5000 tekens).';
  if (!f.privacy) e.privacy = 'Geef toestemming voor het verwerken van uw gegevens.';
  return e;
}
