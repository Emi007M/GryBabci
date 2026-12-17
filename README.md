# Gry babci

Proste gry bez reklam, publikowane przez GitHub Pages.
Strona działa jak aplikacja: można ją zainstalować (ikonka na pulpicie, osobne okno),
działa bez internetu i sama się aktualizuje.

## Struktura

```
index.html             menu z kafelkami gier + przycisk „Zainstaluj na komputerze”
manifest.webmanifest   nazwa i ikonki aplikacji „Gry babci”
sw.js                  service worker: offline + automatyczne aktualizacje
icons/                 ikonki aplikacji
bubble-shooter/        gra (index.html + icon.png na kafelek)
pasjans-pajak/         gra (index.html + icon.png na kafelek)
sudoku/                gra (index.html + icon.png na kafelek)
kulki/                 gra (index.html + icon.png na kafelek)
saper/                 gra (index.html + icon.png na kafelek)
.nojekyll              wyłącza przetwarzanie Jekyll na GitHub Pages
```

Wszystkie ścieżki są względne, więc strona działa pod dowolnym adresem
(np. `https://<user>.github.io/<repo>/`).

## Publikacja (jednorazowo)

1. Wrzuć zawartość tego folderu do korzenia repozytorium i wypchnij na `main`.
2. Na GitHubie: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, folder `/ (root)` → **Save**.
3. Po minucie strona będzie pod `https://<user>.github.io/<repo>/`.

## Instrukcja (do wysłania SMS-em/mailem)

> 1. Na laptopie babci otwórz **Google Chrome** albo **Microsoft Edge**.
> 2. Wpisz adres: `https://<user>.github.io/<repo>/`
> 3. Kliknij duży zielony przycisk **„📥 Zainstaluj na komputerze”**, potem **„Zainstaluj”**.
> 4. Na pulpicie pojawi się ikonka **„Gry babci”** – babcia klika ją, a potem kafelek gry.
>
> Jeśli zielonego przycisku nie ma: w Chrome kliknij ikonkę monitora ze strzałką po prawej
> stronie paska adresu; w Edge: menu **⋯ → Aplikacje → Zainstaluj tę witrynę jako aplikację**.

## Aktualizacja gry

Wystarczy zmienić plik i wypchnąć. Przy następnym uruchomieniu z internetem babcia
dostanie nową wersję (service worker zawsze najpierw pobiera świeży plik, a zapisaną
kopię używa tylko offline). Wyniki i zapisana gra zostają.

## Dodanie nowej gry

1. Utwórz folder, np. `memory/`, z plikami `index.html` i `icon.png` (256×256).
2. W `index.html` (menu) skopiuj blok `<a class="tile">…</a>` i zmień folder, ikonkę i nazwę.
3. W `sw.js` dopisz pliki gry do `FILES` i podbij `VERSION` (np. `v2`),
   żeby nowa gra była dostępna także offline.
4. W grze dodaj `<link rel="manifest" href="../manifest.webmanifest">`,
   rejestrację `navigator.serviceWorker.register('../sw.js')` i przycisk powrotu do `../`.
5. Klucze `localStorage` w nowej grze zacznij od własnego prefiksu (Bubble Shooter używa `bs_`),
   bo wszystkie gry dzielą jedną domenę.
