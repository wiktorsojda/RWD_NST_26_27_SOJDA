# Taski: strona główna (CP1) – Slow Burn Roastery

> Dla wykonawcy (AI lub człowiek). Zanim zaczniesz, przeczytaj `ZASADY_PROJEKTU.md` i `CLAUDE.md`. Gdy coś tu jest sprzeczne z zasadami, wygrywają zasady.
> Rób taski po kolei. Po każdym tasku uruchom `npx astro build` i sprawdź listę kontrolną z T10.

## Kontekst

- **Wzór wizualny:** `wytyczne/stitch/SlowBurnHomeDesktop.html` (1280 px) i `wytyczne/stitch/SlowBurnHomeMobile.html` (360 px). Bierzemy z nich **układ, kolejność sekcji i teksty**. **Kodu nie kopiujemy**, bo to Tailwind, a Tailwind jest zakazany.
- **Wyjątek:** sekcja „Droga naszej kawy” ma **inny układ niż w Stitchu**. Robimy pionową oś czasu w stylu strony „O nas” na shav.pl, opis jest w T4.
- **Pliki do edycji:** `src/pages/index.astro`, `public/style.css`, ewentualnie `src/components/Footer.astro` (T8). Nic poza tym.

## Zakazy (każdy z nich psuje ocenę K10–K16)

1. Żadnych klas Tailwinda ze Stitcha (`flex`, `text-display-lg`, `bg-surface`, `gutter-*` itp.). Tylko klasy Bootstrapa 5.3 i własne klasy z `style.css`.
2. Żadnego `<style>` i żadnego nowego pliku CSS. Atrybutów `style=""` ma być zero.
3. Żadnych HEX-ów ani nazw fontów poza `:root` w `style.css`. Kolor `#C5805A` ze Stitcha **nie istnieje** w naszej palecie, więc go nie używamy.
4. Żadnego fontu Material Symbols (w Stitchu `arrow_forward`, `person`, `shopping_bag`). Strzałka to znak `→` w `<span aria-hidden="true">`.
5. `--kolor-cta` służy tylko jako tło przycisków, linia albo ramka. **Nigdy** jako kolor tekstu (kontrast 2.8).
6. Menu w `Header.astro` zostaje bez zmian: Start, Sklep, Blog, Kontakt. Nie dodajemy pozycji „O nas” ze Stitcha.
7. Każdy link wewnętrzny buduj jako `{base + 'sklep.html'}` (wzór w `Header.astro`). Każdy obrazek jako `{base + 'img/nazwa.jpg'}`. Nie używaj `href="#"` ani kotwic `#…` bez celu.
8. Na stronie jest dokładnie jeden `h1` (w hero). Nagłówki sekcji to `h2`, a elementy w sekcjach to `h3`.

---

## T0. Zdjęcia

- Pobierz zdjęcia z Unsplash lub Pexels (darmowa licencja), w poziomie, ciemne i ciepłe w klimacie. Zapisz je w `public/img/` jako `.jpg`, każde do ~200 KB i ok. 1200 px szerokości:
  - `hero.jpg`: palarnia, bęben pieca albo ziarna w ciemnym świetle
  - `droga-1-zbior.jpg`: czerwone owoce kawowca na krzewie
  - `droga-2-obrobka.jpg`: suszenie ziaren na stołach (raised beds)
  - `droga-3-transport.jpg`: jutowe worki z zielonym ziarnem
  - `droga-4-wypal.jpg`: ziarna wysypujące się z pieca do chłodzenia
  - `droga-5-kontrola.jpg`: cupping, łyżki i miseczki
  - `kawa-yirgacheffe.jpg`, `kawa-huila.jpg`, `kawa-huehuetenango.jpg`: paczka albo ziarna
  - `blog-woda.jpg`, `blog-crack.jpg`, `blog-gedeo.jpg`
  - `og.jpg`: 1200×630, to samo zdjęcie co hero (Layout już go oczekuje)
