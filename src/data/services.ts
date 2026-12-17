import type { ImageMetadata } from 'astro';
import { photo } from '../lib/photos';

export type IconName = 'drill' | 'saw' | 'mill' | 'demolition';

export interface FaqItem {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  number: string;
  /** Naam zoals in navigatie en kaarten */
  name: string;
  /** Korte dienstnaam (o.a. voor het WhatsApp-offertebericht) */
  formValue: string;
  icon: IconName;
  /** Echte foto (src/assets/photos/<slug>.jpg) – ontbreekt deze, dan wordt er geen beeld getoond */
  image?: ImageMetadata;
  imageAlt: string;
  seoTitle: string;
  metaDescription: string;
  /** Korte omschrijving voor kaarten op de homepage */
  short: string;
  heroTitle: string;
  heroLead: string;
  intro: string[];
  applicationsTitle: string;
  applications: string[];
  approachTitle: string;
  approach: string[];
  benefits: { title: string; text: string }[];
  faq: FaqItem[];
  related: string[];
}

export const services: Service[] = [
  {
    slug: 'betonboringen',
    number: '01',
    name: 'Betonboren',
    formValue: 'Betonboringen',
    icon: 'drill',
    image: photo('betonboringen'),
    imageAlt: 'Uitgeboorde betonkern naast een rond kerngat in een gewapende betonwand',
    seoTitle: 'Betonboringen Amsterdam | Betonboren in beton en steen | Kismet',
    metaDescription:
      'Betonboren in Amsterdam en omgeving. Kismet Betonboringen verzorgt nauwkeurige boringen in beton en steen voor leidingen, ventilatie en installaties. Vraag een offerte aan.',
    short:
      'Professioneel boren in beton en steen voor leidingen, ventilatie, installaties en andere technische toepassingen.',
    heroTitle: 'Betonboringen in Amsterdam',
    heroLead:
      'Nauwkeurige boringen in beton en steen voor leidingen, ventilatie, installaties en andere technische toepassingen.',
    intro: [
      'Moet er een doorvoer worden gemaakt voor een afvoer, een ventilatiekanaal of een kabelgoot? Dan is een strakke, nauwkeurige boring de basis voor een nette afwerking. Kismet Betonboringen boort in betonnen wanden, vloeren en plafonds en in steenachtige materialen, zodat installateurs en aannemers direct verder kunnen.',
      'Wij werken voor particulieren, aannemers, installatiebedrijven en zakelijke opdrachtgevers in Amsterdam en de regio. Elke opdracht begint met een goede afstemming: waar moet de boring komen, welke maat is nodig en wat is de situatie ter plaatse? Zo weten we vooraf wat er nodig is en voorkomen we verrassingen tijdens de uitvoering.',
    ],
    applicationsTitle: 'Waarvoor wordt betonboren ingezet?',
    applications: [
      'Doorvoeren voor water- en afvoerleidingen',
      'Sparingen voor ventilatie- en luchtkanalen',
      'Doorvoeren voor elektra, data en kabelgoten',
      'Openingen voor installaties en technische voorzieningen',
      'Boringen in wanden, vloeren en plafonds',
      'Aanpassingen bij renovatie en verbouw',
    ],
    approachTitle: 'Zo pakken we een boring aan',
    approach: [
      'Vooraf bespreken we de gewenste positie, diameter en diepte van de boring en bekijken we om welke constructie het gaat. Bij twijfel over wapening, leidingen of de draagconstructie adviseren we om dit vooraf te laten controleren, zodat er veilig en verantwoord gewerkt kan worden.',
      'Tijdens de uitvoering werken we geconcentreerd en netjes. We houden rekening met de omgeving, de bewoners of gebruikers van het pand en andere partijen op de bouwplaats. Na afloop laten we de werkplek opgeruimd achter.',
    ],
    benefits: [
      { title: 'Nauwkeurig resultaat', text: 'Strakke boringen op de afgesproken positie, zodat installaties netjes aansluiten.' },
      { title: 'Afstemming vooraf', text: 'We bespreken maat, locatie en situatie voordat we beginnen.' },
      { title: 'Zorgvuldig en schoon', text: 'Aandacht voor de omgeving en een opgeruimde werkplek na afloop.' },
      { title: 'Direct contact', text: 'Korte lijnen via telefoon of WhatsApp, ook tijdens de uitvoering.' },
    ],
    faq: [
      {
        q: 'In welke materialen kunnen jullie boren?',
        a: 'Wij boren in beton en in steenachtige materialen. Of een specifieke situatie geschikt is, bespreken we graag vooraf. Stuur bij voorkeur een paar foto’s mee van de plek waar geboord moet worden.',
      },
      {
        q: 'Welke diameters zijn mogelijk?',
        a: 'Dat hangt af van de toepassing en de situatie ter plaatse. Laat ons weten welke maat u nodig heeft en waarvoor de doorvoer bedoeld is, dan stemmen we samen af wat mogelijk is.',
      },
      {
        q: 'Kunnen jullie ook in vloeren en plafonds boren?',
        a: 'Ja, naast wanden kunnen ook boringen in vloeren en plafonds worden uitgevoerd. De aanpak verschilt per situatie; dat bespreken we vooraf met u.',
      },
      {
        q: 'Wat moet ik regelen voordat jullie komen boren?',
        a: 'Zorg dat de werkplek bereikbaar is en dat bekend is waar leidingen of kabels lopen. Bij boringen in een draagconstructie raden we aan vooraf te overleggen met een constructeur of de aannemer.',
      },
    ],
    related: ['betonzagen', 'betonfrezen'],
  },
  {
    slug: 'betonzagen',
    number: '02',
    name: 'Betonzagen',
    formValue: 'Betonzagen',
    icon: 'saw',
    image: photo('betonzagen'),
    imageAlt: 'Wandzaag op een rail zaagt een opening in een betonnen wand',
    seoTitle: 'Betonzagen Amsterdam | Wand- en vloerzagen | Kismet Betonboringen',
    metaDescription:
      'Betonzagen in Amsterdam: nauwkeurig zagen in betonnen wanden en vloeren voor sparingen en doorgangen. Kismet Betonboringen – vraag vrijblijvend een offerte aan.',
    short:
      'Nauwkeurig zagen in betonnen wanden en vloeren voor sparingen, doorgangen en uiteenlopende bouwkundige toepassingen.',
    heroTitle: 'Betonzagen in Amsterdam',
    heroLead:
      'Nauwkeurig zagen in betonnen wanden en vloeren voor sparingen, doorgangen en uiteenlopende bouwkundige toepassingen.',
    intro: [
      'Een nieuwe doorgang, een sparing voor een trapgat of een opening voor een installatie: met betonzagen worden openingen strak en gecontroleerd gerealiseerd. Kismet Betonboringen zaagt in betonnen wanden en vloeren, met aandacht voor maatvoering en een nette afwerking.',
      'Bij verbouw en renovatie is zagen vaak de meest beheerste manier om beton te verwijderen. Er ontstaat een strakke snede, waardoor het afwerken van de opening eenvoudiger wordt. We stemmen vooraf goed af wat er gezaagd moet worden en hoe het vrijgekomen materiaal wordt afgevoerd.',
    ],
    applicationsTitle: 'Toepassingen van betonzagen',
    applications: [
      'Sparingen in betonnen wanden',
      'Nieuwe doorgangen en deuropeningen',
      'Openingen in betonvloeren',
      'Ruimte maken voor trappen, schachten of installaties',
      'Inkorten of aanpassen van betonnen elementen',
      'Bouwkundige aanpassingen bij renovatie',
    ],
    approachTitle: 'Gecontroleerd en goed voorbereid',
    approach: [
      'Zagen in een bestaande constructie vraagt om een goede voorbereiding. Gaat het om een dragende wand of vloer, dan is vooraf advies van een constructeur nodig en worden eventuele ondersteuningsmaatregelen afgestemd. Wij denken hierin graag met u en uw aannemer mee.',
      'We markeren de zaaglijnen in overleg en werken zorgvuldig volgens de afgesproken maatvoering. Tijdens het werk houden we rekening met de omgeving en de planning van andere partijen op de bouwplaats.',
    ],
    benefits: [
      { title: 'Strakke zaagsnede', text: 'Een nette opening die eenvoudig af te werken is.' },
      { title: 'Beheerste werkwijze', text: 'Gecontroleerd verwijderen van beton zonder onnodige schade aan de omgeving.' },
      { title: 'Meedenken', text: 'We stemmen maatvoering en voorbereiding vooraf met u af.' },
      { title: 'Duidelijke afspraken', text: 'Heldere planning en communicatie van begin tot eind.' },
    ],
    faq: [
      {
        q: 'Kunnen jullie een nieuwe doorgang in een betonnen wand zagen?',
        a: 'Ja, het zagen van doorgangen en sparingen in betonnen wanden behoort tot onze werkzaamheden. Bij een dragende wand is vooraf constructief advies nodig; dat stemmen we samen met u af.',
      },
      {
        q: 'Zagen jullie ook in vloeren?',
        a: 'Ja, ook openingen in betonvloeren kunnen worden gezaagd, bijvoorbeeld voor een trapgat of installatieschacht. Neem contact op om de situatie te bespreken.',
      },
      {
        q: 'Wat gebeurt er met het gezaagde beton?',
        a: 'Hoe het vrijgekomen materiaal wordt verwijderd en afgevoerd, spreken we vooraf met u af. Zo weet u precies wat u kunt verwachten.',
      },
      {
        q: 'Hoe vraag ik een offerte aan voor betonzagen?',
        a: 'Stuur ons een bericht via WhatsApp of bel ons. Vermeld de gewenste afmetingen, de locatie en voeg indien mogelijk foto’s toe.',
      },
    ],
    related: ['betonboringen', 'sloopwerkzaamheden'],
  },
  {
    slug: 'betonfrezen',
    number: '03',
    name: 'Betonfrezen',
    formValue: 'Betonfrezen',
    icon: 'mill',
    image: photo('betonfrezen'),
    imageAlt: 'Rechte gefreesde sleuf in een betonvloer met de frees aan het einde',
    seoTitle: 'Betonfrezen Amsterdam | Sleuven frezen in beton | Kismet',
    metaDescription:
      'Sleuven frezen in beton en steen in Amsterdam voor leidingen en installaties. Precisiewerk door Kismet Betonboringen. Neem vrijblijvend contact op.',
    short:
      'Precisiewerk voor het frezen en realiseren van sleuven in beton en steen voor onder andere leidingen en installaties.',
    heroTitle: 'Betonfrezen in Amsterdam',
    heroLead:
      'Precisiewerk voor het frezen en realiseren van sleuven in beton en steen voor onder andere leidingen en installaties.',
    intro: [
      'Leidingen en kabels die netjes in de wand of vloer worden weggewerkt, beginnen met een strak gefreesde sleuf. Kismet Betonboringen freest sleuven in beton en steen, zodat installaties uit het zicht verdwijnen en de afwerking strak kan worden uitgevoerd.',
      'Betonfrezen wordt veel toegepast bij renovaties, bij het verleggen van installaties en bij nieuwbouwprojecten waarin later nog aanpassingen nodig zijn. We stemmen vooraf af waar de sleuven moeten komen en welke afmetingen nodig zijn.',
    ],
    applicationsTitle: 'Waarvoor wordt betonfrezen gebruikt?',
    applications: [
      'Sleuven voor elektra- en datakabels',
      'Sleuven voor water- en verwarmingsleidingen',
      'Wegwerken van installaties in wanden en vloeren',
      'Aanpassingen bij renovatie en verbouw',
      'Sleuven in beton en steenachtige materialen',
    ],
    approachTitle: 'Precisie en een nette werkplek',
    approach: [
      'Voordat we beginnen, bespreken we het tracé van de sleuven en de gewenste breedte en diepte. Zo sluit het resultaat aan op het werk van de installateur. Ook kijken we samen naar eventuele aandachtspunten, zoals bestaande leidingen.',
      'We werken nauwkeurig langs de afgesproken lijnen en houden rekening met de omgeving. Na afloop is de ondergrond klaar voor de volgende stap.',
    ],
    benefits: [
      { title: 'Strakke sleuven', text: 'Rechte lijnen die aansluiten op het werk van de installateur.' },
      { title: 'Installaties uit het zicht', text: 'Leidingen en kabels netjes weggewerkt in wand of vloer.' },
      { title: 'Goede afstemming', text: 'Tracé en afmetingen vooraf samen doorgenomen.' },
      { title: 'Zorgvuldige uitvoering', text: 'Aandacht voor de omgeving en een opgeruimde werkplek.' },
    ],
    faq: [
      {
        q: 'In welke materialen kunnen sleuven worden gefreesd?',
        a: 'Wij frezen sleuven in beton en steenachtige materialen. Twijfelt u over uw situatie? Stuur een foto mee, dan denken we met u mee.',
      },
      {
        q: 'Kan ik de sleuven combineren met boringen?',
        a: 'Ja. Vaak worden sleuven en doorvoeren in één keer meegenomen. Geef in uw aanvraag aan welke werkzaamheden u nodig heeft, dan bekijken we de mogelijkheden.',
      },
      {
        q: 'Wat moet ik aanleveren voor een offerte?',
        a: 'Een omschrijving van het tracé, de gewenste afmetingen, de locatie en bij voorkeur een paar foto’s. Een tekening is ook welkom.',
      },
    ],
    related: ['betonboringen', 'betonzagen'],
  },
  {
    slug: 'sloopwerkzaamheden',
    number: '04',
    name: 'Sloopwerk',
    formValue: 'Sloopwerk',
    icon: 'demolition',
    image: photo('sloopwerkzaamheden'),
    imageAlt: 'Gedeeltelijk gesloopte betonwand met puin en breekhamer tijdens een renovatie',
    seoTitle: 'Sloopwerk Amsterdam | Gecontroleerde sloopwerkzaamheden | Kismet',
    metaDescription:
      'Sloopwerkzaamheden in Amsterdam en omgeving. Kismet Betonboringen werkt zorgvuldig en gecontroleerd bij het slopen van beton en steen. Vraag een offerte aan.',
    short: 'Vakkundige sloopwerkzaamheden waarbij zorgvuldig en gecontroleerd wordt gewerkt.',
    heroTitle: 'Sloopwerkzaamheden in Amsterdam',
    heroLead: 'Vakkundige sloopwerkzaamheden waarbij zorgvuldig en gecontroleerd wordt gewerkt.',
    intro: [
      'Bij een verbouwing of renovatie moet er vaak eerst iets weg voordat er iets nieuws kan komen. Kismet Betonboringen voert sloopwerkzaamheden uit waarbij zorgvuldigheid voorop staat: we verwijderen wat weg moet en laten de rest van de constructie zoveel mogelijk ongemoeid.',
      'Sloopwerk combineren we waar nodig met betonzagen en betonboren. Daardoor kan beton gecontroleerd worden verwijderd en blijft de overlast voor de omgeving beperkt. Wat er precies moet gebeuren, bespreken we vooraf met u.',
    ],
    applicationsTitle: 'Voorbeelden van sloopwerkzaamheden',
    applications: [
      'Verwijderen van betonnen of stenen onderdelen',
      'Gedeeltelijk slopen bij renovatie en verbouw',
      'Voorbereidend sloopwerk voor nieuwe indelingen',
      'Sloopwerk in combinatie met zagen en boren',
    ],
    approachTitle: 'Gecontroleerd slopen',
    approach: [
      'Goed sloopwerk begint met een duidelijke afbakening: wat moet er weg en wat moet blijven staan? We nemen dit samen met u door en kijken naar aandachtspunten zoals de constructie, aanwezige leidingen en de bereikbaarheid van de werkplek. Bij constructieve onderdelen wordt vooraf advies van een constructeur ingewonnen.',
      'Tijdens het werk houden we rekening met de omgeving en met andere partijen in en om het pand. Afspraken over het afvoeren van sloopafval maken we vooraf, zodat er achteraf geen onduidelijkheid is.',
    ],
    benefits: [
      { title: 'Zorgvuldig', text: 'Alleen verwijderen wat weg moet, met respect voor de rest van het pand.' },
      { title: 'Gecontroleerd', text: 'Waar nodig gecombineerd met zagen en boren voor een beheerste aanpak.' },
      { title: 'Heldere afspraken', text: 'Vooraf duidelijkheid over werkzaamheden, planning en afvoer.' },
      { title: 'Persoonlijk contact', text: 'Eén aanspreekpunt en korte communicatielijnen.' },
    ],
    faq: [
      {
        q: 'Wat voor sloopwerk voeren jullie uit?',
        a: 'Wij verzorgen sloopwerkzaamheden aan beton en steenachtige onderdelen, vaak in combinatie met betonzagen en betonboren. Beschrijf uw situatie via WhatsApp of telefonisch, dan laten we weten wat we voor u kunnen doen.',
      },
      {
        q: 'Wie zorgt voor het afvoeren van het sloopafval?',
        a: 'Hoe het afval wordt afgevoerd, spreken we vooraf per opdracht met u af. Zo is vooraf duidelijk wat er wel en niet in de offerte is inbegrepen.',
      },
      {
        q: 'Mag ik een dragende muur laten slopen?',
        a: 'Voor het verwijderen of aanpassen van dragende onderdelen is constructief advies nodig en mogelijk een vergunning. Overleg dit vooraf met een constructeur en uw gemeente. Wij denken graag mee over de uitvoering.',
      },
    ],
    related: ['betonzagen', 'betonboringen'],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const serviceUrl = (slug: string) => `/diensten/${slug}/`;
