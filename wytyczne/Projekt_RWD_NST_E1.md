# Responsive Web Design (NST), zajęcia 2: start projektu

**Praca:** zespoły 2–3 osobowe · **Rozliczenie:** checkpoint CP1 = karta projektu oddana + strona główna działa pod adresem z karty + commit `CP1: strona główna`

Zasady oceny całego projektu: plik `Projekt_i_ocena`. Dziś powstaje `index.html` na Bootstrapie 5 i plik `ZASADY_PROJEKTU.md`, który będzie pilnował spójności serwisu do końca semestru.

## Plan

| min | co robimy |
|---|---|
| 0–20 | Zespół, marka, kolory i kroje → karta projektu |
| 20–50 | Repozytorium na GitHubie i szablon startowy |
| 50–60 | GitHub Pages: strona pod publicznym adresem |
| 60–115 | Strona główna w barwach marki |
| 115–135 | Zasady dla AI, samodzielna kontrola, commit CP1 |

## Krok 1. Marka i karta projektu

1. Ustalcie podmiot, grupę docelową i główny cel strony (np. zapis na zajęcia, zakup biletu, kontakt).
2. Wybierzcie **4 kolory HEX**: wiodący, pomocniczy, przycisk akcji (CTA), tekst. Pomoc: coolors.co.
3. **Sprawdźcie kontrast przed wpisaniem do karty.** Wejdź na webaim.org/resources/contrastchecker: kolor przycisku CTA z białym tekstem i kolor tekstu z białym tłem muszą mieć **co najmniej 4.5:1**. Jeśli nie mają, przyciemnij kolor.
4. Wybierzcie **2 kroje** z fonts.google.com: do nagłówków i do tekstu.
5. Jedna osoba wypełnia kartę projektu.

## Krok 2. Repozytorium i szablon

1. Jedna osoba zakłada konto na github.com (jeśli nie ma) i tworzy repozytorium: **+ → New repository**, nazwa np. `rwd-nazwa-marki`, **Public**, zaznacz **Add a README file**, **Create repository**.
2. Dodaj pozostałe osoby: **Settings → Collaborators → Add people** (podaj ich login GitHub). Muszą zaakceptować zaproszenie z maila.
3. Pobierz i rozpakuj `szablon-startowy.zip`.
4. W repozytorium: **Add file → Upload files**, przeciągnij **zawartość** folderu (pliki `index.html`, `style.css`, `README.md`, `ZASADY_PROJEKTU.md` i folder `img`). Na dole wpisz opis `Szablon startowy`, kliknij **Commit changes**.

Pliki edytujecie potem na dwa sposoby: (a) w przeglądarce: otwórz plik w repozytorium → ikona ołówka → zmiany → **Commit changes**; (b) wygodniej: na stronie repozytorium naciśnij klawisz `.` (kropka). Otworzy się edytor VS Code w przeglądarce. Zmiany zapisujesz ikoną gałęzi po lewej → opis → **Commit & Push**.

## Krok 3. GitHub Pages

1. **Settings → Pages**. W „Branch” wybierz `main`, folder `/ (root)`, **Save**.
2. Po 1–2 minutach odśwież: na górze pojawi się adres `https://LOGIN.github.io/NAZWA-REPO/`. Otwórz go.
3. Dopisz adres repozytorium i strony do karty projektu.

Każdy commit publikuje nową wersję strony w ciągu ok. minuty. Jeśli zmiana nie widać, odśwież `Ctrl+Shift+R`.

## Krok 4. Strona główna w barwach marki

Pracujcie równolegle: jedna osoba `style.css`, druga treść `index.html`, trzecia obrazki i dane w `<head>`.

1. **`style.css`, sekcja 1:** wpisz 4 kolory i 2 kroje z karty. W `--bs-primary-rgb` wpisz ten sam kolor wiodący jako trzy liczby R, G, B (coolors.co pokazuje je pod kolorem).
2. **`index.html`, link do Google Fonts:** na fonts.google.com wybierz oba kroje → **Get font → Get embed code** → skopiuj adres `href` z linii `<link … css2?family=…>` i podmień go w szablonie.
3. **Treść:** zamień wszystkie teksty zastępcze (nazwa marki, hasło w hero, „O nas”, 3 karty oferty, stopka).
4. **Obrazki:** wgraj do folderu `img/` (Upload files). Każdy `<img>` ma `alt` opisujący, co jest na zdjęciu. Rozmiar pliku: najlepiej poniżej 300 KB (squoosh.app).
5. **`<head>`:** unikalny `title` i `description`; trzy znaczniki `og:`; w JSON-LD nazwa, adres, e-mail, adresy URL z Pages. Typ `Organization` zmień na trafniejszy, jeśli pasuje (np. `Museum`, `Store`, `LocalBusiness`): lista na schema.org/Organization.
6. Linki w menu do `sklep.html`, `blog.html`, `kontakt.html` na razie prowadzą donikąd. To w porządku: te strony powstaną na kolejnych zajęciach.

Sekcje 3 i 4 w `style.css` (obszar dotyku, własne komponenty) zostawcie. Możecie zmieniać wygląd komponentów, ale nie usuwajcie reguł `min-height: 44px`.

## Krok 5. Zasady dla AI, kontrola i commit CP1

1. Otwórz w repozytorium `ZASADY_PROJEKTU.md` i w sekcji „Marka” wpisz dane z Waszej karty: nazwę, 4 kolory, 2 kroje, ton tekstów. Reszty pliku nie zmieniajcie.
2. Od teraz **każdą rozmowę z AI zaczynacie od wklejenia całego tego pliku**. Jeśli AI proponuje coś sprzecznego z zasadami (nowy plik CSS, inny kolor, inne menu, Tailwind), odrzucacie to albo każecie poprawić. Spójność serwisu to 24 z 80 punktów projektu.
3. Sprawdźcie stronę główną na Pages narzędziami z zajęć 1 (lista kontrolna w punkcie 5 opisu projektu; dziś pomijacie K1 i K14, bo pozostałych stron jeszcze nie ma):
   * 360, 768, 1280 px: brak przewijania w bok, nic na siebie nie nachodzi, menu rozwija się przy 360 px;
   * `Ctrl+Shift+C` na przyciskach i linkach menu przy 360 px: co najmniej 44 × 44;
   * kontrast kolorów tekstu w próbniku Styles: co najmniej 4.5;
   * Computed → Rendered Fonts na `h1` i akapicie: kroje z karty;
   * JSON-LD wklejony do validator.schema.org: bez błędów;
   * Elements `Ctrl+F` → `img:not([alt])`: 0 wyników.
4. Zróbcie commit z opisem **`CP1: strona główna`**.

**Rozliczenie dzisiejszych zajęć:** karta projektu z adresami + uzupełniony `ZASADY_PROJEKTU.md` + commit `CP1` w repozytorium przed końcem zajęć.
