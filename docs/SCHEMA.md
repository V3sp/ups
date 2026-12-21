# Format danych UPS

Ten dokument opisuje dokładny format pliku `data/breaches.json`. Jest przeznaczony dla osoby albo asystenta, który codziennie dopisuje nowe, sprawdzone incydenty.

Wszystkie klucze JSON są po angielsku. Treści widoczne dla czytelnika (`summary`, `scale.display`, `notes`, tytuły źródeł) powinny być po polsku, chyba że cytujesz oryginalny tytuł źródła.

## Jeden plik, jedna tablica

Najprostszy i najmniej podatny na błędy model to **jedna tablica rekordów** w `data/breaches.json`.

- Każdy obiekt to **jeden incydent**.
- Ta sama firma może mieć wiele rekordów.
- Incydenty jednej firmy łączy stałe pole `organization_slug`.
- Nie trzeba prowadzić osobnego pliku organizacji. Nazwa firmy jest powtarzana w każdym rekordzie i musi być identyczna dla tego samego sluga.

Pusta lista startowa:

```json
[]
```

Po dopisaniu wpisów uruchom:

```bash
npm run validate
npm run generate
npm run build
npm test
```

`npm run generate` odświeża `README.md`. `npm run build` kopiuje `data/breaches.json` do `docs/data/breaches.json`, żeby GitHub Pages działało bez problemów ze ścieżkami.

## Przykład rekordu

Pełny, fikcyjny zestaw jest w `examples/sample-breaches.json`. Poniższy kształt jest obowiązkowy:

```json
{
  "id": "2026-03-przykladowa-firma",
  "organization_name": "Przykładowa Firma",
  "organization_slug": "przykladowa-firma",
  "date": "2026-03-15",
  "disclosed_at": "2026-03-18",
  "country": "PL",
  "involves_personal_data": true,
  "data_category": "personal",
  "summary": "Zwięzły opis po polsku: co się stało i jakie dane wyciekły.",
  "leaked_data_types": ["emails", "phones", "passwords", "pesel"],
  "sensitive_data_types": ["passwords", "pesel"],
  "is_critical": true,
  "scale": {
    "estimate": 150000,
    "display": "ok. 150 tys. użytkowników"
  },
  "sources": [
    {
      "title": "Komunikat firmy",
      "url": "https://example.com/komunikat",
      "published_at": "2026-03-18"
    }
  ],
  "notes": "Opcjonalna uwaga, np. że dzień incydentu jest przybliżony."
}
```

## Pola wymagane

| Pole | Znaczenie |
| --- | --- |
| `id` | Unikalny identyfikator incydentu. Format: `YYYY-MM-slug` albo `YYYY-MM-DD-slug`. Przy drugim incydencie tej samej firmy w tym samym miesiącu dodaj sufiks `-2`, `-3`. |
| `organization_name` | Publiczna nazwa firmy albo instytucji. |
| `organization_slug` | Stały identyfikator firmy: małe litery, cyfry, myślniki. Ten sam slug = ta sama firma. |
| `date` | Data incydentu albo data, gdy wyciek stał się znany jako zdarzenie. `YYYY-MM-DD`, a gdy dzień nie jest znany: `YYYY-MM`. |
| `country` | Kod ISO 3166-1 alpha-2, np. `PL`, `US`, `DE`, albo `GLOBAL`. |
| `involves_personal_data` | `true`, jeśli wyciekły dane osobowe. |
| `data_category` | `personal`, `other` albo `mixed`. |
| `summary` | 20–600 znaków, po polsku. |
| `leaked_data_types` | Niepusta lista typów z enumeracji poniżej. |
| `sensitive_data_types` | Podzbiór typów krytycznych. Może być pusty. |
| `is_critical` | `true` wtedy i tylko wtedy, gdy `sensitive_data_types` nie jest puste. |
| `sources` | Co najmniej jedno źródło `{ "title", "url", "published_at?" }`. |

## Pola opcjonalne

| Pole | Znaczenie |
| --- | --- |
| `disclosed_at` | Data ujawnienia, jeśli inna niż `date`. Ten sam format daty. |
| `scale` | `{ "estimate": 150000, "display": "ok. 150 tys. użytkowników" }`. `estimate` może być `null`. `display` jest wymagane, jeśli podajesz skalę. |
| `notes` | Krótka uwaga techniczna albo redakcyjna, do 800 znaków. |

## Dozwolone wartości

### `data_category`

- `personal` — wyłącznie albo głównie dane osobowe; wymaga `involves_personal_data: true`
- `other` — dane nieosobowe; wymaga `involves_personal_data: false`
- `mixed` — dane osobowe razem z innymi danymi; wymaga `involves_personal_data: true`

### `leaked_data_types`

`emails`, `phones`, `names`, `addresses`, `dates_of_birth`, `usernames`, `passwords`, `password_hashes`, `credit_cards`, `cvv`, `pesel`, `id_documents`, `medical`, `financial`, `bank_accounts`, `ip_addresses`, `location`, `employment`, `other`

### `sensitive_data_types` — dane krytyczne

Te wartości zawsze oznaczają incydent jako krytyczny i są wyróżniane w README oraz na stronie:

| Wartość | Etykieta |
| --- | --- |
| `passwords` | hasła |
| `credit_cards` | numery kart kredytowych |
| `cvv` | kody CVV |
| `pesel` | PESEL |
| `id_documents` | dowody osobiste |
| `medical` | dane medyczne |
| `financial` | dane finansowe |

Każda wartość z `sensitive_data_types` musi też wystąpić w `leaked_data_types`.

`password_hashes` **nie** jest automatycznie krytyczne. Jeśli wyciekły jawne hasła, użyj `passwords`.

## Zasady dopisywania

1. Dopisuj tylko incydenty potwierdzone publicznym źródłem.
2. Nie wymyślaj firm, dat ani liczb.
3. Zachowaj istniejące `id` i `organization_slug`. Nie zmieniaj sluga firmy przy kolejnym wycieku.
4. Jeśli ta sama firma wraca, użyj dokładnie tej samej `organization_name` i `organization_slug`.
5. `id` musi być unikalne w całej tablicy.
6. `id` powinno kończyć się slugiem firmy, np. `2026-03-przykladowa-firma` albo `2026-03-przykladowa-firma-2`.
7. Nie dodawaj własnych pól. Schemat odrzuca nieznane klucze.
8. Po edycji zawsze uruchom walidację. Nie commituj pliku, który nie przechodzi `npm run validate`.

## Codzienny przebieg aktualizacji

1. Zbierz nowe, sprawdzone informacje ze źródeł.
2. Dopisz rekordy na końcu `data/breaches.json` albo w dowolnym miejscu tablicy — README i strona i tak sortują od najnowszych.
3. `npm run validate`
4. `npm run generate`
5. `npm run build`
6. `npm test`
7. Commit tylko wtedy, gdy wszystkie kroki przejdą bez błędów.

Walidator sprawdza też spójność biznesową: unikalne `id`, zgodność nazwy firmy ze slugiem, prawdziwe daty kalendarzowe oraz zgodność `is_critical` z listą danych wrażliwych.
