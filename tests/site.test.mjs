import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import {
  computeStats,
  filterBreaches,
  groupByOrganization,
} from "../docs/lib.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

describe("static site", () => {
  it("ships a Polish GitHub Pages shell with mascot and filters", async () => {
    const html = await readFile(path.join(root, "docs/index.html"), "utf8");
    assert.match(html, /lang="pl"/);
    assert.match(html, /assets\/mascot\.jpg/);
    assert.match(html, /assets\/favicon\.png/);
    assert.match(html, /Tylko Polska/);
    assert.match(html, /Tylko krytyczne wycieki/);
    assert.match(html, /Szukaj firmy albo opisu/);
    assert.match(html, /Lista jest jeszcze pusta/);
    assert.match(html, /id="incident-list"/);
  });

  it("keeps Pages data in sync with the empty live dataset", async () => {
    const live = await readFile(path.join(root, "data/breaches.json"), "utf8");
    const pages = await readFile(path.join(root, "docs/data/breaches.json"), "utf8");
    assert.equal(pages, live);
    assert.deepEqual(JSON.parse(live), []);
  });

  it("filters, searches and groups the sample fixture", async () => {
    const sample = JSON.parse(
      await readFile(path.join(root, "examples/sample-breaches.json"), "utf8"),
    );
    const stats = computeStats(sample);
    assert.equal(stats.total, 6);
    assert.equal(stats.polish, 4);
    assert.equal(stats.critical, 3);
    assert.equal(stats.repeatOrganizations, 1);

    const groups = groupByOrganization(sample);
    assert.equal(groups.get("fikcyjna-lumina").incidents.length, 2);

    const poland = filterBreaches(sample, { polandOnly: true });
    assert.ok(poland.every((item) => item.country === "PL"));
    assert.equal(poland.length, 4);

    const critical = filterBreaches(sample, { criticalOnly: true });
    assert.ok(critical.every((item) => item.is_critical));
    assert.equal(critical.length, 3);

    const pesel = filterBreaches(sample, { dataType: "pesel" });
    assert.equal(pesel.length, 2);

    const year = filterBreaches(sample, { year: "2026" });
    assert.equal(year.length, 1);

    const search = filterBreaches(sample, { query: "lumina" });
    assert.equal(search.length, 2);

    const none = filterBreaches(sample, { query: "nieistniejaca-firma" });
    assert.equal(none.length, 0);
  });
});
