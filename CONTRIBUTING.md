# Jak aktualizować UPS

UPS jest publiczną listą wycieków danych. Czytelnicy widzą `README.md` oraz stronę w katalogu `docs/`. Źródłem prawdy jest wyłącznie `data/breaches.json`.

## Zasady

- Dopisuj tylko prawdziwe, sprawdzone incydenty.
- Nie publikuj zmyślonych wycieków w `data/breaches.json`.
- Fikcyjne przykłady trzymaj wyłącznie w `examples/sample-breaches.json`.
- Treści dla ludzi pisz po polsku. Klucze JSON zostaw po angielsku.
- Jeśli firma miała już wyciek, użyj tego samego `organization_slug`.

Pełny opis pól, enumeracji i przykład rekordu: [docs/SCHEMA.md](docs/SCHEMA.md).

## Codzienna aktualizacja

```bash
npm run validate
npm run generate
npm run build
npm test
```

Albo jednym poleceniem:

```bash
npm run check
```

Nie trzeba instalować żadnych paczek npm. Wystarczy Node.js 18 albo nowszy.

## Co sprawdza automat

- GitHub Actions waliduje JSON, testy oraz to, czy `README.md` i `docs/data/breaches.json` są aktualne.
- Po wypchnięciu na `master` osobny workflow publikuje katalog `docs/` na GitHub Pages.

## Pusta lista

Pusta tablica `[]` jest poprawna. README i strona pokazują wtedy spokojny komunikat, że wpisy pojawią się po pierwszej prawdziwej aktualizacji.
