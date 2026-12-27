export type Lang = 'en' | 'sr'
type Translation = Record<Lang, string>
const tr = (en: string, sr: string): Translation => ({ en, sr })

export const studio = {
  name: 'Studio Solène',
  city: tr('Belgrade', 'Beograd'),
  country: tr('Serbia', 'Srbija'),
  currency: 'RSD',
  description: tr(
    'Explore Studio Solène, a fictional nail studio in Belgrade. Meet Mila, discover the manicure ritual and browse the lookbook.',
    'Zavirite u Studio Solène, izmišljeni studio za nokte u Beogradu. Upoznajte Milu, otkrijte ritual manikira i pogledajte galeriju.',
  ),
  bookingProviderUrl: null as string | null,
  demo: true,
  samplePrices: true,
  sampleVisit: true,
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Trg+Republike%2C+Beograd%2C+Serbia',
  place: tr('Republic Square', 'Trg republike'),
  hours: [
    { days: tr('Tuesday – Friday', 'Utorak – petak'), time: '10:00 – 19:00' },
    { days: tr('Saturday', 'Subota'), time: '10:00 – 16:00' },
    { days: tr('Sunday & Monday', 'Nedelja i ponedeljak'), time: tr('Closed', 'Zatvoreno') },
  ],
}

export function formatPrice(amount: number, lang: Lang, currency = studio.currency) {
  return new Intl.NumberFormat(lang === 'sr' ? 'sr-Latn-RS' : 'en-US', {
    style: 'currency',
    currency,
    currencyDisplay: 'code',
    minimumFractionDigits: 0,
  }).format(amount)
}

export const sections = ['story', 'services', 'ritual', 'lookbook', 'visit'] as const

export const pictures = {
  hero: {
    size: [1024, 1536],
    title: tr('Sheer almond', 'Badem u boji pudera'),
    alt: tr('Almond nails in translucent blush with fine gold rings in sunlight', 'Nokti bademastog oblika u nežnoružičastoj nijansi i tanko zlatno prstenje na suncu'),
  },
  studio: {
    size: [1024, 1536],
    title: tr('A seat by the window', 'Mesto kraj prozora'),
    alt: tr('Soft light on a stone manicure table, linen chairs and a brass lamp', 'Meka svetlost na kamenom stolu za manikir, stolicama od lana i mesinganoj lampi'),
  },
  founder: {
    size: [1062, 1480],
    title: tr('Meet Mila', 'Upoznajte Milu'),
    alt: tr('Fictional portrait of Mila in a linen shirt beside the studio window', 'Izmišljeni portret Mile u lanenoj košulji kraj prozora studija'),
  },
  craft: {
    size: [1536, 1024],
    title: tr('A steady hand', 'Mirna ruka'),
    alt: tr('A nail artist gently shaping the cuticle line with a fine tool', 'Manikirka pažljivo oblikuje liniju zanoktica finim alatom'),
  },
  'signature-look': {
    size: [1448, 1086],
    title: tr('The fine line', 'Tanka linija'),
    alt: tr('Glossy nude manicure with a single curved line and a tiny gold accent', 'Sjajni manikir u prirodnom tonu sa tankom zakrivljenom linijom i sitnim zlatnim detaljem'),
  },
  'bronze-arc': {
    size: [1400, 933],
    title: tr('Bronze Arc', 'Bronzana linija'),
    alt: tr('Glossy nude nails with refined bronze curved-line accents against warm stone', 'Sjajni nokti u prirodnoj nijansi sa tankim bronzanim linijama na toplom kamenu'),
  },
  'pearl-flow': {
    size: [1400, 933],
    title: tr('Pearl Flow', 'Biserne linije'),
    alt: tr('Soft almond nails with delicate pearl-toned waves against ivory fabric', 'Nokti bademastog oblika sa nežnim bisernim linijama uz tkaninu boje slonovače'),
  },
  'espresso-gloss': {
    size: [1312, 1199],
    title: tr('Espresso Gloss', 'Espreso sjaj'),
    alt: tr('Deep espresso-brown glossy almond nails photographed beside cream knitwear', 'Sjajni nokti bademastog oblika u tamnoj nijansi espresa uz krem pleteninu'),
  },
  'ritual-detail': {
    size: [1536, 1024],
    title: tr('A drop of oil', 'Kap ulja'),
    alt: tr('Amber bottle of nail oil beside a rolled towel and a ceramic dish on travertine', 'Bočica ulja za nokte od ćilibarskog stakla, uvijeni peškir i keramička posuda na travertinu'),
  },
} as const
export type Picture = keyof typeof pictures
export const slides: Picture[] = ['hero', 'signature-look', 'studio']
export const gallery: Picture[] = ['signature-look', 'espresso-gloss', 'bronze-arc', 'pearl-flow']

