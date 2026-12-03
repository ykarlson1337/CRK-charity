// Single source for event facts, prices, packages, contacts and history.
// Prices appear on the home page, the sponsor page and in the booking form,
// so they must only be edited here.
//
// Copy in [square brackets] is a placeholder waiting for a decision from
// the club (see docs/README.md). Production builds fail while any remain.

export const flags = {
  /** Set to true when the title sponsorship is sold. Shows "Præsenteret af". */
  titelsponsorSolgt: false,
  /** Set to true when the 2027 beneficiary has been announced. */
  formaalAnnonceret: false,
  /** Let search engines index the site. Keep false while [placeholders]
   *  are visible; `npm run build` lists the ones left. */
  indexable: false,
};

export const event = {
  name: 'Charlottenlund Rotary Charity Golf',
  shortName: 'Charity Golf',
  club: 'Charlottenlund Rotary Klub',
  year: 2027,
  dateIso: '2027-06-25',
  dateLabel: 'Fredag 25. juni 2027',
  dateLabelLower: 'fredag 25. juni 2027',
  dateShort: '25. juni 2027',
  venue: 'Smørum Golfklub',
  dinnerVenue: 'Restaurant Kongemosen',
  deadlineLabel: '1. april 2027',
  titleSponsor: '[Firma]',
  beneficiary: '[modtager]',
  beneficiaryAnnounceDate: '[dato]',
  vatNote: 'Alle priser er uden moms, da Charity Golf arrangeres af en velgørende forening.',
  replyDays: '[antal]',
  clubAddress: '[Adresse]',
  clubCvr: '[CVR]',
  clubEmail: '[Fælles e-mail]',
  prospectUrl: '/charity-golf-2027-sponsorprospekt.pdf',
};

export function formatKr(amount: number): string {
  return `${amount.toLocaleString('da-DK')} kr.`;
}

export type Contact = { name: string; phone: string };

export const contacts: Contact[] = [
  { name: 'Mads Vibe-Hastrup', phone: '53 71 62 66' },
  { name: 'Nicolai Karhof', phone: '20 37 60 23' },
  { name: 'Keld Østergaard Christensen', phone: '50 70 80 74' },
  { name: 'Lasse Jensen', phone: '23 60 96 88' },
];

export function telHref(phone: string): string {
  return `tel:+45${phone.replace(/\s+/g, '')}`;
}

/** Times of day used in the program and repeated in copy elsewhere. */
export const times = {
  registration: '07:30',
  gunstart: '09:00',
  par3Breakfast: '09:00',
  par3Training: '10:00',
  par3Gunstart: '11:00',
  par3Putting: '13:30',
  lunch: '14:30',
  galaWelcome: '17:30',
  party: '22:00',
};

/** Anything that can be booked and shown as a card on the home page.
 *  `id` is the booking form value and the data-package attribute on buttons. */
export type Offer = {
  id: string;
  name: string;
  price: number;
  /** Shown under the price, e.g. "pr. person". */
  priceNote?: string;
  badge: string;
  featured?: boolean;
  /** Short bullet points used on the home page cards. */
  points: string[];
  cta: string;
};

export type PackageTier = 'title' | 'partner' | 'hole' | 'team' | 'par3' | 'charity';

export type Package = Offer & {
  id: PackageTier;
  /** False for packages without golf and gala dinner (Charity Sponsor). */
  withGala: boolean;
  /** Line under the price on the sponsor page. */
  tagline: string;
  /** Full list of what the package includes (sponsor page). */
  details: string[];
  /** One-line summary for the mobile overview on the sponsor page. */
  overview: string;
  /** Panel colour on the sponsor page (darker = more visibility). */
  panel: 'forest-950' | 'forest-900' | 'forest-800' | 'forest-700';
};

