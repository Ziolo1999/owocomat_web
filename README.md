# Strona firmowa producenta owoców

Statyczna, responsywna strona prezentująca rodzinne uprawy Piotra Jakóbczyka oraz Owocomaty prowadzone przez Sylwię Jakóbczyk. Projekt używa HTML, CSS i czystego JavaScriptu — bez frameworków i procesu budowania.

## Uruchomienie

Otwórz `index.html` bezpośrednio w przeglądarce albo uruchom prosty serwer lokalny, np.:

```sh
python3 -m http.server 8000
```

Następnie otwórz `http://localhost:8000`.

## Personalizacja

- **Logo:** w `index.html` zamień tekstowy wspólny znak `.brand-lockup` na oficjalne logo SVG lub PNG, jeśli zostanie dostarczone. Zasoby logo przechowuj w `assets/logo/`.
- **Zdjęcia:** zdjęcia własnych tuneli i automatów znajdują się w `assets/images/`. Pozostałe tymczasowe zdjęcia Unsplash są bezpośrednio przy elementach `<img>` lub w tłach CSS. Zaktualizuj teksty `alt` przy wymianie zdjęć.
- **Treści i dane kontaktowe:** dane kontaktowe w sekcji i stopce należą do firmy Ogrody Sylwia Jakóbczyk. Edytuj je w `index.html` w razie zmiany.
- **Artykuł i materiały wideo:** sekcja mediów zawiera link do opublikowanego wywiadu na Jagodowe.pl. Filmy z Opola Lubelskiego można dodać po otrzymaniu plików i potwierdzeniu zgody na ich publikację.
- **Galeria Google Drive:** galeria pobiera zdjęcia z publicznego folderu wskazanego w `js/main.js`. W Google Cloud włącz Google Drive API, utwórz klucz API i ogranicz go do domeny strony oraz API Drive. Wklej klucz w `driveGalleryConfig.apiKey`. Folder i zdjęcia muszą mieć dostęp „Każdy, kto ma link — wyświetlający”. Strona pobiera listę obrazów w partiach po 100; przy większej liczbie pojawi się przycisk „Wczytaj więcej zdjęć”. Bez klucza API galeria pokaże komunikat konfiguracji.
- **Kolory i typografia:** zmień zmienne na początku `css/style.css`. Fonty DM Sans i DM Serif Display są pobierane z Google Fonts; fonty systemowe stanowią fallback.
- **Kontakt:** przyciski e-mail, telefon i WhatsApp prowadzą do danych Sylwii Jakóbczyk. Link WhatsApp używa numeru w formacie międzynarodowym, bez plusa i spacji.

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
