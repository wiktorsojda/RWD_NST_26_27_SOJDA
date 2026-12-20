# Optymalizacja – audyt Lighthouse

Data audytu: 2026-12-20 (po CP2: blog). Lighthouse 13.9, lokalny build (`npx astro build`) serwowany statycznie, profil mobile i desktop.

## Wyniki

| Strona | Wydajność (mob / desk) | Dostępność | Dobre praktyki | SEO |
|---|---|---|---|---|
| `index.html` | 95 / 100 | 96 | 96 | 100 |
| `blog.html` | 98 / 100 | 97 | 96 | 100 |
| `single.html` | 98 / 100 | 100 | 96 | 100 |
| `blog/pierwszy-crack-rozwoj-ziarna.html` | 97 / 100 | 100 | 96 | 100 |

Strona główna, mobile: FCP 1,7 s · LCP 2,7 s · TBT 0 ms · CLS 0.

Krytycznych błędów nie ma. Poniżej to, co warto poprawić, od najważniejszego.

## Do poprawy

### 1. Kontrast numerów etapów „Droga ziarna” (`index.html`) – dostępność
- `.droga__numer` ma `opacity: .48` (stan przed animacją przewijania). Wychodzi kontrast **2,72:1**, a `ZASADY_PROJEKTU.md` wymaga **≥ 4,5:1**.
- Numery mają `aria-hidden="true"`, ale Lighthouse i tak je zgłasza, a prowadzący może sprawdzać kontrast narzędziem.
- **Poprawka:** zamiast `opacity` użyć jaśniejszego/ciemniejszego koloru z palety, który daje ≥ 4,5:1 w każdym stanie, albo podnieść minimalne `opacity` (sprawdzić kontrast po zmianie).

### 2. Niepoprawna struktura `<dl>` w winiecie bloga (`blog.astro:94`) – dostępność
- `<dd role="status">` w `<dl>`: rola `status` na `<dd>` łamie strukturę listy definicji (błędy `definition-list` i `agent-accessibility-tree`).
- **Poprawka:** przenieść `role="status"` (lub `aria-live="polite"`) na wewnętrzny `<span>` w `<dd>`, np. `<dd><span role="status" data-blog-licznik>…</span></dd>`.

### 3. Brak favicony – dobre praktyki (wszystkie strony)
- Przeglądarka pyta o `/favicon.ico` i dostaje 404, co daje błąd w konsoli. Na GitHub Pages adres `wiktorsojda.github.io/favicon.ico` jest poza projektem, więc problem będzie też na produkcji.
- **Poprawka:** dodać w `Layout.astro` `<link rel="icon" href={`${import.meta.env.BASE_URL}img/favicon.png`} />` (np. pomniejszone logo).

### 4. Za duże obrazy – wydajność (≈ 224 KiB do oszczędzenia)
- Wszystkie zdjęcia mają 1200×800 px, a karty wyświetlają je w ok. 440–650 px. Logo 122×160 jest wyświetlane w 27×36 px.
- **Poprawka:** dodać mniejsze warianty (np. 600 px) z `srcset` + `sizes`, rozważyć WebP lub AVIF. Logo zmniejszyć do ok. 2× rozmiaru wyświetlanego (ok. 60×80).

### 5. LCP na `blog.html` – wydajność
- Okładka wyróżnionego wpisu (`blog-woda.jpg`) jest elementem LCP, ale nie ma `fetchpriority="high"`.
- **Poprawka:** dodać `fetchpriority="high"` do `img.okladka__zdjecie` (już ma `loading="eager"`). To samo sprawdzić dla zdjęcia hero na stronie głównej.

### 6. CSS blokujący renderowanie i nieużywany CSS – wydajność (drobne)
- Blokują: Google Fonts (ok. 340 ms), Bootstrap CDN (ok. 330 ms), `style.css` (ok. 160 ms). Nieużywane reguły: Bootstrap ok. 92%, `style.css` ok. 64% na pojedynczej stronie.
- `style.css` nie jest zminifikowany (ok. 11 KiB do oszczędzenia).
- Wymagania projektu (jeden `style.css` + Bootstrap CDN, bez `<style>`) ograniczają możliwości. Realnie można: zminifikować `style.css` przed oddaniem (zachowując czytelny plik źródłowy, jeśli prowadzący go ocenia) i ograniczyć grubości fontów do faktycznie używanych.

## Do zignorowania (artefakt środowiska testowego)
- **Cache lifetimes / brak kompresji:** wynika z lokalnego serwera (`python http.server`). GitHub Pages ustawia cache i gzip samodzielnie.
- **Nieminifikowany inline JS na `blog.html` (2 KiB):** pomijalne.