export const packages: Record<PackageTier, Package> = {
  title: {
    id: 'title',
    withGala: true,
    name: 'Titelsponsor',
    price: 50000,
    badge: 'Kun én',
    featured: true,
    points: [
      'Jeres navn i titlen: [Firma] Charity Golf 2027',
      'Logo på hjemmeside, scorekort, borde og scene',
      'Flag, skilte og produkter på banen',
      '1 hold à 4 inkl. gallamiddag',
    ],
    tagline: 'Hele dagen bærer jeres navn. Der er kun én.',
    details: [
      'Firmanavnet som titel: [Firma] Charity Golf 2027',
      'Logo på hjemmesiden og på scorekortet',
      'Logo på bordene og scenen ved gallamiddagen',
      'Flag og skilte på banen samt fremvisning af produkter',
      '1 hold à 4 personer inkl. gallamiddag, værdi 11.000 kr.',
    ],
    overview: 'Navn i titlen. Logo på web, scorekort, borde og scene. Flag, skilte og produkter på banen. 1 hold à 4.',
    panel: 'forest-950',
    cta: 'Vælg titelsponsor',
  },
  partner: {
    id: 'partner',
    withGala: true,
    name: 'Partnersponsor',
    price: 25000,
    badge: 'Stærk synlighed',
    points: [
      'Logo på hjemmesiden og ved scenen',
      'Logo eller flag på 3 huller',
      '1 hold à 4 inkl. gallamiddag',
    ],
    tagline: 'Synlige på banen og ved middagen.',
    details: [
      'Logo på hjemmesiden',
      'Logo ved scenen under gallamiddagen',
      'Logo eller flag på 3 huller på banen',
      '1 hold à 4 personer inkl. gallamiddag, værdi 11.000 kr.',
    ],
    overview: 'Logo på web og ved scenen. Logo eller flag på 3 huller. 1 hold à 4.',
    panel: 'forest-900',
    cta: 'Vælg partnersponsor',
  },
  hole: {
    id: 'hole',
    withGala: true,
    name: 'Hulsponsor',
    price: 21000,
    badge: 'På banen',
    points: ['Flag eller logo på ét hul, som alle hold passerer', '1 hold à 4 inkl. gallamiddag'],
    tagline: 'Jeres logo der, hvor spillerne står.',
    details: [
      'Flag eller logo på ét hul på banen',
      'Synlig for alle hold, der passerer hullet',
      '1 hold à 4 personer inkl. gallamiddag, værdi 11.000 kr.',
    ],
    overview: 'Logo eller flag på 1 hul. 1 hold à 4.',
    panel: 'forest-800',
    cta: 'Vælg hulsponsor',
  },
  team: {
    id: 'team',
    withGala: true,
    name: 'Holdsponsor',
    price: 11000,
    badge: 'Golf og galla',
    points: ['1 hold à 4 på 18 huller', 'Morgenmad, frokost og præmier', 'Gallamiddag for 4'],
    tagline: 'Hele dagen for fire, fra første tee til gallamiddagen.',
    details: [
      '1 hold à 4 personer på 18-hullersbanen',
      'Morgenmad, frokost og forplejning på banen',
      'Præmier til de bedste hold',
      'Gallamiddag for 4 med velkomstdrink og tre retter',
    ],
    overview: '1 hold à 4 på 18 huller.',
    panel: 'forest-700',
    cta: 'Vælg holdsponsor',
  },
  par3: {
    id: 'par3',
    withGala: true,
    name: 'Par 3-pakke',
    price: 8000,
    badge: 'Nybegyndere',
    points: ['4 pladser i par 3-turneringen', 'Træning med professionelle trænere', 'Gallamiddag for 4'],
    tagline: 'For fire nybegyndere: golf om dagen, galla om aftenen.',
    details: [
      '4 pladser i par 3-turneringen',
      'Træning med professionelle trænere',
      `Morgenmad kl. ${times.par3Breakfast}, træning kl. ${times.par3Training} og gunstart kl. ${times.par3Gunstart}`,
      'Puttekonkurrence, frokost og præmier',
      'Gallamiddag for 4 med velkomstdrink og tre retter',
    ],
    overview: '4 pladser på par 3 med træning.',
    panel: 'forest-700',
    cta: 'Vælg par 3-pakke',
  },
  charity: {
    id: 'charity',
    withGala: false,
    name: 'Charity Sponsor',
    price: 5000,
    badge: 'Nyhed',
    points: ['Reklame på hjemmesiden', 'Logo i auktionskataloget'],
    tagline: 'Støt det gode formål og bliv set, også uden at spille med.',
    details: [
      'Reklame for jeres virksomhed på hjemmesiden',
      'Logo i auktionskataloget til gallamiddagen',
      'Golf og gallamiddag er ikke med, men kan købes ved siden af',
    ],
    overview: 'Reklame på hjemmesiden. Logo i auktionskataloget.',
    panel: 'forest-700',
    cta: 'Vælg Charity Sponsor',
  },
};

