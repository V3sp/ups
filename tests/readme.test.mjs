import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { renderReadme } from "../scripts/generate-readme.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

describe("README generation", () => {
  it("renders a Polish empty state with the mascot banner", async () => {
    const markdown = renderReadme([]);
    assert.match(markdown, /UPS — przegląd wycieków danych/);
    assert.match(markdown, /docs\/assets\/mascot\.jpg/);
    assert.match(markdown, /Na liście nie ma jeszcze żadnych wpisów/);
    assert.match(markdown, /Firmy z wieloma wyciekami/);
    assert.match(markdown, /Wszystkie incydenty \| 0/);
    assert.doesNotMatch(markdown, /Fikcyjna Sieć Handlowa Lumina/);
  });

  it("renders sample incidents, critical badges and repeat organizations", async () => {
    const sample = JSON.parse(
      await readFile(path.join(root, "examples/sample-breaches.json"), "utf8"),
    );
    const markdown = renderReadme(sample);
    assert.match(markdown, /Fikcyjna Sieć Handlowa Lumina/);
    assert.match(markdown, /Liczba incydentów: \*\*2\*\*/);
    assert.match(markdown, /🚨/);
    assert.match(markdown, /PESEL/);
    assert.match(markdown, /CVV/);
    assert.match(markdown, /hasła/);
    assert.match(markdown, /🇵🇱 PL/);
    assert.match(markdown, /🇺🇸 US/);
    assert.match(markdown, /🌍 GLOBAL/);
    assert.match(markdown, /Krytyczne wycieki \| 3/);
    assert.match(markdown, /Firmy z wieloma wyciekami \| 1/);
  });

  it("keeps the committed README in sync with live data", async () => {
    const live = JSON.parse(
      await readFile(path.join(root, "data/breaches.json"), "utf8"),
    );
    const committed = await readFile(path.join(root, "README.md"), "utf8");
    assert.equal(committed, renderReadme(live));
  });
});
