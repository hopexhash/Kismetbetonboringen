# Kismet Betonboringen – website

Website van **Kismet Betonboringen** (Amsterdam): betonboren, betonzagen, betonfrezen en sloopwerk.
Ontwerp en ontwikkeling: [WeAreHopi.nl](https://wearehopi.nl).

## Techniek

| Onderdeel | Keuze |
| --- | --- |
| Framework | [Astro](https://astro.build) 7 – statische HTML, vrijwel geen JavaScript |
| Hosting | Vercel – volledig statische site (geen serverfuncties) |
| Styling | Eigen CSS-design-system (`src/styles/global.css`) + component-scoped CSS |
| Lettertype | Manrope Variable, self-hosted via `@fontsource-variable/manrope` |
| Afbeeldingen | Echte foto's uit `src/assets/photos/` via `astro:assets` (AVIF/WebP, lazy loading) |
| Contact | Uitsluitend WhatsApp (vooringevulde berichten) en telefoon – geen formulier |
| SEO | Canonicals, Open Graph, sitemap, robots.txt, JSON-LD (LocalBusiness, Service, FAQPage, BreadcrumbList) |

Lighthouse (mobiel, productiebuild): Performance 99–100 · Accessibility 100 · Best Practices 100 · SEO 100.

## Starten

```bash
npm install
cp .env.example .env     # vul de variabelen in (zie hieronder)
npm run dev              # http://localhost:4321
npm run build            # type-check + productiebuild
```

## Pagina's

| URL | Inhoud |
| --- | --- |
| `/` | Homepage: hero met WhatsApp-CTA, diensten, over ons, waarom Kismet, projecten, werkwijze, Werkspot-reviews, contact (WhatsApp/telefoon), FAQ |
| `/diensten/` | Overzicht diensten |
| `/diensten/betonboringen/` · `/diensten/betonzagen/` · `/diensten/betonfrezen/` · `/diensten/sloopwerkzaamheden/` | Dienstpagina's met eigen SEO, toepassingen, aanpak, voordelen, FAQ, gerelateerde diensten |
| `/over-ons/` · `/werkwijze/` · `/projecten/` · `/contact/` | Overige hoofdpagina's |
| `/privacyverklaring/` · `/cookiebeleid/` | Juridisch |

Teksten staan centraal in `src/data/` (diensten, FAQ, projecten) en bedrijfsgegevens in `src/config/site.ts`.

## Contact & offertes

Er is bewust **geen contactformulier**: alle offerteknoppen openen WhatsApp met een vooringevuld bericht
(`quoteUrl()` in `src/config/site.ts`; op dienstpagina's met de naam van de dienst erin). Daarnaast staat overal
het telefoonnummer. De zwevende WhatsApp-knop toont na enkele seconden een wegklikbaar tekstballonnetje.

## Werkspot-reviews

`src/data/reviews.ts` bevat de link naar het Werkspot-profiel en de gemiddelde beoordeling (4,9/5).
- Controleer de beoordeling periodiek op Werkspot en pas `rating` aan; vul `reviewCount` pas in als het aantal is gecontroleerd.
- Voeg echte reviews letterlijk toe aan `reviews` (tekst, naam, plaats, klus, datum); de reviewkaarten verschijnen automatisch.
- Er wordt bewust geen `aggregateRating` in de structured data gezet (Google staat zelfgeplaatste reviews van derden niet toe als rich result).

## Google

- **Search Console:** zet de verificatiecode in `PUBLIC_GSC_VERIFICATION` (alleen de `content`-waarde van de HTML-tag) of verifieer via DNS. Dien daarna `https://<domein>/sitemap-index.xml` in.
- **Analytics (GA4):** zet `PUBLIC_GA_ID=G-XXXXXXXXXX`. Er verschijnt dan automatisch een cookiemelding; Analytics laadt pas na toestemming.

## Foto's toevoegen

De site gebruikt alleen **echte foto's van Kismet** – geen stock- of gegenereerde beelden. Zet foto's in
`src/assets/photos/`; ze worden automatisch geoptimaliseerd (AVIF/WebP) en geplaatst:

| Bestand | Plek |
| --- | --- |
| `hero.jpg` | Groot beeld naast de kop op de homepage (anders: contactkaart) |
| `over-ons.jpg` | Sectie "Over Kismet" |
| `betonboringen.jpg`, `betonzagen.jpg`, `betonfrezen.jpg`, `sloopwerkzaamheden.jpg` | Dienstkaarten en dienstpagina's |
| `werk/01.jpg`, `werk/02.jpg`, … | Galerij "Ons werk" (homepage + /projecten/) |

Ontbreekt een foto, dan wordt die plek netjes overgeslagen. Er zijn bewust geen scroll- of parallax-animaties
(snelheid: Lighthouse 100 op alle pagina's).

## Logo

Het aangeleverde Kismet-logo zat niet in de repository. `src/components/Logo.astro` en `public/favicon.svg`
bevatten een zwart-geel woordmerk in dezelfde stijl. Vervang de inline SVG door het officiële logobestand
zodra het beschikbaar is.

## Bewust niet opgenomen

- Bankrekeningnummer (op verzoek niet gepubliceerd).
- Algemene voorwaarden (niet aangeleverd).
- Reviews, certificeringen, garanties, jaren ervaring of technische specificaties (niet bevestigd).
