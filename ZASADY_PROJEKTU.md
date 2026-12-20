# ZASADY PROJEKTU – Slow Burn Roastery

> Wklej ten plik na początku każdej rozmowy z AI. Propozycje sprzeczne z tymi zasadami odrzucamy.

## Marka

> Wersja robocza z karty projektu. Nazwa, opisy, kolory i kroje mogą się jeszcze zmienić. Po zmianie aktualizujemy tę sekcję i `style.css` (sekcja 1), a kartę poprawiamy mailem do prowadzącego przed oddaniem. Sztywne są tylko wymagania prowadzącego (`wytyczne/`) i reguły techniczne niżej.

- **Nazwa:** Slow Burn Roastery
- **Podmiot:** rzemieślnicza palarnia kawy speciality (single origin z Afryki i Ameryki Płd.), sprzedaż ziaren online i subskrypcje, także dla kawiarni i biur
- **Grupa docelowa:** miłośnicy kawy speciality 25–45 lat z dużych miast, właściciele kawiarni i małych biur; mobile-first
- **Cel strony:** sprzedaż ziaren i subskrypcji (konwersja na zamówienie)
- **Kolory (tylko te 4):**
  - wiodący / tło główne: `#1C1411` → `--kolor-wiodacy`
  - pomocniczy / karty, sekcje: `#2E211B` → `--kolor-pomocniczy`
  - CTA / przyciski akcji: `#8A4F2D` → `--kolor-cta`
  - tekst: `#F2ECE6` → `--kolor-tekst`
- **Kroje:** nagłówki **Fraunces**, tekst **Plus Jakarta Sans**
- **Styl:** ciemny, nowoczesny, premium i przytulny (editorial, butikowe studio); nie może wyglądać jak domyślny Bootstrap ani szablon z WordPressa (Elementor/Divi)
- **Ton tekstów:** po polsku, ciepły i rzeczowy, bez przesady; mówimy do klienta na „Ty”; konkret o pochodzeniu, profilu smaku i wypale zamiast ogólników

## Zasady designu i architektury

- **Złamanie symetrii i siatki:** unikamy nudnego rytmu 50/50 i powtarzalnych kart w 3 kolumnach w każdej sekcji. Stosujemy asymetrię w siatce Bootstrap 5.3 (np. `col-lg-7` + `col-lg-4 offset-lg-1`) oraz nieregularny układ magazynowy dla liczb w sekcji „O nas” (jeden duży blok dla kluczowej wartości `86+ pkt SCA`, obok piętrowo mniejsze bloki `12` i `48h`, pod spodem wąski pasek `100% specialty`) oddzielony wyłącznie cienkimi liniami `1px solid var(--kolor-pomocniczy)`. Zróżnicowane odstępy pionowe zamiast identycznego `py-5`.
- **Gra kształtami, typografią i kontrolowany overlap (inspiracja ARC Co.):** w wybranych nagłówkach stosujemy lekkie przesunięcie schodkowe drugiego wersu na desktopie (`>= 992px`). Przy zdjęciu sekcji „Oferta” / „O nas” umieszczamy pionowy napis boczny (`writing-mode: vertical-rl; transform: rotate(180deg)`) w `Plus Jakarta Sans` (`12px`, `uppercase`, szeroki `letter-spacing`) oraz jeden mały prostokątny blok-etykietę w kolorze `--kolor-cta` (`border-radius: 0`) lekko nachodzący na krawędź zdjęcia na desktopie (`>= 992px`). **Na mobile (`360px` i `768px`) wyłączamy overlap i pionowe teksty** — wszystko układa się czysto pod sobą (K5, K9).
- **Wyjście z „pudełek” (brak kart na kartach):** zachowujemy klasę `.card` w HTML (wymóg K11), ale w `style.css` zerujemy domyślny wygląd (`background: transparent`, `box-shadow: none`, `border-radius: 0`). Sekcje i elementy dzielimy wyłącznie cienkimi liniami `1px solid var(--kolor-pomocniczy)` oraz skalą zdjęć. Ściśle ostre krawędzie (`border-radius: 0`) dla przycisków, zdjęć, inputów, etykiet i kart.
- **Typografia jako główny element graficzny:** nagłówki sekcji wyrównujemy do lewej. **Fraunces** stosujemy wyłącznie w dużej skali na głównych nagłówkach i tytułach (`clamp(...)`, ciasny `letter-spacing: -0.02em`). Etykiety, numery etapów (`01`–`05`), nawigację i parametry techniczne składamy w **Plus Jakarta Sans** (mały rozmiar, `bold`, `uppercase`, `letter-spacing: 0.12em`).
- **Autentyczne detale kawowe:** na kartach produktów i w sekcji „O nas” umieszczamy konkretne parametry techniczne w stylu etykiety palarni (wysokość upraw, obróbka Washed/Natural/Honey, punktacja SCA, data palenia) zamiast ogólników marketingowych.
- **Timeline „Droga naszej kawy” (`index.html`):** centralna oś pionowa na desktopie z układem zig-zag, wielkie numery `01`–`05`, wypełniająca się podczas scrollowania linia postępu (`--kolor-cta`) z jednoliniowym obrysem ziarna kawy w SVG (`stroke-width: 1.25`). Lekkie CSS + Vanilla JS (`IntersectionObserver` / `requestAnimationFrame`) zamknięte w `@media (prefers-reduced-motion: no-preference)`. Na mobile (`360px`) bez zig-zaga i bez sticky — oś przy lewej krawędzi, jedna kolumna.
- **Stopka:** jedna mocna linia na górze, ogromny typograficzny logotyp „Slow Burn Roastery” na całą szerokość (`container-fluid`), a pod nim zwarta siatka z linkami i danymi (`ul. Zabłocie 19, 30-701 Kraków`, `tel. 999-999-999`, `kontakt@slowburnroastery.pl`).