/** Booking options that are not sponsor packages. */
export const teamNoDinner: Offer = {
  id: 'team-no-dinner',
  name: 'Hold uden galla',
  price: 8000,
  badge: 'Kun golf',
  points: ['1 hold à 4 på 18 huller', 'Morgenmad, frokost og præmier', 'Gallamiddag kan tilkøbes'],
  cta: 'Vælg hold uden galla',
};

export const par3Seat: Offer = {
  id: 'par3-seat',
  name: 'Par 3-plads',
  price: 1250,
  priceNote: 'pr. person',
  badge: 'Nybegyndere',
  points: ['1 plads i par 3-turneringen', 'Morgenmad, træning, frokost og præmier', 'Gallamiddag kan tilkøbes'],
  cta: 'Vælg par 3-plads',
};

export const dinnerSeat: Offer = {
  id: 'dinner',
  name: 'Gallamiddag',
  price: 750,
  priceNote: 'pr. person ekskl. drikkevarer',
  badge: 'Kun galla',
  points: [`Velkomstdrink kl. ${times.galaWelcome}`, 'Tre retter, underholdning og to auktioner', `Fest fra kl. ${times.party}`],
  cta: 'Vælg gallamiddag',
};

/** Home page rows. */
export const playPackages: Offer[] = [packages.team, teamNoDinner, packages.par3];
export const soloOffers: Offer[] = [par3Seat, dinnerSeat];
export const visibilityPackages: Package[] = [packages.title, packages.partner, packages.hole, packages.charity];
/** Sponsor page order (highest price first). */
export const allPackages: Package[] = [
  packages.title,
  packages.partner,
  packages.hole,
  packages.team,
  packages.par3,
  packages.charity,
];
/** Everything that can be booked, for structured data. */
export const allOffers: Offer[] = [...allPackages, teamNoDinner, ...soloOffers];

/** Options for the booking form, in the order shown in the dropdown.
 *  `value` matches the data-package attribute on package buttons. */
export const bookingOptions: { value: string; label: string }[] = [
  ...[...allPackages, teamNoDinner, ...soloOffers].map((p) => ({ value: p.id, label: `${p.name} · ${formatKr(p.price)}` })),
  { value: 'auction', label: 'Auktionsdonation' },
  { value: 'other', label: 'Andet' },
];

export type ProgramItem = { time: string; title: string; note?: string };
export type ProgramTrack = { id: string; title: string; place: string; items: ProgramItem[] };

/** The day in three tracks: 18 holes, par 3 and the gala dinner. */
export const program: ProgramTrack[] = [
  {
    id: '18-huller',
    title: '18 huller',
    place: 'Smørum Golfklub',
    items: [
      { time: times.registration, title: 'Registrering og morgenmad' },
      { time: times.gunstart, title: 'Gunstart' },
      { time: times.lunch, title: 'Frokost og præmier' },
      { time: '15:30', title: 'Tak for golf' },
    ],
  },
  {
    id: 'par-3',
    title: 'Par 3',
    place: 'Smørum Golfklub',
    items: [
      { time: times.par3Breakfast, title: 'Morgenmad' },
      { time: times.par3Training, title: 'Træning' },
      { time: times.par3Gunstart, title: 'Gunstart' },
      { time: times.par3Putting, title: 'Puttekonkurrence' },
      { time: times.lunch, title: 'Frokost og præmier' },
      { time: '15:30', title: 'Tak for golf' },
    ],
  },
  {
    id: 'galla',
    title: 'Gallamiddag',
    place: 'Restaurant Kongemosen',
    items: [
      { time: times.galaWelcome, title: 'Velkomstdrink' },
      { time: '18:00', title: 'Toastmasteren byder velkommen' },
      { time: '18:15', title: 'Forret' },
      { time: '18:45', title: '1. auktion', note: 'Henriette modtager donationen fra 2025' },
      { time: '19:30', title: 'Hovedret' },
      { time: '20:15', title: 'Underholdning' },
      { time: '20:45', title: '2. auktion' },
      { time: '21:30', title: 'Dessert' },
      { time: times.party, title: 'Fest' },
    ],
  },
];

