// Przykładowa zawartość koszyka i opcje dostawy: koszyk.html i zamowienie.html.
import { KAWY, WYROZNIONA, type Kawa } from './kawy';

export type Gramatura = '250 g' | '1 kg';

export interface PozycjaKoszyka {
  kawa: Kawa;
  gramatura: Gramatura;
  ilosc: number;
}

const kawa = (id: string) => KAWY.find((k) => k.id === id) ?? WYROZNIONA;

export const KOSZYK: PozycjaKoszyka[] = [
  { kawa: WYROZNIONA, gramatura: '250 g', ilosc: 1 },
  { kawa: kawa('huila-el-paraiso'), gramatura: '1 kg', ilosc: 1 },
  { kawa: kawa('nyeri-karatina-aa'), gramatura: '250 g', ilosc: 2 },
];

export const cenaPozycji = (p: PozycjaKoszyka) =>
  p.gramatura === '1 kg' ? p.kawa.cena1000 : p.kawa.cena250;

export const sumaProduktow = (pozycje = KOSZYK) =>
  pozycje.reduce((s, p) => s + cenaPozycji(p) * p.ilosc, 0);

export const DARMOWA_DOSTAWA_OD = 150;

export const DOSTAWY = [
  { id: 'paczkomat', nazwa: 'Paczkomat InPost', opis: 'Nadanie w 24 h od wypału', cena: 12.99 },
  { id: 'kurier', nazwa: 'Kurier DPD', opis: 'Doręczenie następnego dnia roboczego', cena: 16.99 },
  { id: 'odbior', nazwa: 'Odbiór osobisty', opis: 'Palarnia, ul. Zabłocie 19 · wt–sob 9–17', cena: 0 },
];

export const zl = (kwota: number) =>
  kwota.toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' zł';