## Technologia

- Astro (statyczny build) + **Bootstrap 5.3 z CDN** (CSS i JS) na każdej stronie. Żadnych innych frameworków CSS (Tailwind, Bulma itp.), żadnego Bootstrapa z npm.
- **Jeden plik własnych stylów:** `public/style.css`. Nie dodajemy innych plików CSS.
- **Zakaz `<style>`** w plikach `.astro` i HTML. Maksymalnie kilka atrybutów `style=""` w całym serwisie (limit: 5 na stronę), najlepiej zero.
- Kolory i kroje **tylko przez zmienne w `:root`** (`style.css`, sekcja 1). Nie wpisujemy HEX-ów ani nazw fontów nigdzie indziej.
- Każda strona używa `src/layouts/Layout.astro`: to samo menu (`Header.astro`) i ta sama stopka (`Footer.astro`). Nie zmieniamy pozycji, kolejności ani adresów menu na pojedynczej stronie.
- Siatka Bootstrapa `container → row → col-*` na każdej stronie.
- Komponenty Bootstrapa (navbar, card, breadcrumb, pagination, form-control, table) zamiast pisanych od zera; wygląd zmieniamy w `style.css`, sekcja 4.
- Reguły `min-height: 44px` (sekcja 3 w `style.css`) zostają: przyciski, linki menu i paginacja co najmniej 44 × 44 px.

## Kontrast (WCAG AA ≥ 4.5:1)

- `--kolor-tekst` na `--kolor-wiodacy`: 15.5 ✔ · na `--kolor-pomocniczy`: 13.3 ✔ · na `--kolor-cta`: 5.5 ✔
- biały na `--kolor-cta`: 6.5 ✔
- **`--kolor-cta` jako kolor TEKSTU na ciemnym tle: 2.8 ✘** → CTA używamy tylko jako TŁA przycisków i akcentów (linie, ramki), nigdy jako koloru tekstu czy linków.
- Nie stawiamy jasnych bloków z jasnym tekstem: tekst `#F2ECE6` na białym ma 1.2.

## Strony (nazwy plików stałe)

`index.html`, `blog.html`, `single.html`, `sklep.html`, `produkt.html`, `koszyk.html`, `zamowienie.html`, `konto.html`, `kontakt.html`, `polityka-prywatnosci.html`, `404.html` → w Astro `src/pages/<nazwa>.astro`.

Każda strona: jeden `h1`; `header`, `nav`, `main`, `footer`; unikalne `title` i `description`; `og:title`, `og:description`, `og:image`; własny blok JSON-LD (typ wg tabeli w `wytyczne/Projekt_RWD_NST.md`); każdy `<img>` ma opisowy `alt`; linki wewnętrzne bez `href="#"` i bez martwych kotwic.

## Commity

Checkpointy dokładnie tak: `CP1: strona główna`, `CP2: blog`, `CP3: sklep`, `CP4: komplet`.
