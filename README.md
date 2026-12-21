# UPS — przegląd wycieków danych

<p align="center">
  <img src="docs/assets/mascot.jpg" alt="Maskotka UPS — kotka w okularach z laptopem" width="280" />
</p>

<p align="center">
  <strong>Prosty, publiczny spis wycieków danych i włamań.</strong><br />
  Pisany po polsku, tak żeby dało się go pokazać znajomym bez żargonu.
</p>

UPS zbiera sprawdzone informacje o wyciekach: **kto** ucierpiał, **kiedy** to się stało, **jakie dane** wyciekły i **czy wśród nich były rzeczy szczególnie wrażliwe** — hasła, karty, CVV, PESEL, dokumenty, dane medyczne albo finansowe.

Lista jest aktualizowana na podstawie publicznych źródeł, w tym polskich serwisów o bezpieczeństwie oraz kont na X. To nie jest porada prawna ani pełny rejestr UODO. To czytelna ściąga.

## Podsumowanie

| Wskaźnik | Wartość |
| --- | ---: |
| Wszystkie incydenty | 0 |
| Incydenty w Polsce | 0 |
| Krytyczne wycieki | 0 |
| Firmy z wieloma wyciekami | 0 |

> Gdy na liście pojawi się wyciek haseł, kart, CVV, PESEL, dokumentów, danych medycznych albo finansowych, zostanie oznaczony jako krytyczny.

## Lista wycieków

Najnowsze wpisy są na górze. Flaga pokazuje kraj firmy albo zasięg globalny.

Na liście nie ma jeszcze żadnych wpisów.

Gdy pojawią się pierwsze sprawdzone incydenty, ta tabela wypełni się automatycznie. Pusta lista jest celowa: publiczne repozytorium nie publikuje zmyślonych wycieków.

## Firmy z wieloma wyciekami

Jedna firma może mieć kilka osobnych incydentów. Łączymy je stałym identyfikatorem firmy, żeby było widać całą historię, a nie tylko ostatni wpis.

Na razie żadna firma nie ma na liście więcej niż jednego wycieku.

## Jak czytać oznaczenia

- 🇵🇱 / inne flagi — kraj organizacji albo 🌍 przy zasięgu globalnym
- 🚨 — wyciek krytyczny, bo zawiera dane szczególnie wrażliwe
- **dane osobowe** — wyciekły informacje pozwalające zidentyfikować człowieka
- **Firmy z wieloma wyciekami** — ta sama organizacja pojawia się więcej niż raz

## Jak prowadzona jest ta lista

1. Wpisy trafiają do pliku `data/breaches.json`.
2. Skrypt sprawdza je względem schematu `schema/breaches.schema.json`.
3. Ten plik README oraz strona w katalogu `docs/` są generowane albo synchronizowane z tych samych danych.
4. Przykładowe, fikcyjne rekordy leżą wyłącznie w `examples/sample-breaches.json` i nie są publikowane jako prawdziwe wycieki.

Szczegóły formatu i codziennej aktualizacji: [docs/SCHEMA.md](docs/SCHEMA.md) oraz [CONTRIBUTING.md](CONTRIBUTING.md).

Strona dla czytelników: katalog `docs/` jest przygotowany pod GitHub Pages.

---

<p align="center">
  <sub>UPS · maskotka projektu pilnuje, żeby krytyczne wycieki było widać od razu.</sub>
</p>