/** Auction lots announced so far, with their minimum value. */
export const auctionLots: { name: string; detail?: string; valueKr: number }[] = [
  { name: 'Karhof Bolig', detail: 'Mæglersalær', valueKr: 80000 },
  { name: 'Wilson', detail: 'Fuldt sæt golfkøller med bag', valueKr: 15000 },
  { name: 'Zoran Maleri', valueKr: 35000 },
];

export type HistoryYear = {
  year: number;
  venue: string;
  teams: string;
  raised: string;
  beneficiary: string;
  photo?: boolean;
};

/** Newest first. */
export const history: HistoryYear[] = [
  {
    year: 2027,
    venue: 'Smørum Golfklub, fredag 25. juni',
    teams: '[antal] hold',
    raised: '',
    beneficiary: 'Modtager offentliggøres [dato]',
  },
  {
    year: 2026,
    venue: 'Hornbæk Golfklub, 18. maj',
    teams: '20 hold, udsolgt',
    raised: formatKr(235000),
    beneficiary: '[modtager]',
  },
  {
    year: 2025,
    venue: 'Hornbæk Golfklub',
    teams: '22 hold, udsolgt',
    raised: formatKr(191311),
    beneficiary: 'Legeheltene/Børneulykkesfonden',
    photo: true,
  },
  {
    year: 2024,
    venue: 'Roskilde Golfklub',
    teams: '18 hold, udsolgt',
    raised: formatKr(25000),
    beneficiary: 'Røde Kors',
  },
];

export const totals = {
  /** 2024 + 2025 + 2026: 25.000 + 191.311 + 235.000. */
  donatedKr: 451311,
  players: 240,
  teams: 60,
};

export const handoverCaption =
  '13. maj 2026: 191.311 kr. overrakt til Legeheltene/Børneulykkesfonden. Fra venstre: Thomas Friisnæs, Nicolai Karhof, Henriette Madsen og Henrik Knakkergaard.';

export const faq = [
  {
    q: 'Skal man have et handicap for at spille med?',
    a: 'I holdturneringen skal alle have gyldigt DGU-kort, og der spilles med fuldt handicap. I par 3-turneringen kan alle være med, og I får undervisning før start. [Bekræft at par 3 ikke kræver DGU-kort.]',
  },
  {
    q: 'Hvordan spilles holdturneringen?',
    a: `Hold på fire spiller bedst bold: de tre bedste stableford-scorer på hvert hul tæller. Alle hold starter samtidig kl. ${times.gunstart} fra hvert sit hul. [Bekræft formatet for 2027.]`,
  },
  {
    q: 'Hvad er med i prisen?',
    a: 'Golfpladserne inkluderer morgenmad, frokost, forplejning på banen og præmier. Gallamiddagen inkluderer velkomstdrink og tre retter, men ikke drikkevarer.',
  },
  {
    q: 'Kan vi være med, hvis vi ikke er fire?',
    a: `På par 3-banen kan I tilmelde jer én ad gangen for ${formatKr(par3Seat.price)} pr. person. [Afklares: kan enkeltspillere på 18 huller sættes sammen til hold?]`,
  },
  {
    q: 'Kan man komme til gallamiddagen uden at spille golf?',
    a: `Ja. En plads til gallamiddagen koster ${formatKr(dinnerSeat.price)} pr. person ekskl. drikkevarer.`,
  },
  {
    q: 'Hvordan betaler vi?',
    a: 'I får en faktura, når vi har bekræftet jeres booking. Alle priser er uden moms, da Charity Golf arrangeres af en velgørende forening. [Afklares: betalingsfrist.]',
  },
  { q: 'Hvad hvis vi må melde afbud?', a: '[Afklares.]' },
  { q: 'Er der dresscode til gallamiddagen?', a: '[Afklares.]' },
];

/** Main navigation. Hash links point at sections on the home page. */
export const nav = [
  { label: 'Program', href: '/#program' },
  { label: 'Priser', href: '/#priser' },
  { label: 'Sponsorer', href: '/sponsor' },
  { label: 'Formålet', href: '/#formaal' },
  { label: 'Praktisk', href: '/praktisk' },
  { label: 'Kontakt', href: '/#kontakt' },
];