- Źródła (link i autor) wpisz do `wytyczne/ZRODLA_ZDJEC.md`.

## T1. `style.css`: wspólne klasy sekcji (sekcja 4 pliku)

Dopisz w sekcji 4, pod istniejącymi regułami:

```css
/* Sekcje strony */
.sekcja { padding-block: 4rem; border-bottom: 1px solid var(--bs-border-color); }
.sekcja--jasniejsza { background: var(--kolor-pomocniczy); }
@media (min-width: 992px) { .sekcja { padding-block: 6rem; } }

.etykieta { /* mała linijka nad h2, np. "O nas · Manifest palarni" */
  display: inline-block; margin-bottom: .75rem;
  font-size: .75rem; letter-spacing: .14em; text-transform: uppercase;
  color: var(--kolor-tekst); opacity: .75;
  padding-left: .75rem; border-left: 2px solid var(--kolor-cta);
}
h1, h2, h3, .display-font { font-family: var(--font-naglowki); }
.tekst-przygaszony { color: var(--kolor-tekst); opacity: .8; }
```

Jeśli `h1, h2, h3` mają już ustawiony krój w sekcji 2, nie duplikuj reguły.

## T2. Hero (`<section class="hero">`)

- **Treść** (ze Stitcha):
  - etykieta: „Kraków · Zabłocie 19 · Specialty Coffee Roastery”
  - `h1`: „Cierpliwość zamknięta w każdym ziarnie.”
  - lead: „Wypalamy krótkie, sezonowe serie kaw segmentu specialty. Bez pośpiechu, z pełnym szacunkiem dla pracy rolników i charakteru terroir.”
  - przycisk `a.btn.btn-primary.btn-lg` „Zobacz ziarna” → `sklep.html`
  - mała karta „Najbliższy wypał / Wtorek · 08:00”
- **Struktura:** `section.hero > div.container > div.row.align-items-end > div.col-12.col-lg-7` (tekst i przycisk) + `div.col-12.col-lg-4.offset-lg-1` (`div.card.karta-wypal`).
- **Tło:** `<img class="hero__tlo" src={base+'img/hero.jpg'} alt="Bęben pieca palarni z ziarnami kawy w ciepłym świetle">` w środku sekcji (nie jako CSS background, bo potrzebny jest `alt`).
- **CSS:**
  - `.hero { position:relative; min-height: 85vh; display:flex; align-items:flex-end; padding-block: 6rem 4rem; overflow:hidden; }`
  - `.hero__tlo { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; z-index:-2; }`
  - `.hero::before { content:""; position:absolute; inset:0; z-index:-1; background: linear-gradient(to top, var(--kolor-wiodacy) 10%, transparent 100%); }`. Dzięki temu tekst ma ciemne tło i kontrast się zgadza.
  - `.hero { isolation:isolate; }`, żeby ujemny z-index nie uciekał pod body.
  - `h1` w hero: `font-size: clamp(2.25rem, 8vw, 4.5rem); line-height:1.05;`
- **Przy 360 px:** sprawdź, że h1 się nie ucina i nie ma scrolla w bok.

## T3. O nas: manifest i 4 liczby (`<section class="sekcja sekcja--jasniejsza">`)

- **Rząd 1:**
  - `col-12 col-lg-5`: etykieta „O nas · Manifest palarni” i `h2` „Powolny wypał to nie slogan. To metoda pracy.”
  - `col-12 col-lg-6 offset-lg-1`: 2 akapity ze Stitcha („W Slow Burn Roastery wierzymy…”, „Każda partia trafia do paczek…”).
- **Rząd 2 (`row g-3 mt-4`):** 4 karty `col-6 col-lg-3 > article.card.karta-liczba.h-100 > div.card-body`. Zawartość karty:
  - `span.etykieta` „01 · Pochodzenie”
  - `p.karta-liczba__wartosc` „12”
  - `h3.h5` „mikro-farm”
  - `p.small.tekst-przygaszony` z opisem
  - Pozostałe karty: 86+ / pkt SCA, 48h / od wypału, 100% / specialty (teksty ze Stitcha).
