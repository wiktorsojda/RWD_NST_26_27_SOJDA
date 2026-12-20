# Responsive Web Design (NST): projekt zaliczeniowy i zasady oceny

**Forma:** zespoły 1–3 osobowe · **Technologia (obowiązkowa):** HTML, CSS, **Bootstrap 5.3** (CDN), GitHub Pages

**Karta projektu:** https://forms.cloud.microsoft/e/rM9SQYKxwj

Zespół buduje responsywny serwis dla fikcyjnego lub prawdziwego podmiotu (firma, instytucja kultury, organizacja społeczna). Serwis rośnie z zajęć na zajęcia; po każdych zajęciach w repozytorium jest commit z postępem.

## 1. Zakres serwisu

| plik | co zawiera | typ schema.org |
|---|---|---|
| `index.html` | menu, hero z przyciskiem akcji, „O nas”, oferta, zajawki 3 wpisów, wyróżnione produkty, stopka | Organization, LocalBusiness lub podtyp (np. Museum, Store) |
| `blog.html` | min. 6 kart wpisów, paginacja, pasek boczny (wyszukiwarka, kategorie) | dowolny, np. powielenie Organization ze strony głównej |
| `single.html` | pełny artykuł (tytuł, data, autor, tekst, obrazek) | Article lub BlogPosting |
| `sklep.html` | katalog min. 6 produktów, filtry w pasku bocznym, okruszki | dowolny, Organization ze strony głównej |
| `produkt.html` | zdjęcie, opis, cena, wybór wariantu, przycisk „Do koszyka” | Product |
| `koszyk.html` | tabela produktów (w `table-responsive`), podsumowanie, przejście do zamówienia | dowolny, Organization ze strony głównej |
| `zamowienie.html` | formularz danych i dostawy z etykietami `<label>` | dowolny, Organization ze strony głównej |
| `konto.html` | panel klienta: menu konta, ostatnie zamówienia | dowolny, Organization ze strony głównej |
| `kontakt.html` | dane kontaktowe, formularz, mapa w `<iframe>` w kontenerze `ratio` | dowolny, Organization ze strony głównej|
| `polityka-prywatnosci.html` | tekst o danych osobowych | dowolny, Organization ze strony głównej |
| `404.html` | strona błędu z linkiem do strony głównej | dowolny, Organization ze strony głównej |

Szczegółowe wymagania do każdego modułu podaję na bieżaco na zajęciach. Nazwy plików są stałe.

## 2. Harmonogram (15 h)

| spotkanie | temat | checkpoint (commit) |
|---|---|---|
| 1 (2 h) | Diagnoza strony w DevTools (quiz) | – |
| 2 (3 h) | Karta projektu, repozytorium, GitHub Pages, `index.html` | CP1: strona główna |
| 3 (3 h) | `blog.html`, `single.html` | CP2: blog |
| 4 (3 h) | `sklep.html`, `produkt.html`, `koszyk.html`, `zamowienie.html`, `konto.html` | CP3: sklep |
| 5 (2 h) | `kontakt.html`, `polityka-prywatnosci.html`, `404.html`, wspólna stopka | CP4: komplet |
| 6 (2 h) | Przegląd spójności, poprawki, oddanie | wersja końcowa |

## 3. Karta projektu i zasady projektu dla AI

**Karta projektu** (formularz, zajęcia 2): skład zespołu, nazwa marki, charakter podmiotu, opis działalności, grupa docelowa, cel strony, **4 kolory HEX** (wiodący, pomocniczy, przycisk akcji, tekst), **2 kroje** Google Fonts (nagłówki, tekst), adres repozytorium, adres strony na GitHub Pages. Kartę zmieniacie tylko mailem do prowadzącego przed oddaniem projektu.

**Plik `ZASADY_PROJEKTU.md`** (jest w szablonie startowym) zapisuje decyzje z karty i reguły techniczne: Bootstrap 5.3 z CDN, jeden plik `style.css`, kolory i kroje tylko przez zmienne w `:root`, to samo menu i ta sama stopka na każdej stronie. Wklejacie go **na początku każdej rozmowy z AI**. AI chętnie „ulepsza”: zmienia kolory, dokłada nowy plik CSS, przepisuje menu albo proponuje Tailwinda. Pilnowanie, żeby tego nie robiło, jest częścią zadania i jest oceniane (K10–K16).

## 4. Ocena (100 pkt)

| element | punkty |
|---|---|
| Zajęcia 1: quiz DevTools | 20 |
| Projekt zespołowy | 80 |
| Dodatkowe punkty: Projekt na Astro | 5 |

Ocena projektu jest wspólna dla zespołu. **Warunki dopuszczenia:** karta projektu oddana; strona działa pod adresem z karty; w repozytorium są commity `CP1`…`CP4`. 

**Skala:** 51–60 dst · 61–70 dst+ · 71–80 db · 81–90 db+ · 91–100 bdb.

### Kryteria projektu (80 pkt)

Każde kryterium liczy się dla **całego serwisu** (wszystkich 11 stron). Zasada punktacji: **0 usterek = pełne punkty, 1–2 usterki = połowa, 3 i więcej = 0.**

**A. Jakość techniczna (46 pkt)**

