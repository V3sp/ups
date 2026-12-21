#!/usr/bin/env node
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  computeStats,
  countryFlag,
  criticalBadges,
  escapeMarkdown,
  formatDatePl,
  groupByOrganization,
  labelCategory,
  labelDataType,
  sortBreachesNewestFirst,
} from "./lib/format.mjs";
import { formatErrors, validateFile } from "./lib/validate.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function parseArgs(argv) {
  const options = {
    input: path.join(root, "data/breaches.json"),
    output: path.join(root, "README.md"),
  };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--input") options.input = path.resolve(argv[++i]);
    else if (argv[i] === "--output") options.output = path.resolve(argv[++i]);
  }
  return options;
}

function renderStats(stats) {
  return [
    "| Wskaźnik | Wartość |",
    "| --- | ---: |",
    `| Wszystkie incydenty | ${stats.total} |`,
    `| Incydenty w Polsce | ${stats.polish} |`,
    `| Krytyczne wycieki | ${stats.critical} |`,
    `| Firmy z wieloma wyciekami | ${stats.repeatOrganizations} |`,
  ].join("\n");
}

function renderTable(breaches) {
  if (breaches.length === 0) {
    return [
      "Na liście nie ma jeszcze żadnych wpisów.",
      "",
      "Gdy pojawią się pierwsze sprawdzone incydenty, ta tabela wypełni się automatycznie. Pusta lista jest celowa: publiczne repozytorium nie publikuje zmyślonych wycieków.",
    ].join("\n");
  }

  const rows = sortBreachesNewestFirst(breaches).map((breach) => {
    const org = escapeMarkdown(breach.organization_name);
    const summary = escapeMarkdown(breach.summary);
    const types = breach.leaked_data_types.map(labelDataType).join(", ");
    const scale = breach.scale?.display ? escapeMarkdown(breach.scale.display) : "—";
    const critical = breach.is_critical ? `**${criticalBadges(breach)}**` : "—";
    return `| ${formatDatePl(breach.date)} | ${org} | ${countryFlag(breach.country)} ${breach.country} | ${labelCategory(breach.data_category)} | ${escapeMarkdown(types)} | ${scale} | ${critical} | ${summary} |`;
  });

  return [
    "| Data | Firma | Kraj | Rodzaj | Co wyciekło | Skala | Krytyczne | Opis |",
    "| --- | --- | --- | --- | --- | --- | --- | --- |",
    ...rows,
  ].join("\n");
}

function renderRepeatOrganizations(breaches) {
  const repeats = groupByOrganization(breaches).filter(
    (org) => org.incidents.length > 1,
  );
  if (repeats.length === 0) {
    return "Na razie żadna firma nie ma na liście więcej niż jednego wycieku.";
  }

  return repeats
    .map((org) => {
      const lines = [
        `### ${org.organization_name}`,
        "",
        `Liczba incydentów: **${org.incidents.length}** · identyfikator: \`${org.organization_slug}\``,
        "",
      ];
      for (const incident of org.incidents) {
        const mark = incident.is_critical ? "🚨 " : "";
        lines.push(
          `- ${mark}**${formatDatePl(incident.date)}** — ${escapeMarkdown(incident.summary)}`,
        );
      }
      return lines.join("\n");
    })
    .join("\n\n");
}

export function renderReadme(breaches) {
  const stats = computeStats(breaches);
  return `# UPS — przegląd wycieków danych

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

${renderStats(stats)}

${
  stats.critical > 0
    ? "> 🚨 **Krytyczny wyciek** oznacza, że wśród ujawnionych danych były hasła, karty, CVV, PESEL, dokumenty tożsamości, dane medyczne albo finansowe."
    : "> Gdy na liście pojawi się wyciek haseł, kart, CVV, PESEL, dokumentów, danych medycznych albo finansowych, zostanie oznaczony jako krytyczny."
}

## Lista wycieków

Najnowsze wpisy są na górze. Flaga pokazuje kraj firmy albo zasięg globalny.

${renderTable(breaches)}

## Firmy z wieloma wyciekami

Jedna firma może mieć kilka osobnych incydentów. Łączymy je stałym identyfikatorem firmy, żeby było widać całą historię, a nie tylko ostatni wpis.

${renderRepeatOrganizations(breaches)}

## Jak czytać oznaczenia

- 🇵🇱 / inne flagi — kraj organizacji albo 🌍 przy zasięgu globalnym
- 🚨 — wyciek krytyczny, bo zawiera dane szczególnie wrażliwe
- **dane osobowe** — wyciekły informacje pozwalające zidentyfikować człowieka
- **Firmy z wieloma wyciekami** — ta sama organizacja pojawia się więcej niż raz

## Jak prowadzona jest ta lista

1. Wpisy trafiają do pliku \`data/breaches.json\`.
2. Skrypt sprawdza je względem schematu \`schema/breaches.schema.json\`.
3. Ten plik README oraz strona w katalogu \`docs/\` są generowane albo synchronizowane z tych samych danych.
4. Przykładowe, fikcyjne rekordy leżą wyłącznie w \`examples/sample-breaches.json\` i nie są publikowane jako prawdziwe wycieki.

Szczegóły formatu i codziennej aktualizacji: [docs/SCHEMA.md](docs/SCHEMA.md) oraz [CONTRIBUTING.md](CONTRIBUTING.md).

Strona dla czytelników: katalog \`docs/\` jest przygotowany pod GitHub Pages.

---

<p align="center">
  <sub>UPS · maskotka projektu pilnuje, żeby krytyczne wycieki było widać od razu.</sub>
</p>
`;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const result = await validateFile(options.input);
  if (!result.ok) {
    console.error(`Nie można wygenerować README: ${options.input} jest niepoprawny.`);
    console.error(formatErrors(result.errors));
    process.exit(1);
  }
  const markdown = renderReadme(result.data);
  await writeFile(options.output, markdown, "utf8");
  console.log(`Zapisano ${options.output} (${result.data.length} rekordów)`);
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  await main();
}
