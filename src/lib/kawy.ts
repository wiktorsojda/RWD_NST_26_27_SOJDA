// Katalog kaw palarni – wspólne dane dla sklep.html (i później produkt.html).

export type Przeznaczenie = 'przelew' | 'espresso' | 'omni';
export type Obrobka = 'washed' | 'natural' | 'honey' | 'pulped';
export type Region = 'afryka' | 'ameryka';

export interface Kawa {
  id: string;
  nazwa: string;
  kraj: string;
  region: Region;
  obrobka: Obrobka;
  obrobkaNazwa: string;
  przeznaczenie: Przeznaczenie;
  sca: number;
  wysokosc: string;
  nuty: string[];
  wypal: string;
  cena250: number;
  cena1000: number;
  zdjecie: string;
  alt: string;
  opis?: string;
}

export const PRZEZNACZENIA: { id: Przeznaczenie; nazwa: string }[] = [
  { id: 'przelew', nazwa: 'Przelew' },
  { id: 'espresso', nazwa: 'Espresso' },
  { id: 'omni', nazwa: 'Omni' },
];

export const OBROBKI: { id: Obrobka; nazwa: string }[] = [
  { id: 'washed', nazwa: 'Washed' },
  { id: 'natural', nazwa: 'Natural' },
  { id: 'honey', nazwa: 'Honey' },
  { id: 'pulped', nazwa: 'Pulped natural' },
];

export const REGIONY: { id: Region; nazwa: string }[] = [
  { id: 'afryka', nazwa: 'Afryka' },
  { id: 'ameryka', nazwa: 'Ameryka Pd. i Śr.' },
];

export const WYROZNIONA: Kawa = {
  id: 'yirgacheffe-worka-sakaro',
  nazwa: 'Yirgacheffe Worka Sakaro',
  kraj: 'Etiopia',
  region: 'afryka',
  obrobka: 'washed',
  obrobkaNazwa: 'Washed',
  przeznaczenie: 'przelew',
  sca: 88.5,
  wysokosc: '2100 m n.p.m.',
  nuty: ['Bergamotka', 'Jaśmin', 'Biała brzoskwinia'],
  wypal: '2026-12-15',
  cena250: 68,
  cena1000: 236,
  zdjecie: 'kawa-yirgacheffe.jpg',
  alt: 'Papierowa paczka kawy Yirgacheffe Worka Sakaro na kamiennej desce z rozsypanymi ziarnami',
  opis:
    'Jasny, niezwykle czysty wypał z południa Etiopii. W filiżance dominuje świeża bergamotka, kwiat jaśminu i soczysta biała brzoskwinia.',
};

export const KAWY: Kawa[] = [
  {
    id: 'huila-el-paraiso',
    nazwa: 'Huila El Paraíso',
    kraj: 'Kolumbia',
    region: 'ameryka',
    obrobka: 'natural',
    obrobkaNazwa: 'Natural',
    przeznaczenie: 'espresso',
    sca: 87.5,
    wysokosc: '1850 m n.p.m.',
    nuty: ['Ciemna śliwka', 'Kakao', 'Palony karmel'],
    wypal: '2026-12-15',
    cena250: 74,
    cena1000: 258,
    zdjecie: 'kawa-huila.jpg',
    alt: 'Ziarna kawy Huila El Paraíso z miedzianą miarką na ciemnym drewnie',
  },
  {
    id: 'huehuetenango-finca',
    nazwa: 'Huehuetenango Finca',
    kraj: 'Gwatemala',
    region: 'ameryka',
    obrobka: 'honey',
    obrobkaNazwa: 'Honey',
    przeznaczenie: 'omni',
    sca: 86.5,
    wysokosc: '1900 m n.p.m.',
    nuty: ['Pieczone jabłko', 'Orzech laskowy', 'Miód'],
    wypal: '2026-12-14',
    cena250: 64,
    cena1000: 222,
    zdjecie: 'kawa-huehuetenango.jpg',
    alt: 'Świeżo wypalone ziarna Huehuetenango Finca w sicie chłodzącym',
  },
  {
    id: 'guji-hambela',
    nazwa: 'Guji Hambela',
    kraj: 'Etiopia',
    region: 'afryka',
    obrobka: 'natural',
    obrobkaNazwa: 'Natural',
    przeznaczenie: 'przelew',
    sca: 88.0,
    wysokosc: '2200 m n.p.m.',
    nuty: ['Borówka', 'Hibiskus', 'Mleczna czekolada'],
    wypal: '2026-12-15',
    cena250: 72,
    cena1000: 250,
    zdjecie: 'droga-2-obrobka.jpg',
    alt: 'Afrykańskie łóżka suszarnicze z kawą Guji Hambela o zachodzie słońca',
  },
  {
    id: 'cerrado-mineiro',
    nazwa: 'Cerrado Mineiro',
    kraj: 'Brazylia',
    region: 'ameryka',
    obrobka: 'pulped',
    obrobkaNazwa: 'Pulped natural',
    przeznaczenie: 'espresso',
    sca: 85.5,
    wysokosc: '1150 m n.p.m.',
    nuty: ['Prażony migdał', 'Nugat', 'Gorzka czekolada'],
    wypal: '2026-12-14',
    cena250: 58,
    cena1000: 198,
    zdjecie: 'blog-crack.jpg',
    alt: 'Filiżanka espresso z Cerrado Mineiro obok rozsypanych ziaren',
  },
  {
    id: 'nyeri-karatina-aa',
    nazwa: 'Nyeri Karatina AA',
    kraj: 'Kenia',
    region: 'afryka',
    obrobka: 'washed',
    obrobkaNazwa: 'Washed',
    przeznaczenie: 'przelew',
    sca: 88.5,
    wysokosc: '1800 m n.p.m.',
    nuty: ['Czarna porzeczka', 'Czerwony grejpfrut', 'Rabarbar'],
    wypal: '2026-12-15',
    cena250: 78,
    cena1000: 272,
    zdjecie: 'droga-1-zbior.jpg',
    alt: 'Dojrzałe czerwone owoce kawowca z Nyeri w koszu po zbiorze',
  },
  {
    id: 'zablocie-house-omni',
    nazwa: 'Zabłocie House Omni',
    kraj: 'Brazylia & Kolumbia',
    region: 'ameryka',
    obrobka: 'natural',
    obrobkaNazwa: 'Natural',
    przeznaczenie: 'omni',
    sca: 86.0,
    wysokosc: '1200–1800 m n.p.m.',
    nuty: ['Karmel', 'Pieczony orzech', 'Dojrzała wiśnia'],
    wypal: '2026-12-14',
    cena250: 62,
    cena1000: 214,
    zdjecie: 'droga-4-wypal.jpg',
    alt: 'Mieszanka Zabłocie House Omni wysypywana z bębna palarki',
  },
];

export const nazwaPrzeznaczenia = (id: Przeznaczenie) =>
  PRZEZNACZENIA.find((p) => p.id === id)?.nazwa ?? id;

export const formatujSca = (sca: number) => sca.toFixed(1);
