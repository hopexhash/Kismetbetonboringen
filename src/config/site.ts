/**
 * Centrale bedrijfs- en site-instellingen.
 * Pas gegevens hier aan; ze worden overal (header, footer, schema) hergebruikt.
 */
export const SITE_URL = (import.meta.env.PUBLIC_SITE_URL || 'https://kismetbetonboringen.nl').replace(/\/$/, '');

export const company = {
  name: 'Kismet Betonboringen',
  shortName: 'Kismet',
  description:
    'Kismet Betonboringen is gespecialiseerd in betonboringen, betonzagen, betonfrezen en sloopwerk.',
  phoneDisplay: '06 41569123',
  phoneE164: '+31641569123',
  email: 'betonboringen.kismet@hotmail.com',
  city: 'Amsterdam',
  region: 'Noord-Holland',
  address: {
    street: 'Hertspiegelweg 56-3',
    postalCode: '1055 KR',
    city: 'Amsterdam',
    country: 'NL',
  },
  kvk: '78317908',
  btw: 'NL003318472B28',
} as const;

export const WHATSAPP_MESSAGE = 'Hallo Kismet, ik wil graag een vrijblijvende offerte aanvragen.';

/** Vooringevuld bericht voor offerteaanvragen via WhatsApp */
export const WHATSAPP_QUOTE_MESSAGE = WHATSAPP_MESSAGE;

export function quoteUrl(service?: string) {
  return whatsappUrl(
    service
      ? `Hallo Kismet, ik wil graag een vrijblijvende offerte aanvragen voor ${service.toLowerCase()}.`
      : WHATSAPP_QUOTE_MESSAGE,
  );
}

export function whatsappUrl(message: string = WHATSAPP_MESSAGE) {
  return `https://wa.me/31641569123?text=${encodeURIComponent(message)}`;
}

export const telUrl = `tel:${company.phoneE164}`;
export const mailUrl = `mailto:${company.email}`;

const fullAddress = `${company.address.street}, ${company.address.postalCode} ${company.address.city}`;
/** Google Maps zonder API-sleutel: zoeken op het adres (geen zelfbedachte coördinaten) */
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed&hl=nl`;
export const mapsRouteUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`;

export const mainNav = [
  { label: 'Home', href: '/' },
  { label: 'Diensten', href: '/diensten/' },
  { label: 'Over ons', href: '/over-ons/' },
  { label: 'Werkwijze', href: '/werkwijze/' },
  { label: 'Projecten', href: '/projecten/' },
  { label: 'Contact', href: '/contact/' },
] as const;

export const agency = { name: 'WeAreHopi.nl', url: 'https://wearehopi.nl' };
