# UPS — Przegląd wycieków danych

<p align="center">
  <img src="assets/mascot.jpg" alt="Maskotka UPS — kotka w okularach z laptopem" width="260" />
</p>

To krótka, publiczna lista wycieków danych i włamań, pisana po polsku dla znajomych. Przy każdym wpisie widać, kto ucierpiał, kiedy to się stało i czy wyciekły szczególnie wrażliwe dane. Lista jest aktualizowana codziennie na podstawie publicznych źródeł.

## Legenda

- 🚨 **KRYTYCZNE** — wyciekły hasła, numery kart płatniczych, kody CVV, numery PESEL albo dokumenty tożsamości.
- **dane osobowe** — wyciekły informacje pozwalające rozpoznać konkretną osobę, ale bez powyższych danych krytycznych.
- **inne dane** — wyciekły dane firmowe albo techniczne, które same w sobie nie są danymi osobowymi.
- `🔁 2. wyciek` — ta sama firma pojawia się na liście kolejny raz. Pełna historia jest w sekcji [Firmy z wieloma wyciekami](#firmy-z-wieloma-wyciekami).

## Spis treści

- [🇵🇱 Polska — krytyczne wycieki](#polska-krytyczne-wycieki)
- [🇵🇱 Polska — pozostałe wycieki](#polska-pozostale-wycieki)
- [🌍 Świat — krytyczne wycieki](#swiat-krytyczne-wycieki)
- [🌍 Świat — pozostałe wycieki](#swiat-pozostale-wycieki)
- [🔁 Firmy z wieloma wyciekami](#firmy-z-wieloma-wyciekami)
- [Szablon wiersza](#szablon-wiersza)

Najnowsze wpisy są na górze każdej tabeli. Jeśli firma miała już wcześniejszy incydent, przy nazwie dopisz `(2. wyciek)`, `(3. wyciek)` itd.

<a id="polska-krytyczne-wycieki"></a>

## 🇵🇱 Polska — krytyczne wycieki

| Kto | Kiedy | Co wyciekło | Wrażliwe dane | Skala | Źródło |
| --- | --- | --- | --- | --- | --- |

_Lista wkrótce zostanie zasilona pierwszymi wpisami._

<a id="polska-pozostale-wycieki"></a>

## 🇵🇱 Polska — pozostałe wycieki

| Kto | Kiedy | Co wyciekło | Wrażliwe dane | Skala | Źródło |
| --- | --- | --- | --- | --- | --- |

_Lista wkrótce zostanie zasilona pierwszymi wpisami._

<a id="swiat-krytyczne-wycieki"></a>

## 🌍 Świat — krytyczne wycieki

| Kto | Kraj | Kiedy | Co wyciekło | Wrażliwe dane | Skala | Źródło |
| --- | --- | --- | --- | --- | --- | --- |

_Lista wkrótce zostanie zasilona pierwszymi wpisami._

<a id="swiat-pozostale-wycieki"></a>

## 🌍 Świat — pozostałe wycieki

| Kto | Kraj | Kiedy | Co wyciekło | Wrażliwe dane | Skala | Źródło |
| --- | --- | --- | --- | --- | --- | --- |

_Lista wkrótce zostanie zasilona pierwszymi wpisami._

<a id="firmy-z-wieloma-wyciekami"></a>

## 🔁 Firmy z wieloma wyciekami

Tu trafiają tylko organizacje, które miały więcej niż jeden incydent. Każda firma dostaje krótką historię wszystkich swoich wpisów.

_Na razie żadna firma nie ma na liście więcej niż jednego wycieku._

<a id="szablon-wiersza"></a>

## Szablon wiersza

<details>
<summary>Jak dopisać nowy wpis</summary>

```md
| **Nazwa firmy** | 2026-03-15 | dane osobowe: e-maile, telefony | — | ok. 20 tys. osób | [źródło](https://example.com) |
| **Nazwa firmy** `(2. wyciek)` | 2026-03-15 | dane osobowe: e-maile, hasła, PESEL | 🚨 **KRYTYCZNE**: hasła, PESEL | ok. 150 tys. osób | [źródło](https://example.com) |
| **Nazwa firmy** | 🇺🇸 USA | 2026-03 | inne dane: nazwy kont, adresy IP | — | ok. 80 tys. kont | [źródło](https://example.com) |
```

W tabelach światowych kolumna **Kraj** stoi zaraz po **Kto**. Datę bez znanego dnia zapisuj jako `RRRR-MM`.

</details>