export const groups = [
  tr('Manicure & structure', 'Manikir i oblikovanje'),
  tr('Care & renewal', 'Nega i obnova'),
  tr('Finishing touches', 'Završni detalji'),
]
export const treatments = [
  { group: 0, name: tr('Signature Manicure', 'Solène manikir'), minutes: 60, price: 3400 },
  { group: 0, name: tr('Builder Gel', 'Gradivni gel'), minutes: 90, price: 4800 },
  { group: 0, name: tr('Structured Gel', 'Strukturni gel'), minutes: 75, price: 4200 },
  { group: 1, name: tr('Nail Restoration', 'Obnova noktiju'), minutes: 45, price: 2900 },
  { group: 1, name: tr('Cuticle Ritual', 'Ritual nege zanoktica'), minutes: 30, price: 1800 },
  { group: 1, name: tr('Removal / Refresh', 'Skidanje i osvežavanje'), minutes: 30, price: 1500 },
  { group: 2, name: tr('Nail Art Detail', 'Oslikavanje noktiju'), minutes: 15, price: 800 },
  { group: 2, name: tr('Chrome Finish', 'Hrom efekat'), minutes: 10, price: 600 },
]
export type Treatment = typeof treatments[number]

const en = {
  nav: { story: 'Our story', services: 'Services', ritual: 'The ritual', lookbook: 'Lookbook', visit: 'Visit' },
  skip: 'Skip to content', language: 'Language', navigation: 'Main navigation', menu: 'Menu',
  back: 'Back to top', open: 'Open image', prev: 'Previous image', next: 'Next image', close: 'Close',
  reserve: 'Reserve', book: 'Reserve a visit', discover: 'Discover the story', explore: 'Explore this look',
  nail: 'Nail studio', title: ['A ritual', 'in detail.'],
  subline: 'Precision, calm, and beauty designed to be remembered.',
  story: ['Beauty as ritual.', 'Precision as care.'],
  storyText: [
    'Studio Solène was created from the belief that beauty rituals should feel grounding, not rushed.',
    'After years of working in busy salon environments, its founder imagined a quieter space—one where precision, atmosphere and personal attention matter equally.',
    'Every detail, from the treatment approach to the studio itself, is shaped around calm, consistency and the feeling of returning to something familiar.',
  ],
  studio: 'The studio', studioTitle: ['A quieter', 'kind of space.'],
  studioText: 'A table turned towards the window. Linen against the skin, the warmth of brass, a small collection of colours within reach. The room is arranged around one conversation at a time.',
  concept: 'Studio concept', seeServices: 'View services',
  services: ['Signature', 'services.'], sample: 'Sample prices and durations',
  servicesText: 'Start with the shape and finish you love. Add a small detail, or leave the colour to speak for itself.',
  add: 'Add-ons', ritualTitle: ['In practiced', 'hands.'],
  steps: [
    ['Listen', 'We begin with your hands as they are. How you use them each day helps guide the length and shape.'],
    ['Prepare', 'A fine file follows the curve of each nail. We work gently around the cuticles and smooth the edges.'],
    ['Refine', 'Colour goes on in thin layers, checked in daylight. A drop of oil and a slow hand massage close the ritual.'],
  ],
  founder: 'The founder', founderTitle: ['Meet', 'Mila.'],
  bio: [
    'Mila remembers the sounds of a busy salon best. The phone ringing, the next chair filling, the question of colour asked before a coat was even off.',
    'In imagining Solène, she started with a single change. She left time at the beginning of each visit to sit together, look at a few shades in the light and talk about the week ahead.',
  ],
  fictional: 'Mila is a fictional founder. Her story and illustrated portrait were created for this portfolio.',
  gallery: ['The', 'lookbook.'], collection: 'Selected details', galleryLabel: 'Lookbook viewer', galleryBook: 'Reserve this look',
  galleryNote: 'Manicure concepts created with AI for this fictional studio.',
  invitation: 'Reservations', invite: ['A moment', 'of your own.'],
  inviteText: 'Explore a visit to Solène, from the first shape to the last drop of oil.',
  preview: 'Booking preview', demo: 'Demo only',
  demoText: 'This is a portfolio demo. No real appointment can be made. Live booking will be connected to the salon’s booking provider.',
  return: 'Back to the studio', noBooking: 'Fictional portfolio concept / No real appointments available',
  notes: ['Visit', 'notes.'], faqLabel: 'Common questions',
  faq: [
    ['Which treatment should I choose?', 'For shaping and colour, start with the Signature Manicure. Structured Gel gives natural nails extra support. Builder Gel can add length or rebuild a corner.'],
    ['How much time should I set aside?', 'The sample menu shows a duration for each service. Allow extra time for removal, art or a chrome finish. Scheduling is unavailable in this demo.'],
    ['How should I prepare for a visit?', 'Bring your hands as they are. Leave the cuticles untouched and save a photo if you have a colour or shape in mind.'],
    ['What if I already have gel on?', 'Allow time for professional removal before a fresh set. Avoid peeling gel off at home, as it can take layers of the natural nail with it.'],
    ['How can I care for my nails afterwards?', 'Massage a drop of oil into your cuticles each evening. Wear gloves for washing up and use a fine file to soften any rough edges.'],
  ],
  visit: 'Visit the studio', sampleHours: 'Sample hours', hours: 'Hours', example: 'Example location',
  exampleText: 'The square is a reference point only. This fictional studio has no physical address.',
  map: 'Open in Google Maps', footer: 'Footer navigation',
}

