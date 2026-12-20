export function srcsetObrazu(plik: string, base: string): string {
  const nazwa = plik.replace(/\.[^.]+$/, '');
  return `${base}img/${nazwa}-600.webp 600w, ${base}img/${nazwa}-1200.webp 1200w`;
}
