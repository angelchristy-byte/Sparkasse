import {
  BriefLetter,
  DigitalReceipt,
  ExpenseCategoryId,
  AccountTx,
  HeimvorteilTx,
  Holding,
  VorteilOffer,
  KlartextNewsItem,
  ParticipatingShop,
  RadarBenefit,
  RadarToggles,
  RegionId,
  Timeframe,
  WalletCard,
  WealthCategoryItem,
} from '../types';

export const DISCLAIMER_TEXT =
  'Konzept-Prototyp eines Studierendenprojekts (HTW Berlin × Sparkasse, AI Promptathon). Kein offizielles Angebot der Sparkasse.';

export const DEMO_BALANCE_EUR = 1284.5;
export const DEMO_NET_INCOME_EUR = 1450;

export const CHART_SERIES: Record<Timeframe, number[]> = {
  '1T': [1278.2, 1279.8, 1279.1, 1281.4, 1282.9, 1283.6, 1284.5],
  '1W': [1241.0, 1249.5, 1255.2, 1262.8, 1270.1, 1278.4, 1284.5],
  '1M': [1165.0, 1188.4, 1204.0, 1228.5, 1249.0, 1268.2, 1284.5],
  '1J': [840.0, 915.0, 980.0, 1055.0, 1130.0, 1212.0, 1284.5],
  Max: [420.0, 590.0, 740.0, 895.0, 1045.0, 1175.0, 1284.5],
};

export const REGIONS: Record<RegionId, { city: string; bonusName: string }> = {
  berlin: { city: 'Berlin', bonusName: 'Kiez-Bonus' },
  koeln: { city: 'Köln', bonusName: 'Veedel-Bonus' },
  muenchen: { city: 'München', bonusName: 'Viertel-Bonus' },
};