const sr: typeof en = {
  nav: { story: 'Naša priča', services: 'Usluge', ritual: 'Ritual', lookbook: 'Galerija', visit: 'Poseta' },
  skip: 'Pređi na sadržaj', language: 'Jezik', navigation: 'Glavna navigacija', menu: 'Meni',
  back: 'Nazad na vrh', open: 'Otvori fotografiju', prev: 'Prethodna fotografija', next: 'Sledeća fotografija', close: 'Zatvori',
  reserve: 'Zakaži', book: 'Zakaži posetu', discover: 'Otkrij priču', explore: 'Istraži ovaj stil',
  nail: 'Studio za nokte', title: ['Ritual u', 'svakom detalju.'],
  subline: 'Preciznost, mir i lepota oblikovani da se pamte.',
  story: ['Lepota kao ritual.', 'Preciznost kao briga.'],
  storyText: [
    'Studio Solène je nastao iz uverenja da rituali lepote treba da donesu mir, a ne žurbu.',
    'Posle godina rada u užurbanim salonima, osnivačica je zamislila mirniji prostor — mesto gde su preciznost, atmosfera i lična pažnja podjednako važni.',
    'Svaki detalj, od pristupa tretmanu do izgleda studija, oblikovan je oko mira, doslednosti i osećaja da se vraćate nečemu poznatom.',
  ],
  studio: 'Studio', studioTitle: ['Prostor', 'za predah.'],
  studioText: 'Sto okrenut prema prozoru. Dodir lana, toplina mesinga i mali izbor boja nadohvat ruke. Prostor je osmišljen tako da se u njemu uvek čuje samo jedan razgovor.',
  concept: 'Koncept studija', seeServices: 'Pogledaj usluge',
  services: ['Naši', 'tretmani.'], sample: 'Primeri cena i trajanja',
  servicesText: 'Počnite od oblika i završnog sjaja koji volite. Dodajte sitan detalj ili pustite da boja govori sama za sebe.',
  add: 'Dodaci', ritualTitle: ['U veštim', 'rukama.'],
  steps: [
    ['Razgovor', 'Počinjemo od vaših ruku. Razgovaramo o tome kako ih koristite tokom dana i zajedno biramo dužinu i oblik noktiju.'],
    ['Priprema', 'Finom turpijom pratimo liniju svakog nokta. Pažljivo negujemo zanoktice i zaglađujemo ivice.'],
    ['Završni dodir', 'Boju nanosimo u tankim slojevima i proveravamo je na dnevnom svetlu. Ritual se završava kapljicom ulja i laganom masažom šaka.'],
  ],
  founder: 'Osnivačica', founderTitle: ['Upoznajte', 'Milu.'],
  bio: [
    'Od svega u užurbanom salonu Mila najbolje pamti zvuke. Zvono telefona, pomeranje susedne stolice, pitanje o boji laka pre nego što bi klijentkinja stigla da skine kaput.',
    'Dok je zamišljala Solène, počela je od jedne male promene. Na početku svake posete ostavila je vreme za zajedničko biranje nijansi na dnevnom svetlu i razgovor o nedelji pred nama.',
  ],
  fictional: 'Mila je izmišljena osnivačica. Njena priča i ilustrovani portret stvoreni su za ovaj portfolio.',
  gallery: ['Naša', 'galerija.'], collection: 'Odabrani detalji', galleryLabel: 'Pregled galerije', galleryBook: 'Zakaži ovaj stil',
  galleryNote: 'Ideje za manikir osmišljene uz pomoć veštačke inteligencije za ovaj izmišljeni studio.',
  invitation: 'Zakazivanje', invite: ['Trenutak', 'za sebe.'],
  inviteText: 'Zavirite u studio Solène, od prvog poteza turpije do poslednje kapi ulja.',
  preview: 'Pregled zakazivanja', demo: 'Samo demonstracija',
  demoText: 'Ovo je demonstracija za portfolio. Stvarni termin nije moguće zakazati. Zakazivanje će biti povezano sa servisom koji salon koristi.',
  return: 'Nazad u studio', noBooking: 'Izmišljeni koncept za portfolio / Stvarni termini nisu dostupni',
  notes: ['Pre', 'posete.'], faqLabel: 'Česta pitanja',
  faq: [
    ['Koji tretman da izaberem?', 'Za oblikovanje i boju izaberite Solène manikir. Strukturni gel daje dodatnu potporu prirodnim noktima, a gradivni gel omogućava produžavanje ili popravku ugla nokta.'],
    ['Koliko vremena da izdvojim?', 'U primeru cenovnika navedeno je trajanje svake usluge. Za skidanje gela, oslikavanje ili hrom efekat predvidite dodatno vreme. U ovoj demonstraciji zakazivanje nije dostupno.'],
    ['Kako da se pripremim za dolazak?', 'Dođite bez posebne pripreme. Nemojte seći zanoktice. Ako već imate na umu neku nijansu ili oblik, sačuvajte fotografiju.'],
    ['Šta ako već imam gel na noktima?', 'Pre novog manikira predvidite vreme za stručno skidanje gela. Ne odlepljujte gel kod kuće jer tako možete oštetiti površinu prirodnog nokta.'],
    ['Kako da negujem nokte posle tretmana?', 'Svake večeri umasirajte kap ulja u zanoktice. Nosite rukavice kada perete sudove, a neravne ivice zagladite finom turpijom.'],
  ],
  visit: 'Poseta studiju', sampleHours: 'Primer radnog vremena', hours: 'Radno vreme', example: 'Primer lokacije',
  exampleText: 'Trg je samo orijentir. Ovaj izmišljeni studio nema fizičku adresu.',
  map: 'Otvori u Google mapama', footer: 'Navigacija u podnožju',
}

export const copy = { en, sr }
