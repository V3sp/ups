# UPS — Przegląd wycieków danych

<p align="center">
  <img src="assets/mascot.jpg" alt="Maskotka UPS — kotka w okularach z laptopem" width="260" />
</p>

To krótka, publiczna lista wycieków danych i włamań, pisana po polsku dla znajomych. Przy każdym wpisie widać, kto ucierpiał, kiedy to się stało i czy wyciekły szczególnie wrażliwe dane. Lista jest aktualizowana codziennie na podstawie publicznych źródeł.

Ostatnia aktualizacja: 2026-12-21 · 58 incydentów — 27 z Polski, 31 ze świata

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
| **Pepper.pl** | 2026-12-18 | dane osobowe: e-mail, nazwa użytkownika, hash hasła | 🚨 **KRYTYCZNE**: hasła (hash) | nie podano | [Pepper.pl](https://www.pepper.pl/dyskusji/wazny-komunikat-dotyczacy-bezpieczenstwa-nieuprawniony-dostep-do-danych-uzytkownikow-pepper-1417978) |
| **biznes.gov.pl / Hurtownia Danych CEIDG** | 2026-12-18 | dane osobowe: imię, nazwisko, e-mail, PESEL (w tokenach dostępu) | 🚨 **KRYTYCZNE**: PESEL | ok. 5 tys. osób | [MRiT (gov.pl)](https://www.gov.pl/web/rozwoj-technologia/komunikat-ws-portalu-biznesgovpl2) |
| **Faktura.pl** | 2026-12-17 | dane osobowe: imię, nazwisko, e-mail, PESEL, archiwalne faktury | 🚨 **KRYTYCZNE**: PESEL | nie podano | [Interia Biznes](https://biznes.interia.pl/gospodarka/news-cyberatak-na-serwis-faktura-pl-wyciekly-dokumenty-nawet-z-ki,nId,23590810) |
| **Douglas** (także inne kraje) | 2026-12-15 | dane osobowe: imię, nazwisko, kontakt, częściowo hashe haseł | 🚨 **KRYTYCZNE**: hasła (hash) | nie podano | [Bankier.pl](https://www.bankier.pl/wiadomosc/wyciek-danych-w-sieci-douglas-klienci-w-polsce-musza-zmienic-hasla-9241761.html) |
| **Vienna Life** | 2026-12-08 | dane osobowe: imię, nazwisko, PESEL, nr dowodu, data ur., telefon, e-mail | 🚨 **KRYTYCZNE**: PESEL, nr dowodu osobistego | „część klientów” | [Sekurak](https://sekurak.pl/wyciek-z-vienna-life-w-szczegolnosci-wyciekly-numery-dowodow-osobistych/) |
| **Urząd Transportu Kolejowego (UTK)** | 2026-12-08 | dane osobowe: maszyniści z licencją z 2016 r. (PESEL, nr licencji), użytkownicy KeB, poczta | 🚨 **KRYTYCZNE**: PESEL | ok. 4,5 tys. osób | [UTK](https://utk.gov.pl/pl/aktualnosci/23694,Informacja-o-incydencie-bezpieczenstwa-w-UTK.html) |
| **SmartSPOT** | 2026-12-01 | dane osobowe: imię, adres, e-mail, telefon, nr konta, hash hasła, karty (skimmer 12–19.11) | 🚨 **KRYTYCZNE**: numer karty, data ważności, CVV, hasła (hash) | ok. 75 tys. klientów | [Sekurak](https://sekurak.pl/mamy-kolejny-wyciek-danych-kart-platniczych-w-polsce-numer-data-waznosci-i-kod-cvv-incydent-w-smartspot/) |
| **drEryk** | 2026-11-26 | dane placówek (NIP, REGON, e-mail, IP) + PESEL pacjentów | 🚨 **KRYTYCZNE**: PESEL | ok. 80 tys. pacjentów, 195 placówek | [drEryk](https://dreryk.pl/2026/11/30/informacja-dot-bezpieczenstwa-30-11-2026/) |
| **Autopay** | 2026-11-13 | dane kart płatniczych użytych do płatności | 🚨 **KRYTYCZNE**: karty płatnicze, CVV | nie podano | [Niebezpiecznik](https://niebezpiecznik.pl/post/autopay-potwierdza-ze-wlamywacz-mial-dostep-do-kodow-cvv2/) |
| **medNote** | 2026-11 | dane osobowe i medyczne: imię, nazwisko, PESEL, e-dokumenty | 🚨 **KRYTYCZNE**: PESEL | nie podano | [Rejestr wycieków danych](https://rejestrwyciekowdanych.pl/wyciek-danych-mednote) |
| **POLREGIO** (bilety.polregio.pl) | 2026-11 | dane osobowe: e-mail, hash hasła, IP | 🚨 **KRYTYCZNE**: hasła (hash) | ok. 5,75 tys. kont | [Rejestr wycieków danych](https://rejestrwyciekowdanych.pl/) |
| **IQ Dental** | 2026-10-07 | dane osobowe i medyczne: imię, nazwisko, PESEL, adres, notatki z wizyt | 🚨 **KRYTYCZNE**: PESEL | nie podano | [Niebezpiecznik](https://niebezpiecznik.pl/post/iq-dental/) |
| **Wakacje.pl** | 2026-10-03 | dane osobowe: imię, nazwisko, adres, e-mail, telefon, data ur., dane paszportowe | 🚨 **KRYTYCZNE**: dane paszportowe | nie podano | [Niebezpiecznik](https://niebezpiecznik.pl/post/wakacje-pl-zhackowane/) |
| **FELG Dent** | 2026-10-01 | dane osobowe i medyczne: imię, nazwisko, PESEL, adres, e-recepty | 🚨 **KRYTYCZNE**: PESEL | ok. 2 mln rekordów | [Sekurak](https://sekurak.pl/wyciek-incydent-bezpieczenstwa-w-felg-gabinety-dentystyczne-atakujacy-twierdza-ze-uzyskali-dostep-do-ponad-dwoch-milionow-rekordow-z-danymi-pacjentow/) |
| **Fakturownia** | 2026-09-29 | dane klientów, hashe haseł, klucze i hasła systemowe aplikacji | 🚨 **KRYTYCZNE**: hasła (hash z solą) | nie podano | [Niebezpiecznik](https://niebezpiecznik.pl/post/fakturownia-pl-zhackowana/) |
| **Medyc (Qbusoft)** | 2026-09-24 | dane osobowe i medyczne: imię, nazwisko, PESEL, adres, telefon, e-mail, wypisy | 🚨 **KRYTYCZNE**: PESEL | wiele placówek | [The Record](https://therecord.media/poland-cyberattack-medical-medyc) |
| **MyDr** | 2026-08 | dane osobowe: imię, nazwisko, PESEL, data ur., telefon | 🚨 **KRYTYCZNE**: PESEL | do 18,8 mln osób | [Zaufana Trzecia Strona](https://zaufanatrzeciastrona.pl/post/hakerzy-twierdza-ze-ukradli-dane-ponad-18-milionow-polek-i-polakow-z-firmy-mydr/) |

<a id="polska-pozostale-wycieki"></a>

## 🇵🇱 Polska — pozostałe wycieki

| Kto | Kiedy | Co wyciekło | Wrażliwe dane | Skala | Źródło |
| --- | --- | --- | --- | --- | --- |
| **OLX** | 2026-12-19 | dane osobowe: imię, nazwisko, NIP | — | nie podano | [CyberDefence24](https://cyberdefence24.pl/cyberbezpieczenstwo/wycieki-danych/olx-informuje-o-wycieku-danych-obejmuje-nip-y) |
| **Tauron** (Sprzedaż, Sprzedaż GZE) | 2026-12-17 | dane osobowe klientów, zakres nieujawniony | — | „znaczna baza klientów” | [Tauron](https://media.tauron.pl/pr/881766/informacja-dotyczaca-incydentu-bezpieczenstwa-danych-w-tauron-sprzedaz-i-tauron-sprzedaz-gze) |
| **Paymove** | 2026-12-16 | dane osobowe: e-mail, transakcje, nr rejestracyjne; partnerzy: NIP, nr rachunku | — | nie podano | [Rejestr wycieków danych](https://rejestrwyciekowdanych.pl/) |
| **PLL LOT** (dostawca zewnętrzny) | 2026-12-12 | dane z systemu reklamacji, zakres nieujawniony | — | nie podano | [Polska Grupa Lotnicza](https://pgl.pl/centrum-prasowe/informacja-o-incydencie-bezpieczenstwa-u-zewnetrznego-dostawcy-pll-lot/) |
| **KFC / Pizza Hut (AmRest, dostawca Stuart)** | 2026-12-11 | dane osobowe: imię, nazwisko, adres dostawy, e-mail, telefon | — | nie podano | [Sekurak](https://sekurak.pl/wyciek-danych-z-kfc-pizza-hut/) |
| **Uniseil** | 2026-12-10 | dane osobowe: imię, nazwisko, e-mail, telefon, adres | — | kilkaset osób | [Rejestr wycieków danych](https://rejestrwyciekowdanych.pl/) |
| **JYSK** (sklep B2B) | 2026-12-02 | dane osobowe: imię, nazwisko, e-mail, telefon, dane z faktur | — | ok. 30 tys. klientów firmowych | [Bankier.pl](https://www.bankier.pl/wiadomosc/wyciekly-dane-z-faktur-30-tys-firm-jysk-apeluje-o-ostroznosc-9241445.html) |
| **Enel-Med** | 2026-09-25 | dane osobowe i medyczne: imię, nazwisko, data ur., kontakt, dane o zdrowiu (bez PESEL) | — | ok. 25 tys. (szac.) | [ITHardware](https://ithardware.pl/aktualnosci/enel_med_sprawdz_powiadomienie-54836.html) |
| **Żabka** | 2026-08 | inne dane: zgłoszenia Jira, dane podwykonawców, dane dostępowe (wg sprzedawcy) | — | 541 tys. zgłoszeń (wg sprzedawcy) | [Niebezpiecznik](https://niebezpiecznik.pl/post/zabka-zhackowana-co-wycieklo/) |
| **Hotres** | 2026-07-03 | dane osobowe gości hoteli: imię, nazwisko, e-mail, telefon, daty i kwota pobytu | — | wiele hoteli | [Niebezpiecznik](https://niebezpiecznik.pl/post/wyciek-danych-gosci-wielu-polskich-hoteli/) |

<a id="swiat-krytyczne-wycieki"></a>

## 🌍 Świat — krytyczne wycieki

| Kto | Kraj | Kiedy | Co wyciekło | Wrażliwe dane | Skala | Źródło |
| --- | --- | --- | --- | --- | --- | --- |
| **Gumtree** | 🇬🇧 Wielka Brytania | 2026-12-14 | dane osobowe: imię, e-mail, telefon, hash hasła | 🚨 **KRYTYCZNE**: hasła (hash) | nie podano | [Gumtree](https://www.gumtree.com/info/safety/p/trust-safety/protecting-users/incident/gumtree-security-incident-december-2026/) |
| **Avant** | 🇺🇸 USA | 2026-12-11 | dane osobowe: SSN, dokumenty, nr kont, część kart Avant | 🚨 **KRYTYCZNE**: SSN, dokumenty tożsamości, karty płatnicze | ok. 11 mln osób | [SecurityWeek](https://www.securityweek.com/avant-data-breach-impacts-close-to-11-million-people/) |
| **Jet2** (dostawca Apexx) | 🇬🇧 Wielka Brytania | 2026-12-11 | dane osobowe, dane płatnicze 23 klientów | 🚨 **KRYTYCZNE**: dane płatnicze (23 os.) | ok. 75 tys. klientów | [BBC](https://www.bbc.com/news/articles/cwgkl47djn35o) |
| **Wizz Air** | 🇭🇺 Węgry | 2026-12-10 | dane osobowe: e-mail, hash hasła | 🚨 **KRYTYCZNE**: hasła (hash) | część kont | [Security Affairs](https://securityaffairs.com/205338/data-breach/ryanair-wasnt-alone-wizz-air-and-jet2-confirm-data-breaches.html) |
| **Changi Airport** | 🇸🇬 Singapur | 2026-12-10 | dane rezerwacji, dane paszportowe | 🚨 **KRYTYCZNE**: dane paszportowe | ok. 1,7 mln pasażerów | [The Straits Times](https://www.straitstimes.com/singapore/changi-airport-group-probing-cyberattack-passport-info-of-1-7m-passengers-exposed) |
| **Hargreaves Lansdown** | 🇬🇧 Wielka Brytania | 2026-12-09 | dane osobowe: kontakt, salda, numery NI | 🚨 **KRYTYCZNE**: National Insurance numbers | nie podano | [The Guardian](https://www.theguardian.com/business/2026/dec/09/hackers-hargreaves-lansdown-client-data-cyber-attack) |
| **MUJI (Ryohin Keikaku)** | 🇯🇵 Japonia | 2026-10-30 | dane osobowe: e-maile, pełne numery kart Muji Card | 🚨 **KRYTYCZNE**: numery kart płatniczych | do 27,26 mln rekordów | [The Japan Times](https://www.japantimes.co.jp/business/2026/11/12/muji-credit-card-leak/) |
| **Centralny Rejestr Osób (CPR)** | 🇩🇰 Dania | 2026-10-05 | dane osobowe: numery CPR, adresy | 🚨 **KRYTYCZNE**: krajowe numery identyfikacyjne (CPR) | ok. 8,8 mln osób | [BleepingComputer](https://www.bleepingcomputer.com/news/security/denmark-population-registry-data-breach-affects-88-million-people/) |
| **DriveWealth** | 🇺🇸 USA | 2026-09-29 | dane osobowe: SSN, dane finansowe, numery kart | 🚨 **KRYTYCZNE**: SSN, karty płatnicze | ponad 2,5 mln (sam Teksas) | [GovTech](https://www.govtech.com/security/texas-ag-drivewealth-data-breach-may-have-impacted-2-5m) |
| **IDScan.net** | 🇺🇸 USA | 2026-09-04 | dokumenty: prawa jazdy i inne dokumenty (także skany) | 🚨 **KRYTYCZNE**: dokumenty tożsamości | do 153 mln dokumentów | [BleepingComputer](https://www.bleepingcomputer.com/news/security/idscan-confirms-breach-tied-to-153-million-stolen-drivers-licenses/) |
| **EPARK Riraku & Este** | 🇯🇵 Japonia | 2026-07-31 | dane osobowe: imię, adres, telefon, e-mail, data ur., zaszyfrowane hasła | 🚨 **KRYTYCZNE**: hasła (zaszyfrowane) | ok. 33 mln rekordów | [HackD](https://hackd.jp/en/incidents/epark-relax-beauty-unauthorized-access-2026/) |
| **AssuranceAmerica** | 🇺🇸 USA | 2026-07-08 | dane osobowe: numery praw jazdy | 🚨 **KRYTYCZNE**: dokumenty tożsamości (prawo jazdy) | ok. 7 mln osób | [BleepingComputer](https://www.bleepingcomputer.com/news/security/assuranceamerica-data-breach-exposes-records-of-69-million-drivers/) |
| **AdaptHealth** | 🇺🇸 USA | 2026-07-02 | dane osobowe i medyczne, plik haseł do rozliczeń z ubezpieczycielami | 🚨 **KRYTYCZNE**: hasła | ok. 4,1 mln osób | [BleepingComputer](https://www.bleepingcomputer.com/news/security/adapthealth-confirms-41-million-people-exposed-in-july-cyberattack/) |
| **KDDI** | 🇯🇵 Japonia | 2026-06 | e-maile i hasła do poczty ISP (część jawnym tekstem) | 🚨 **KRYTYCZNE**: hasła | 12,2 mln e-maili, 7,6 mln haseł | [BleepingComputer](https://www.bleepingcomputer.com/news/security/japanese-telecom-giant-kddi-says-data-breach-affects-12-million-people/) |

<a id="swiat-pozostale-wycieki"></a>

## 🌍 Świat — pozostałe wycieki

| Kto | Kraj | Kiedy | Co wyciekło | Wrażliwe dane | Skala | Źródło |
| --- | --- | --- | --- | --- | --- | --- |
| **Konami** | 🇯🇵 Japonia | 2026-12-17 | dane osobowe: imię, data ur., telefon, adres, e-mail, login, zakupy (bez haseł i kart) | — | do 2,24 mln kont + 6 mln wysyłek | [BleepingComputer](https://www.bleepingcomputer.com/news/security/konami-breach-impacts-up-to-224-million-accounts-dating-back-to-2003/) |
| **Nestlé** | 🇨🇭 Szwajcaria | 2026-12 | dane osobowe pracowników i partnerów: imię, e-mail, stanowisko | — | ponad 1 mln e-maili | [BleepingComputer](https://www.bleepingcomputer.com/news/security/nestl-data-breach-exposed-information-of-1-million-accounts/) |
| **Ryanair** (dostawca Apexx) | 🇮🇪 Irlandia | 2026-12-11 | dane osobowe: imię, kontakt, nr rezerwacji (bez danych finansowych) | — | ok. 500 tys. pasażerów | [The Irish Times](https://www.irishtimes.com/business/2026/12/11/personal-details-of-half-a-million-ryanair-passengers-compromised-in-data-breach/) |
| **Lotte ON** | 🇰🇷 Korea Płd. | 2026-12-10 | dane osobowe: imię, telefon, e-mail, data ur., adres, konto do zwrotów | — | ok. 7,14 mln osób | [The Herald Business](https://biz.heraldcorp.com/article/10965811) |
| **Australia Post** | 🇦🇺 Australia | 2026-12-08 | dane osobowe nadawców i odbiorców, dane pracowników | — | ponad 5 mln osób | [ABC News](https://www.abc.net.au/news/2026-12-08/australia-post-hack-exposes-data-of-5-million-australians/107477284) |
| **Woolworths** | 🇦🇺 Australia | 2026-12-04 | dane osobowe: imię, data ur., adres, e-mail, telefon | — | ok. 14 mln osób | [Reuters](https://www.reuters.com/5f374b32b07b/world/asia-pacific/woolworths-says-cyber-incident-exposed-database-14-million-member-records-2026-12-04/) |
| **PLAID (KARTE) / ZOZOTOWN** | 🇯🇵 Japonia | 2026-11-13 | nieautoryzowany dostęp do platformy KARTE, zakres niepotwierdzony | — | nie podano | [ZOZO](https://corp.zozo.com/information/20261120-482917/) |
| **Nitori** | 🇯🇵 Japonia | 2026-11-09 | dane osobowe klientów (bez haseł i kart) | — | do ok. 3,8 mln rekordów | [BleepingComputer](https://www.bleepingcomputer.com/news/security/japanese-furniture-giant-nitori-says-hackers-stole-376m-customer-records/) |
| **Arara** (Arara Message) | 🇯🇵 Japonia | 2026-10-29 | dane osobowe: e-mail, imię, adres, telefon, data ur. | — | ok. 81,3 mln rekordów | [HackD](https://hackd.jp/en/incidents/arara-unauthorized-access-2026/) |
| **Capcom** `(2. wyciek)` | 🇯🇵 Japonia | 2026-10-22 | dane kont CAPCOM ID: e-mail, IP, daty logowań | — | ok. 11,7 mln kont | [CyberInsider](https://cyberinsider.com/capcom-data-breach-affecting-11-7-million-accounts-worldwide/) |
| **Ymirlink** (Cuenote) | 🇯🇵 Japonia | 2026-10-19 | dane z usługi e-mail marketingu, zakres do potwierdzenia | — | nie podano | [Ymirlink](https://ymir.co.jp/info/ymir-information20261019.html) |
| **Sagawa Express** | 🇯🇵 Japonia | 2026-10-01 | dane osobowe: imię, adres, telefon, e-mail nadawców i odbiorców | — | do 53,23 mln rekordów | [NHK World](https://www3.nhk.or.jp/nhkworld/news/20261023de64485/) |
| **Gyazo** | 🇯🇵 Japonia | 2026-09-16 | dane użytkowników i metadane obrazów (bez kart) | — | 23,62 mln rekordów | [Helpfeel](https://corp.helpfeel.com/news/news-20260916) |
| **Manchester Airports Group** | 🇬🇧 Wielka Brytania | 2026-08-27 | dane osobowe: adresy e-mail z Wi-Fi lotnisk | — | ok. 8,7 mln osób | [BBC](https://www.bbc.com/news/articles/c7v4353rry7o) |
| **Estore (Shopserve)** | 🇯🇵 Japonia | 2026-08-01 | dane osobowe, częściowe dane kart (bez pełnych numerów i CVV) | — | ok. 23,36 mln osób | [Hacked.com](https://hacked.com/news/shopserve-breach-final-report-23-million/) |
| **Aesto Health** | 🇺🇸 USA | 2026-08 | dane osobowe i medyczne pacjentów | — | ok. 9,54 mln osób | [HIPAA Journal](https://www.hipaajournal.com/aesto-health-data-breach/) |
| **iRhythm Technologies** | 🇺🇸 USA | 2026-06-15 | dane osobowe i medyczne pacjentów | — | nie podano | [BleepingComputer](https://www.bleepingcomputer.com/news/security/irhythm-discloses-data-breach-says-hackers-stole-patient-info/) |

<a id="firmy-z-wieloma-wyciekami"></a>

## 🔁 Firmy z wieloma wyciekami

Tu trafiają tylko organizacje, które miały więcej niż jeden incydent. Każda firma dostaje krótką historię wszystkich swoich wpisów.

- **Capcom** 🇯🇵
  - 2020-11: atak ransomware grupy Ragnar Locker, wyciek danych klientów i pracowników (wcześniejszy incydent, poza zakresem tabel).
  - 2026-10-22: wyciek danych CAPCOM ID, ok. 11,7 mln kont.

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