- **CSS:**
  - `.karta-liczba { background: var(--kolor-wiodacy); border:1px solid var(--bs-border-color); border-radius:0; }`
  - `.karta-liczba__wartosc { font-family: var(--font-naglowki); font-size: clamp(2rem, 6vw, 3rem); line-height:1; margin:0 0 .25rem; }`
  - `.karta-liczba:hover { border-color: var(--kolor-cta); }`
- **Przy 360 px:** 2×2 karty. Gdyby tekst się nie mieścił, zmień na `col-12 col-sm-6 col-lg-3`.

## T4. Droga naszej kawy: oś czasu (referencja: shav.pl) (`<section class="sekcja droga">`)

Traktujemy materiał z shav.pl wyłącznie jako inspirację dla **skali, rytmu i kompozycji** osi czasu (nie kopiujemy kodu, tekstów ani kolorów).

**Co bierzemy z referencji:**
- Centralna oś pionowa na desktopie (`>= 992px`) z naprzemiennym układem zig-zag (raz zdjęcie po lewej + treść po prawej, potem odwrotnie).
- Dużo oddechu (duże paddingi pionowe), wysoki kontrast i masywna typografia (wielkie numery etapów `01`–`05` zamiast drobnych etykiet).
- Wypełniająca się podczas scrollowania pionowa linia postępu.

**Co robimy inaczej (dopasowanie do Slow Burn Roastery):**
- **Kształty:** ściśle ostre krawędzie (`border-radius: 0`), zero cieni, cienkie linie `1px` zamiast miękkich kart.
- **Paleta:** wyłącznie zmienne z `:root` (`--kolor-wiodacy` `#1C1411` tło, `--kolor-pomocniczy` `#2E211B` akcenty/linie, `--kolor-cta` `#8A4F2D` wypełnienie osi postępu i CTA, `--kolor-tekst` `#F2ECE6` tekst).
- **Typografia:** `Fraunces` (`--font-naglowki`) tylko w dużej skali na nagłówkach/tytułach (`h2`, `h3`); numery `01`–`05` i etykiety w `Plus Jakarta Sans` (`--font-tekst`, bold, uppercase).
- **Detal kawowy:** po linii postępu przesuwa się minimalistyczny, jednoliniowy obrys ziarna kawy w SVG (`stroke-width: 1.25`, brak gradientów i kiczu, `aria-hidden="true"`).
- **Animacje:** wyłącznie lekkie CSS + Vanilla JS (`IntersectionObserver` + `requestAnimationFrame`), zamknięte w `@media (prefers-reduced-motion: no-preference)`.
- **Mobile (`360px`):** bez zig-zaga i bez sticky — oś przechodzi na lewą stronę, zdjęcie i tekst układają się pod sobą w jednej kolumnie.
- **Technologia:** natywna siatka Bootstrap 5.3 (`container`, `row`, `col-12 col-lg-6`) + jeden globalny plik `public/style.css` (zero bloków `<style>` w komponentach Astro i zero atrybutów `style=""` w HTML).

- **Nagłówek:**
  - `row > col-12 col-lg-8`: etykieta „Proces · Od krzewu do filiżanki” i `h2` „Droga naszej kawy”
  - lead: „Pięć etapów, zanim ziarno trafi do Twojej paczki.”
- **Lista:** `<div class="droga__kontener">` zawierający dekoracyjną oś `.droga__os` (tor 1px `--kolor-pomocniczy`, wypełnienie `.droga__postep` w `--kolor-cta` oraz przesuwany obrys ziarna `.droga__ziarno` w SVG) oraz `<ol class="droga__lista list-unstyled">`. Każdy etap to `<li class="droga__etap">`, a w nim:

