# Strona firmowa producenta owoców

Statyczna, responsywna strona prezentująca producenta truskawek i malin z regionu lubelskiego oraz sieć automatów chłodniczych. Projekt używa HTML, CSS i czystego JavaScriptu — bez frameworków i procesu budowania.

## Uruchomienie

Otwórz `index.html` bezpośrednio w przeglądarce albo uruchom prosty serwer lokalny, np.:

```sh
python3 -m http.server 8000
```

Następnie otwórz `http://localhost:8000`.

## Personalizacja

- **Logo:** w `index.html` zamień tekstowy placeholder `.brand` na właściwy plik SVG lub PNG. Zasoby logo przechowuj w `assets/logo/`.
- **Zdjęcia:** adresy tymczasowych zdjęć Unsplash są bezpośrednio przy odpowiednich elementach `<img>` oraz w dwóch tłach CSS w `css/style.css`. Wyszukaj `images.unsplash.com` i zamień adresy na własne, zoptymalizowane pliki z `assets/images/`. Zaktualizuj też teksty `alt`.
- **Treści i dane kontaktowe:** edytuj sekcje w `index.html`. Wyszukaj komentarze `TODO`, nawiasy `[...]` oraz placeholdery `example.com`.
- **Artykuł prasowy i media społecznościowe:** uzupełnij placeholdery publikacji i zastąp tymczasowe linki rzeczywistymi adresami. Nie publikuj adresów `#kontakt` jako docelowych profili.
- **Kolory i typografia:** zmień zmienne na początku `css/style.css`. Fonty DM Sans i DM Serif Display są pobierane z Google Fonts; fonty systemowe stanowią fallback.
- **Kontakt:** przyciski e-mail, telefon i WhatsApp używają placeholderów. Podmień adres w `mailto:`, numer w `tel:` i numer w adresie `https://wa.me/` na docelowe dane firmy przed publikacją. Link WhatsApp wymaga numeru w formacie międzynarodowym, samych cyfr, bez plusa i spacji.

## Struktura

```text
index.html
css/style.css
js/main.js
assets/images/
assets/icons/
assets/logo/
```

Katalogi `assets/` są przygotowane na lokalne materiały marki. Tymczasowe zdjęcia są obecnie pobierane z Unsplash, dlatego do działania wymagają połączenia z internetem.