/** Link to the booking form with a package preselected. */
export function bookHref(packageId?: string): string {
  return packageId ? `/?pakke=${packageId}#kontakt` : '/#kontakt';
}

/** Sponsor page: comparison table. Empty string means the package does not include it. */
export const comparisonColumns = ['Navn i titlen', 'Hjemmeside', 'Scorekort', 'Ved middagen', 'På banen', 'Golf'];

export const comparison: Record<PackageTier, string[]> = {
  title: ['Ja', 'Logo', 'Logo', 'Logo på borde og scene', 'Flag, skilte og produkter', '1 hold à 4, 18 huller'],
  partner: ['', 'Logo', '', 'Logo ved scenen', 'Logo eller flag på 3 huller', '1 hold à 4, 18 huller'],
  hole: ['', '', '', '', 'Logo eller flag på 1 hul', '1 hold à 4, 18 huller'],
  team: ['', '', '', '', '', '1 hold à 4, 18 huller'],
  par3: ['', '', '', '', '', '4 pladser på par 3 med træning'],
  charity: ['', 'Reklame', '', 'Logo i auktionskataloget', '', ''],
};

/** Sponsor page: who sponsors meet. */
export const audience = {
  intro:
    'Erhvervsliv og golfspillere: [antal] hold på 18 huller, op til 36 nybegyndere på par 3 og [antal] gæster til gallamiddagen. Turneringen har været udsolgt i 2024, 2025 og 2026.',
  stats: [
    { value: '[antal]', label: 'hold på 18-hullersbanen' },
    { value: '36', label: 'pladser til nybegyndere på par 3' },
    { value: 'Udsolgt', label: 'i 2024, 2025 og 2026' },
  ],
};

export const sponsorSteps = [
  'Send en forespørgsel, eller ring til en af os.',
  'Vi bekræfter og sender faktura.',
  'I sender logo i [format] senest [dato].',
  `Vi ses ${event.dateLabel.charAt(0).toLowerCase()}${event.dateLabel.slice(1)} på ${event.venue}.`,
];

/** Practical info page. */
export const tournament = [
  {
    title: 'Format',
    text: 'Hold på fire spiller bedst bold: de tre bedste stableford-scorer på hvert hul tæller. Formatet passer til blandede niveauer, fordi alle bidrager.',
  },
  {
    title: 'Start',
    text: `Registrering og morgenmad kl. ${times.registration}. Gunstart kl. ${times.gunstart}, hvor alle hold starter samtidig fra hvert sit hul.`,
  },
  { title: 'Handicap', text: 'Gyldigt DGU-kort. Der spilles med fuldt handicap.' },
  { title: 'Tee', text: '[Tee for damer og herrer på Smørum Golfklub]' },
  {
    title: 'Spilletempo',
    text: 'Højst 4 timer og 30 minutter for 18 huller. Marshals er på banen for at holde tempoet.',
  },
  {
    title: 'Præmier',
    text: 'Præmier til de tre bedste hold, nærmest hullet på alle par 3-huller og længste drive i fairway.',
  },
];

export const holeInOne = {
  hole: '[hul]',
  prizeKr: 100000,
  note: "Pro'er kan ikke vinde diamanten.",
};

export const par3Points = [
  `Morgenmad kl. ${times.par3Breakfast}`,
  `Træning med professionelle trænere kl. ${times.par3Training}`,
  `Gunstart kl. ${times.par3Gunstart} og puttekonkurrence kl. ${times.par3Putting}`,
  `Frokost og præmier kl. ${times.lunch}`,
  'Plads til 36 deltagere',
  '[DGU-kort: afklares]',
];

export const gala = {
  time: times.galaWelcome,
  text: `Velkomstdrink, toastmaster, tre retter, underholdning og to auktioner til fordel for det gode formål. Fra kl. ${times.party} er der fest.`,
  facts: [
    { term: 'Pris', value: `${formatKr(dinnerSeat.price)} pr. person ekskl. drikkevarer` },
    { term: 'Adresse', value: '[Adresse]' },
    { term: 'Dresscode', value: '[Afklares]' },
  ],
};

export const transport = [
  { title: 'Parkering', text: '[Parkering på Smørum Golfklub]' },
  { title: 'Fra banen til middagen', text: '[Transport fra Smørum Golfklub til Restaurant Kongemosen]' },
];