```html
<li class="droga__etap">
  <div class="row align-items-center g-4 g-lg-5">
    <div class="col-12 col-lg-6 droga__media">
      <img class="img-fluid droga__zdjecie" src={base + 'img/droga-1-zbior.jpg'} alt="Dojrzałe owoce i ziarna kawowca podczas selekcji na plantacji" loading="lazy" width="1200" height="800">
    </div>
    <div class="col-12 col-lg-6 droga__tresc">
      <span class="droga__numer" aria-hidden="true">01</span>
      <p class="etykieta">Wysokość 1800–2200 m n.p.m.</p>
      <h3>Zbiór i selekcja</h3>
      <p class="tekst-przygaszony">Ręczny zbiór wyłącznie w pełni dojrzałych, czerwonych owoców kawowca, gwarantujący naturalną słodycz naparu.</p>
    </div>
  </div>
</li>
```

- **Dane:** wpisz je jako tablicę `etapy` we frontmatterze `index.astro` i zrób `etapy.map(...)`. Teksty bierz ze Stitcha:

| nr | etykieta | h3 | zdjęcie |
|---|---|---|---|
| 01 | Wysokość 1800–2200 m n.p.m. | Zbiór i selekcja | droga-1-zbior.jpg |
| 02 | Washed · Natural · Honey | Obróbka i suszenie | droga-2-obrobka.jpg |
| 03 | Worki GrainPro | Transport i odpoczynek | droga-3-transport.jpg |
| 04 | Partie po 12 kg | Małoseryjny wypał | droga-4-wypal.jpg |
| 05 | Agtron & Cupping | Kontrola i paczkowanie | droga-5-kontrola.jpg |

- **Naprzemienność:** dla parzystych etapów (02, 04) dodaj do kolumny `.droga__media` klasę `order-lg-2`. Na mobile i tablecie (`< 992px`) zdjęcie jest zawsze nad tekstem, oś biegnie przy lewej krawędzi.
- **Pod listą:** `div.text-center.mt-5` z `a.btn.btn-primary.btn-lg` „Wybierz swoją kawę” → `sklep.html`.
- **Sprawdź:** przy 360, 768 i 1280 px oś i znacznik ziarna nie zasłaniają tekstu ani zdjęcia (K9), a przy `prefers-reduced-motion: reduce` oś wyświetla się statycznie bez ruchu.

## T5. Oferta: subskrypcja i B2B (`<section class="sekcja sekcja--jasniejsza">`)

- **Rząd:**
  - `col-12 col-lg-6`: etykieta „Subskrypcja & Współpraca B2B”, `h2` „Stałe dostawy świeżego ziarna dla domu, kawiarni i biura.” i akapit ze Stitcha
  - `col-12 col-lg-5 offset-lg-1`: lista `ul.list-group.list-group-flush.lista-oferta` z 3 pozycjami. Każda pozycja ma po lewej nazwę, po prawej `span.badge`:
    - Subskrypcja domowa (250 g / 1 kg) – „-15% co miesiąc”
    - Kawiarnie i gastronomia (HoReCa) – „Wsparcie baristyczne”
    - Biura i studia projektowe – „Stały abonament”
- **Przyciski:**
  - `a.btn.btn-primary` „Wybierz subskrypcję” → `sklep.html`
  - `a.btn.btn-outline-light` „Poznaj ofertę B2B” → `kontakt.html`
- **CSS:**
  - `.lista-oferta .list-group-item { background:transparent; color:var(--kolor-tekst); border-color:var(--bs-border-color); padding-block:1rem; display:flex; justify-content:space-between; gap:1rem; flex-wrap:wrap; }`
  - `.lista-oferta .badge { background: var(--kolor-cta); color:#fff; font-weight:500; }` Kontrast białego na CTA to 6.5. `#fff` w `style.css` jest OK, bo to nie kolor marki. Jeśli prowadzący się czepia, użyj `var(--kolor-tekst)` (5.5).
  - `.btn-outline-light`: ustaw obramowanie i tekst na `var(--kolor-tekst)`, na hover tło `var(--kolor-cta)`.

## T6. Wyróżnione produkty (`<section class="sekcja">`)