| | kryterium | pkt | co jest usterką |
|---|---|---|---|
| K1 | Strony i linki | 7 | brak wymaganej strony; link wewnętrzny kończący się błędem 404; `href="#"` lub pusty link; kotwica `#…` bez celu |
| K2 | Metadane | 4 | brak `viewport`, `title`, `description`, `og:title`, `og:description` lub `og:image` na stronie; ten sam `title` lub `description` na dwóch stronach |
| K3 | Schema.org JSON-LD | 6 | strona bez bloku JSON-LD; błąd w walidatorze; zły typ na stronie z tabeli w pkt 1 |
| K4 | Struktura HTML | 5 | strona bez `header`, `nav`, `main` lub `footer`; liczba `h1` różna od 1; `<img>` bez atrybutu `alt` |
| K5 | Brak przewijania poziomego | 7 | strona przewija się w bok przy 360, 768 lub 1280 px (strona × szerokość = 1 usterka) |
| K6 | Menu responsywne | 4 | przy 360 px brak hamburgera lub menu się nie rozwija; przy 1280 px nadal widać hamburger |
| K7 | Obszar dotyku 44 × 44 px | 4 | przycisk, link menu lub przycisk paginacji mniejszy niż 44 × 44 px przy 360 px (1 usterka = 1 rodzaj elementu, np. wszystkie `.btn`) |
| K8 | Kontrast WCAG AA | 5 | tekst o kontraście poniżej 4,5:1 (duży tekst: poniżej 3:1); 1 usterka = 1 para kolorów (tekst i tło) |
| K9 | Nic na siebie nie nachodzi | 4 | tekst lub przycisk zasłania inny tekst lub przycisk przy 360, 768 lub 1280 px |

**B. Bootstrap (10 pkt)**

| | kryterium | pkt | co jest usterką |
|---|---|---|---|
| K10 | Bootstrap 5 na każdej stronie | 5 | strona bez CSS lub JS Bootstrapa 5; strona bez siatki `container` → `row` → `col-*`; inny framework CSS (Tailwind, Bulma itp.) |
| K11 | Komponenty Bootstrapa we własnym stylu | 5 | brak typowych komponentów tam, gdzie pasują (navbar, card, breadcrumb, pagination, form-control, table); mniej niż 3 komponenty z własnym wyglądem w `style.css`; komponent przepisany od zera zamiast użyty z Bootstrapa |

**C. Spójność (24 pkt)**

| | kryterium | pkt | co jest usterką |
|---|---|---|---|
| K12 | Kroje z karty | 4 | nagłówki lub tekst na którejś stronie w innym kroju niż w karcie; krój się nie ładuje |
| K13 | Kolory z karty | 3 | użyte 3–4 kolory z karty: 3 pkt; 2 kolory: 1,5 pkt; 0–1: 0 pkt |
| K14 | To samo menu i ta sama stopka | 4 | strona, na której menu (pozycje, kolejność, adresy) albo stopka różni się od strony głównej |
| K15 | Jeden arkusz własnych stylów | 3 | strona z innym zestawem własnych plików CSS niż strona główna; blok `<style>` w HTML; więcej niż 5 elementów ze stylem w atrybucie `style` |
| K16 | Spójność wizualna i tematyczna | 10 | przyciski, karty, nagłówki sekcji albo odstępy wyglądają inaczej na różnych stronach; treść, zdjęcia lub nazewnictwo niezgodne z kartą (np. resztki szablonu, inna marka, inny język) |

K11 i K16 oceniam, przeglądając wszystkie strony przy 360 i 1280 px. Pozostałe kryteria sprawdzam narzędziami przeglądarki tak samo, jak na zajęciach 1.

Jeśli strona obchodzi kryterium zamiast je spełnić (ukryty `h1`, puste `alt` przy zdjęciach z treścią, JSON-LD skopiowany bez zmian z innej strony), liczę to jako usterkę.

## 5. Lista kontrolna przed oddaniem

Każdy punkt odpowiada kryterium oceny.

- [ ] K1: kliknięte każdy link w menu, stopce i treści na każdej stronie; `404.html` otwiera się pod swoim adresem
- [ ] K2–K3: w `<head>` każdej strony inny `title` i `description`, komplet `og:`, blok JSON-LD; JSON-LD każdej strony wklejony do validator.schema.org bez błędów
- [ ] K4: w Elements `Ctrl+F` → `img:not([alt])` daje 0 wyników; jeden `h1` na stronę
- [ ] K5, K9: każda strona przy 360, 768 i 1280 px: brak przewijania w bok, nic na siebie nie nachodzi
- [ ] K6–K7: przy 360 px menu się rozwija; przyciski i linki menu mają co najmniej 44 × 44 px (`Ctrl+Shift+C`, dymek z wymiarami)
- [ ] K8: kontrast kolorów tekstu sprawdzony próbnikiem w Styles (≥ 4.5)
- [ ] K10, K15: każda strona ładuje Bootstrap (CSS i JS) i ten sam `style.css`; brak `<style>` i stylów inline
- [ ] K12–K14: Computed → Rendered Fonts pokazuje kroje z karty; menu i stopka skopiowane identycznie na wszystkie strony
- [ ] K16: wszystkie strony obejrzane jedna po drugiej: te same przyciski, karty, nagłówki, ta sama marka
