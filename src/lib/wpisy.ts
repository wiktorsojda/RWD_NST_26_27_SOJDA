import { getCollection, type CollectionEntry } from 'astro:content';

export type Wpis = CollectionEntry<'wpisy'>;
export type KategoriaId = Wpis['data']['kategoria'];

export const KATEGORIE: { id: KategoriaId; nazwa: string }[] = [
  { id: 'przelew', nazwa: 'Przelew' },
  { id: 'espresso', nazwa: 'Espresso' },
  { id: 'palarnia', nazwa: 'Palarnia' },
  { id: 'wywiady', nazwa: 'Wywiady' },
];

export const GLOWNY_WPIS_ID = 'woda-mineralizacja-v60';

export function nazwaKategorii(id: KategoriaId): string {
  return KATEGORIE.find((k) => k.id === id)?.nazwa ?? id;
}

export function formatujDate(iso: string): string {
  const [rok, miesiac, dzien] = iso.split('-');
  return `${dzien}.${miesiac}.${rok}`;
}

export function linkWpisu(wpis: Wpis, base: string): string {
  if (wpis.id === GLOWNY_WPIS_ID) {
    return base + 'single.html';
  }
  return base + 'blog/' + wpis.id + '.html';
}

export async function pobierzWpisy(): Promise<Wpis[]> {
  const wszystkie = await getCollection('wpisy');
  return wszystkie.sort((a, b) => b.data.data.localeCompare(a.data.data));
}