- **Nagłówek:** rząd z `col-12 col-md-8` (etykieta „Sklep · Aktualny wypał” i `h2` „Wybrane ziarna Single Origin”) oraz `col-12 col-md-4 text-md-end` (link `a.btn.btn-outline-light` „Wszystkie kawy →” → `sklep.html`).
- **Karty:** `row g-4` i 3 kolumny `col-12 col-md-6 col-lg-4`, w każdej `article.card.karta-produkt.h-100`:
  - `img.card-img-top` (alt np. „Paczka kawy Yirgacheffe Worka z Etiopii”)
  - `div.card-body`:
    - `p.etykieta` „Etiopia · Washed · Przelew”
    - `h3.h4.card-title` „Yirgacheffe Worka”
    - `p.tekst-przygaszony` „Bergamotka · Jaśmin · Biała brzoskwinia”
  - `div.card-footer.d-flex.justify-content-between.align-items-center`: cena „68 zł / 250 g” i `a.btn.btn-primary` „Zobacz kawę” → `produkt.html`. Nie robimy „Do koszyka”, bo strona jest statyczna, a link do produktu ma działać.
- **Dane** (tablica `kawy` we frontmatterze):
  - Yirgacheffe Worka – 68 zł
  - Huila El Paraíso – Kolumbia · Natural · Espresso – Ciemna śliwka · Kakao · Palony karmel – 74 zł
  - Huehuetenango Finca – Gwatemala · Honey · Omni – Pieczone jabłko · Orzech laskowy · Miód – 64 zł
- **CSS:**
  - `.karta-produkt { background: var(--kolor-pomocniczy); border:1px solid var(--bs-border-color); border-radius:0; transition: border-color .2s, transform .2s; }`
  - `.karta-produkt:hover { border-color: var(--kolor-cta); transform: translateY(-4px); }`
  - `.karta-produkt .card-img-top { aspect-ratio: 4/3; object-fit:cover; border-radius:0; }`
  - `.karta-produkt .card-footer { background:transparent; border-color: var(--bs-border-color); }`
  - Tę samą klasę `karta-produkt` użyjemy potem w `sklep.html` (K16).

## T7. Zajawki 3 wpisów (`<section class="sekcja sekcja--jasniejsza">`)

- **Nagłówek:** etykieta „Dziennik palarni”, `h2` „Wiedza i notatki z cuppingów”, z prawej `a.btn.btn-outline-light` „Przejdź do bloga →” → `blog.html` (ten sam układ co w T6).
- **Karty:** 3 × `col-12 col-md-6 col-lg-4 > article.card.karta-wpis.h-100`:
  - `img.card-img-top` z opisowym `alt`
  - `card-body`:
    - `p.etykieta` z kategorią i datą (np. „Parzenie · 12.12.2026”), datę w `<time datetime="2026-12-12">`
    - `h3.h5`
    - zajawka
    - link `a.stretched-link` „Czytaj dalej →” → `single.html`
- **Dane ze Stitcha:**
  - „Woda ma znaczenie: mineralizacja pod V60”
  - „Pierwszy crack i rozwój ziarna po nim” (Palarnia, 04.12.2026)
  - „Zbiory w Gedeo: raport z sezonu 2026” (Pochodzenie, 21.11.2026)
- **CSS:** `.karta-wpis` ma te same reguły co `.karta-produkt` (połącz selektory: `.karta-produkt, .karta-wpis { … }`). Link „Czytaj dalej” musi mieć min. 44 px wysokości, więc dodaj `.karta-wpis .stretched-link { display:inline-flex; align-items:center; min-height:44px; }`.

## T8. Stopka (`Footer.astro`, wspólna dla wszystkich stron)

Stopka w stylu editorial (wspólna dla wszystkich stron, więc K14 jest spełnione):