export const KLARTEXT_NEWS: KlartextNewsItem[] = [
  {
    id: 'hb-vorsorgedepot',
    source: 'Beispielmeldung · 14.11.2026',
    topic: 'Vorsorge',
    headline:
      'Altersvorsorgedepot: Was die neue geförderte Vorsorge für junge Sparer bedeutet',
    summary:
      'Das geplante Altersvorsorgedepot soll ab 2027 staatlich gefördert werden. Fachleute sehen Chancen, raten aber dazu, Kosten und Anlagestrategie genau zu prüfen.',
    hasFormula: false,
    computeEuroLine: () =>
      'Start für Neuverträge ab 2027, aktuell keine direkte Euro-Auswirkung auf dein Girokonto. Die Sparkasse bewertet politische Vorhaben nicht.',
    computeFormula: () => '',
  },
  {
    id: 'hb-ezb',
    source: 'Beispielmeldung · 13.11.2026',
    topic: 'Geldpolitik & Zinsen',
    headline:
      'EZB: Märkte rechnen mit einem kleinen Zinsschritt im Euroraum',
    summary:
      'Nach der jüngsten Zinspause richtet sich der Blick auf den weiteren Kurs der Notenbank. Das betrifft Tagesgeld, Festgeld und Kredite.',
    hasFormula: true,
    computeEuroLine: ({ tagesgeld }) => {
      const diff = (tagesgeld * 0.0025).toLocaleString('de-DE', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
      return `Bei deinem Tagesgeld (${tagesgeld.toLocaleString('de-DE')} €) entspricht ein Zinsschritt von 0,25 Prozentpunkten rund ${diff} € Unterschied pro Jahr.`;
    },
    computeFormula: ({ tagesgeld }) => {
      const diff = (tagesgeld * 0.0025).toLocaleString('de-DE', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
      return `${tagesgeld.toLocaleString('de-DE')} € × 0,25 % = ${diff} € / Jahr (Sensitivität pro 0,25 Prozentpunkte)`;
    },
  },
  {
    id: 'hb-immobilien',
    source: 'Beispielmeldung · 14.11.2026',
    topic: 'Wohnen & Immobilien',
    headline:
      'Wohnen: Mieten in Großstädten steigen weiter, das Umland holt auf',
    summary:
      'Eine Beispiel-Auswertung zeigt: In vielen Großstädten steigen die Angebotsmieten, im Umland fällt der Anstieg geringer aus.',
    hasFormula: true,
    computeEuroLine: ({ kaltmiete }) => {
      const perYear = kaltmiete * 12;
      const diff4 = kaltmiete * 0.04;
      return `Deine Kaltmiete (${kaltmiete.toLocaleString('de-DE')} €) summiert sich auf ${perYear.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} € im Jahr – jeder Unterschied von 4 % bedeutet ${diff4.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} € pro Monat.`;
    },
    computeFormula: ({ kaltmiete }) => {
      const perYear = kaltmiete * 12;
      const diff4 = kaltmiete * 0.04;
      return `${kaltmiete.toLocaleString('de-DE')} € × 12 = ${perYear.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} € / Jahr | 4 % = ${diff4.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} € / Monat`;
    },
  },
  {
    id: 'hb-energie',
    source: 'Beispielmeldung · 11.11.2026',
    topic: 'Energie & Netze',
    headline:
      'Strom: Netzentgelte könnten im kommenden Jahr leicht steigen',
    summary:
      'Der Ausbau der Stromnetze kostet Geld. Ein Teil davon landet über die Netzentgelte auf der Stromrechnung privater Haushalte.',
    hasFormula: true,
    computeEuroLine: ({ stromKwh }) => {
      const impact = stromKwh * 0.02;
      return `Bei deinem Verbrauch (${stromKwh.toLocaleString('de-DE')} kWh/Jahr) verändern 2 Cent/kWh beim Netz- oder Strompreis deine Jahreskosten um ${impact.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €.`;
    },
    computeFormula: ({ stromKwh }) => {
      const impact = stromKwh * 0.02;
      return `${stromKwh.toLocaleString('de-DE')} kWh × 0,02 € = ${impact.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} € / Jahr`;
    },
  },
  {
    id: 'hb-neobroker',
    source: 'Beispielmeldung · 13.11.2026',
    topic: 'Banking & Börse',
    headline: 'Wertpapierhandel: Neue Handelsplätze verändern den Markt',
    summary:
      'Immer mehr Orders laufen über günstige Handelsplätze. Etablierte Börsen reagieren mit eigenen Angeboten.',
    hasFormula: false,
    computeEuroLine: () =>
      'Betrifft die Abwicklung im Wertpapierhandel; auf dein laufendes Girokonto hat das keine direkte Auswirkung.',
    computeFormula: () => '',
  },
];

export const WALLET_CARDS: WalletCard[] = [
  {
    id: 'pers',
    title: 'Personalausweis',
    subtitle: 'eID · verifiziert',
    status: 'aktiv',
    detail: 'Ausweisdokument (Beispiel) · NFC-Chip bestätigt',
  },
  {
    id: 'stud',
    title: 'Studierendenausweis',
    subtitle: 'Hochschule (Beispiel)',
    status: 'aktiv',
    detail: 'Immatrikulation Wintersemester (Beispiel)',
  },
  {
    id: 'einkommen',
    title: 'Einkommensnachweis',
    subtitle: 'aus Gehaltseingängen erkannt',
    status: 'aktiv',
    detail: 'Durchschnitt 1.450 € netto / Monat (Beispiel)',
  },
];

export const BRIEF_LETTERS: BriefLetter[] = [
  {
    id: 'rundfunk',
    chipLabel: 'Beitragsservice 55,08 €',
    sender: 'ARD ZDF Deutschlandradio Beitragsservice (Beispiel)',
    amount: '55,08 €',
    deadline: '28.11.2026',
    summaryKi:
      'Quartalsbeitrag für drei Monate (18,36 €/Monat). Wenn du BAföG erhältst, kannst du dich rückwirkend oder ab sofort befreien lassen.',
    todo: 'Entweder 55,08 € bis 28.11.2026 überweisen oder Befreiungsantrag im Anspruchs-Radar vorbereiten.',
    actions: ['Überweisung vormerken', 'Befreiung prüfen', 'Frist merken'],
  },
  {
    id: 'finanzamt',
    chipLabel: 'Finanzamt +312 € Erstattung',
    sender: 'Finanzamt Mitte · Steuerbescheid (Beispiel)',
    amount: '+312,00 € Erstattung',
    deadline: 'Einspruch bis 18.12.2026',
    summaryKi:
      'Dein Steuerbescheid weist eine Erstattung von 312 € aus. Falls Fahrtkosten oder Arbeitsmittel fehlen, läuft die Einspruchsfrist bis zum 18.12.2026.',
    todo: 'Prüfen, ob Werbungskosten berücksichtigt wurden. Falls alles stimmt, erfolgt die Gutschrift automatisch.',
    actions: ['Bescheid abhaken', 'Einspruch-Check', 'Belege prüfen'],
  },
  {
    id: 'krankenkasse',
    chipLabel: 'Krankenkasse +4,20 €/Monat',
    sender: 'Gesetzliche Krankenkasse (Beispiel)',
    amount: '+4,20 € / Monat',
    deadline: 'Wechsel bis 31.01.2027',
    summaryKi:
      'Deine Krankenkasse erhöht den Zusatzbeitrag. Dadurch entsteht ein Sonderkündigungsrecht bis zum 31.01.2027.',
    todo: 'Beitragssatz vergleichen. Bei einem Wechsel übernimmt die neue Kasse die Abmeldung.',
    actions: ['Frist speichern', 'Beitrag vergleichen'],
  },
];

export function computeRadarBenefits(toggles: RadarToggles): RadarBenefit[] {
  const list: RadarBenefit[] = [];
  if (toggles.studiere) {
    list.push({
      id: 'bafoeg',
      name: 'BAföG',
      office: 'Studierendenwerk / BAföG-Amt',
    });
  }
  if (toggles.miete && toggles.niedrigesEinkommen) {
    list.push({
      id: 'wohngeld',
      name: 'Wohngeld',
      office: 'Wohngeldstelle der Stadt / des Bezirks',
      note: 'Hinweis: meist ausgeschlossen bei einem bestehenden BAföG-Anspruch dem Grunde nach.',
    });
  }
  if (toggles.niedrigesEinkommen || toggles.studiere) {
    list.push({
      id: 'rundfunk',
      name: 'Befreiung Rundfunkbeitrag',
      office: 'ARD ZDF Deutschlandradio Beitragsservice',
    });
  }
  if (toggles.kind) {
    list.push({
      id: 'kindergeld',
      name: 'Kindergeld',
      office: 'Familienkasse der Bundesagentur für Arbeit',
    });
  }
  return list;
}

export const INITIAL_HEIMVORTEIL_TX: HeimvorteilTx[] = [
  {
    id: 'h-1',
    merchant: 'Bäckerei Krume',
    initial: 'B',
    amountEur: 6.4,
    ratePct: 3,
    dateLabel: 'Heute · Beispiel',
  },
  {
    id: 'h-2',
    merchant: 'Online-Versandhändler',
    initial: 'O',
    amountEur: 39.99,
    ratePct: null,
    note: 'kein lokaler Händler',
    dateLabel: 'Gestern · Beispiel',
  },
  {
    id: 'h-3',
    merchant: 'Buchladen Seitenwind',
    initial: 'B',
    amountEur: 18.0,
    ratePct: 5,
    dateLabel: '12.11. · Beispiel',
  },
  {
    id: 'h-4',
    merchant: 'Café Ecke',
    initial: 'C',
    amountEur: 4.2,
    ratePct: 3,
    dateLabel: '10.11. · Beispiel',
  },
  {
    id: 'h-5',
    merchant: 'Bio-Laden Grünzeug',
    initial: 'B',
    amountEur: 23.15,
    ratePct: 2,
    dateLabel: '08.11. · Beispiel',
  },
];

export const PARTICIPATING_SHOPS: ParticipatingShop[] = [
  {
    id: 'shop-1',
    name: 'Bäckerei Krume (Beispiel)',
    initial: 'B',
    category: 'Bäckerei & Backwaren',
    ratePct: 3,
    sampleAmountEur: 6.4,
  },
  {
    id: 'shop-2',
    name: 'Buchladen Seitenwind (Beispiel)',
    initial: 'B',
    category: 'Bücher & Kultur',
    ratePct: 5,
    sampleAmountEur: 18.0,
  },
  {
    id: 'shop-3',
    name: 'Café Ecke (Beispiel)',
    initial: 'C',
    category: 'Café',
    ratePct: 3,
    sampleAmountEur: 4.2,
  },
  {
    id: 'shop-4',
    name: 'Bio-Laden Grünzeug (Beispiel)',
    initial: 'B',
    category: 'Lebensmittel',
    ratePct: 2,
    sampleAmountEur: 23.15,
  },
];

export const LOCAL_CLUBS = [
  'Jugendfußball SV Nord (Beispiel)',
  'Nachbarschaftsgarten e. V. (Beispiel)',
  'Tierheim um die Ecke (Beispiel)',
];

export const EXPENSE_CATEGORIES: {
  id: ExpenseCategoryId;
  label: string;
  color: string;
}[] = [
  { id: 'lebensmittel', label: 'Lebensmittel', color: '#34C759' },
  { id: 'bargeld', label: 'Bargeld', color: '#64D2FF' },
  { id: 'restaurant', label: 'Restaurant', color: '#FF9F0A' },
  { id: 'vertraege', label: 'Verträge', color: '#0A84FF' },
  { id: 'miete', label: 'Miete', color: '#B79CFF' },
  { id: 'freizeit', label: 'Freizeit', color: '#FF6F61' },
];

export const INITIAL_RECEIPTS: DigitalReceipt[] = [
  {
    id: 'bon-rewe',
    merchant: 'Supermarkt am Kiez (Beispiel)',
    initial: 'R',
    dateLabel: 'Heute · 14:22',
    items: [
      { id: 'i-1', name: 'Bio-Äpfel & Gemüse', subcategory: 'Obst & Gemüse', category: 'lebensmittel', amountEur: 11.2 },
      { id: 'i-2', name: 'Hafermilch & Vollkornbrot', subcategory: 'Grundnahrungsmittel', category: 'lebensmittel', amountEur: 6.35 },
      { id: 'i-3', name: 'Schokolade & Fruchtgummi', subcategory: 'Süßigkeiten', category: 'lebensmittel', amountEur: 5.4 },
      { id: 'i-4', name: 'Nuss-Mix & Kekse', subcategory: 'Süßigkeiten', category: 'lebensmittel', amountEur: 4.2 },
    ],
  },
  {
    id: 'bon-miete',
    merchant: 'Hausverwaltung Nord (Beispiel)',
    initial: 'M',
    dateLabel: '01.11. · Dauerauftrag',
    items: [
      { id: 'i-5', name: 'Kaltmiete Wohnung', subcategory: 'Wohnen', category: 'miete', amountEur: 520.0 },
      { id: 'i-6', name: 'Betriebskosten-Vorauszahlung', subcategory: 'Nebenkosten', category: 'miete', amountEur: 65.0 },
    ],
  },
  {
    id: 'bon-bargeld',
    merchant: 'Sparkasse Geldautomat (Beispiel)',
    initial: 'S',
    dateLabel: 'Gestern · 18:10',
    items: [
      { id: 'i-7', name: 'Bargeldauszahlung', subcategory: 'Abhebung', category: 'bargeld', amountEur: 50.0 },
    ],
  },
  {
    id: 'bon-restaurant',
    merchant: 'Trattoria Bella (Beispiel)',
    initial: 'T',
    dateLabel: '12.11. · 20:15',
    items: [
      { id: 'i-8', name: 'Pasta & Limonade', subcategory: 'Abendessen', category: 'restaurant', amountEur: 18.9 },
      { id: 'i-9', name: 'Tiramisu', subcategory: 'Dessert', category: 'restaurant', amountEur: 5.5 },
    ],
  },
  {
    id: 'bon-vertraege',
    merchant: 'Monatliche Verträge (Beispiel)',
    initial: 'V',
    dateLabel: '05.11. · Lastschrift',
    items: [
      { id: 'i-10', name: 'Deutschlandticket', subcategory: 'ÖPNV', category: 'vertraege', amountEur: 58.0 },
      { id: 'i-11', name: 'Stromabschlag', subcategory: 'Energie', category: 'vertraege', amountEur: 38.0 },
      { id: 'i-12', name: 'Mobilfunk-Tarif', subcategory: 'Handy', category: 'vertraege', amountEur: 14.99 },
    ],
  },
  {
    id: 'bon-freizeit',
    merchant: 'Kino am Ostkreuz (Beispiel)',
    initial: 'K',
    dateLabel: '09.11. · 19:45',
    items: [
      { id: 'i-13', name: 'Kinoticket Abendvorstellung', subcategory: 'Kino', category: 'freizeit', amountEur: 12.5 },
      { id: 'i-14', name: 'Popcorn & Nachos', subcategory: 'Süßigkeiten & Snacks', category: 'freizeit', amountEur: 7.9 },
    ],
  },
  {
    id: 'bon-bio',
    merchant: 'Bio-Laden Grünzeug (Beispiel)',
    initial: 'G',
    dateLabel: '08.11. · 18:05',
    items: [
      { id: 'i-15', name: 'Pasta, Tomaten & Käse', subcategory: 'Kochen', category: 'lebensmittel', amountEur: 17.45 },
      { id: 'i-16', name: 'Dunkle Schokolade 75 %', subcategory: 'Süßigkeiten', category: 'lebensmittel', amountEur: 5.7 },
    ],
  },
];

export const EXTRA_RECEIPTS: DigitalReceipt[] = [
  {
    id: 'bon-spaeti',
    merchant: 'Spätkauf am Kiez (Beispiel)',
    initial: 'S',
    dateLabel: 'Gerade eben · Bon verknüpft',
    items: [
      { id: 'ex-1', name: 'Eis & Gummibärchen', subcategory: 'Süßigkeiten', category: 'lebensmittel', amountEur: 4.9 },
      { id: 'ex-2', name: 'Mineralwasser 1 L', subcategory: 'Getränke', category: 'lebensmittel', amountEur: 2.5 },
    ],
  },
  {
    id: 'bon-cafe',
    merchant: 'Café Ecke (Beispiel)',
    initial: 'C',
    dateLabel: 'Gerade eben · Bon verknüpft',
    items: [
      { id: 'ex-3', name: 'Flat White', subcategory: 'Café', category: 'restaurant', amountEur: 4.2 },
      { id: 'ex-4', name: 'Brownie', subcategory: 'Dessert', category: 'restaurant', amountEur: 3.6 },
    ],
  },
];

export const WEALTH_CATEGORIES: WealthCategoryItem[] = [
  {
    id: 'investieren',
    label: 'Investieren',
    subtitle: 'ETFs & Aktien-Sparplan',
    amountEur: 4850.0,
    color: '#34C759',
  },
  {
    id: 'geldmittel',
    label: 'Geldmittel',
    subtitle: 'Giro & liquide Rücklagen',
    amountEur: DEMO_BALANCE_EUR,
    color: '#0A84FF',
  },
  {
    id: 'erspartes_fonds',
    label: 'Erspartes und Fonds',
    subtitle: 'Tagesgeld & Deka-Fonds',
    amountEur: 5200.0,
    color: '#B79CFF',
  },
  {
    id: 'credit',
    label: 'Credit',
    subtitle: 'Kreditkarte & Ratenrahmen',
    amountEur: -420.0,
    isLiability: true,
    color: '#FF6F61',
  },
  {
    id: 'crypto',
    label: 'Crypto',
    subtitle: 'Bitcoin & Ethereum (Beispiel)',
    amountEur: 1460.0,
    color: '#FF9F0A',
  },
  {
    id: 'verknuepft',
    label: 'Verknüpft',
    subtitle: 'Externe Konten · Multibanking',
    amountEur: 2150.0,
    color: '#64D2FF',
  },
];


// --- Finanzen: sample account transactions (all fictional) ---
export const SAMPLE_IBAN = 'DE00 1005 0000 0000 1234 56';

export const ACCOUNT_TRANSACTIONS: AccountTx[] = [
  {
    id: 'a-1',
    counterparty: 'Werkstudentenjob · Muster GmbH',
    purpose: 'Gehalt November (Beispiel)',
    amountEur: 1450,
    dateLabel: '28.11.',
  },
  {
    id: 'a-2',
    counterparty: 'WG Kreuzberg',
    purpose: 'Miete Dezember (Beispiel)',
    amountEur: -520,
    dateLabel: '01.12.',
  },
  {
    id: 'a-3',
    counterparty: 'Supermarkt am Kiez',
    purpose: 'Kartenzahlung',
    amountEur: -34.87,
    dateLabel: '30.11.',
  },
  {
    id: 'a-4',
    counterparty: 'Deutschlandticket',
    purpose: 'Monatsabo (Beispiel)',
    amountEur: -58,
    dateLabel: '29.11.',
  },
  {
    id: 'a-5',
    counterparty: 'Café Ecke',
    purpose: 'Kartenzahlung · Heimvorteil +3 %',
    amountEur: -4.2,
    dateLabel: '27.11.',
  },
  {
    id: 'a-6',
    counterparty: 'Streamingdienst',
    purpose: 'Abo (Beispiel)',
    amountEur: -12.99,
    dateLabel: '26.11.',
  },
];

// --- Anlegen: sample depot, inspired by S-Neo (fictional products) ---
export const SAMPLE_HOLDINGS: Holding[] = [
  {
    id: 'etf-welt',
    name: 'Welt-Aktien ETF (Beispiel)',
    kind: 'ETF · breit gestreut',
    valueEur: 642.3,
    monthlyEur: 25,
  },
  {
    id: 'etf-nachhaltig',
    name: 'Nachhaltigkeit ETF (Beispiel)',
    kind: 'ETF · ESG-Kriterien',
    valueEur: 188.9,
    monthlyEur: 10,
  },
  {
    id: 'fonds-zins',
    name: 'Zins-Fonds kurz (Beispiel)',
    kind: 'Rentenfonds · geringe Schwankung',
    valueEur: 120,
    monthlyEur: 0,
  },
];

// --- S-Vorteilswelt: sample partner offers (fictional partners) ---
export const VORTEIL_OFFERS: VorteilOffer[] = [
  {
    id: 'kino',
    partner: 'Kiezkino Lichtspiel (Beispiel)',
    category: 'Freizeit',
    benefit: '2 € günstiger',
    detail: 'Pro Ticket bei Zahlung mit der Sparkassen-Card',
  },
  {
    id: 'rad',
    partner: 'Radwerkstatt Speiche (Beispiel)',
    category: 'Mobilität',
    benefit: '10 % Rabatt',
    detail: 'Auf Inspektion und Ersatzteile',
  },
  {
    id: 'sprachkurs',
    partner: 'Sprachschule Babel (Beispiel)',
    category: 'Bildung',
    benefit: '1. Monat gratis',
    detail: 'Deutschkurse für internationale Studierende',
  },
  {
    id: 'reise',
    partner: 'Reiseportal Fernweh (Beispiel)',
    category: 'Reisen',
    benefit: '5 % Cashback',
    detail: 'Gutschrift direkt aufs Girokonto',
  },
];