- **Góra stopki:** jedna mocna linia na górze (`border-top: 2px solid var(--kolor-cta)`) i ogromny typograficzny logotyp **`Slow Burn Roastery`** (`p.site-footer__logo`, **nie** `h1`–`h3`) rozciągnięty na pełną szerokość kontenera (`div.container-fluid`).
- **Dół stopki (`div.container`):** zwarta siatka z danymi i linkami:
  - `col-12 col-lg-5`: adres „ul. Zabłocie 19, 30-701 Kraków”, telefon „tel. 999-999-999”, e-mail `mailto:kontakt@slowburnroastery.pl`
  - `col-6 col-lg-2`: `p.etykieta` „Sklep” i `ul.list-unstyled`: Sklep → `sklep.html`, Koszyk → `koszyk.html`, Moje konto → `konto.html`
  - `col-6 col-lg-2`: „Palarnia”: Blog → `blog.html`, Kontakt → `kontakt.html`
  - `col-12 col-lg-3`: „Informacje”: Polityka prywatności → `polityka-prywatnosci.html`
- **Pod spodem:** cienka linia `1px` i `© {year} Slow Burn Roastery · Kraków`.
- **Linki:** linkuj wyłącznie do stron z listy w `ZASADY_PROJEKTU.md`. Nie twórz „Regulaminu”, „Dostawy” itp., bo byłyby 404 (K1). Każdy link `display:inline-flex; min-height:44px; align-items:center;`.
- Linki do stron, których jeszcze nie ma, to na tym etapie OK. Nie twórz pustych stron i nie usuwaj tych linków.

## T9. Frontmatter `index.astro`

- `title` i `description`: zostają jak są (unikalne).
- **JSON-LD:** zamień obecny na pełniejszy `Store`:

```js
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Store',
  name: 'Slow Burn Roastery',
  description: 'Rzemieślnicza palarnia kawy speciality w Krakowie.',
  url: 'https://wiktorsojda.github.io/RWD_NST_26_27_SOJDA/',
  image: 'https://wiktorsojda.github.io/RWD_NST_26_27_SOJDA/img/og.jpg',
  telephone: '+48 999 999 999',
  email: 'kontakt@slowburnroastery.pl',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'ul. Zabłocie 19',
    postalCode: '30-701',
    addressLocality: 'Kraków',
    addressCountry: 'PL',
  },
};
```

- `const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');` (tak samo jak w Header).
- Po buildzie wklej JSON-LD z `dist/index.html` do https://validator.schema.org. Ma być 0 błędów.

## T10. Weryfikacja (po każdym tasku, obowiązkowo przed commitem)

```bash
npx astro build
grep -rl "<style" dist/ && echo "BŁĄD: <style> w dist"          # ma nic nie wypisać
find dist -name "*.css"                                          # tylko dist/style.css
grep -o 'style="' dist/index.html | wc -l                        # 0
grep -o '<h1' dist/index.html | wc -l                            # 1
grep -o 'href="#"' dist/index.html | wc -l                       # 0
grep -oE '#[0-9A-Fa-f]{6}' public/style.css | sort -u           # tylko 4 kolory z :root (+ #fff)
grep -E 'class="[^"]*(flex |text-display|bg-surface|gutter)' -r src/ # nic (resztki Tailwinda)
```

W przeglądarce (`npx astro preview`, DevTools, tryb responsywny) przy **360, 768 i 1280 px**:

- [ ] brak przewijania w bok (K5)
- [ ] nic na siebie nie nachodzi, szczególnie kropki na osi w T4 i karta w hero (K9)
- [ ] hamburger przy 360 px działa, przy 1280 px go nie ma (K6)
- [ ] przyciski i linki mają ≥ 44 × 44 px (K7)
- [ ] w Elements `img:not([alt])` daje 0 (K4)
- [ ] Computed → Rendered Fonts pokazuje Fraunces i Plus Jakarta Sans (K12)

## T11. Commit

Po przejściu T10: `git add -A && git commit -m "CP1: strona główna"` i `git push`. Treść commita dokładnie taka. Potem sprawdź, czy GitHub Pages się zbudowało i strona działa pod adresem z `url`.
