import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { validateBreaches, validateFile } from "../scripts/lib/validate.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function loadSample() {
  return JSON.parse(
    await readFile(path.join(root, "examples/sample-breaches.json"), "utf8"),
  );
}

describe("schema validation", () => {
  it("accepts the empty live dataset", async () => {
    const result = await validateFile(path.join(root, "data/breaches.json"));
    assert.equal(result.ok, true);
    assert.deepEqual(result.data, []);
  });

  it("accepts the fictional sample fixture", async () => {
    const result = await validateFile(
      path.join(root, "examples/sample-breaches.json"),
    );
    assert.equal(result.ok, true, result.errors?.map((e) => e.message).join("\n"));
    assert.ok(result.data.length >= 5);
    const lumina = result.data.filter(
      (item) => item.organization_slug === "fikcyjna-lumina",
    );
    assert.equal(lumina.length, 2);
    assert.ok(result.data.some((item) => item.sensitive_data_types.includes("pesel")));
    assert.ok(result.data.some((item) => item.sensitive_data_types.includes("cvv")));
    assert.ok(
      result.data.some((item) => item.sensitive_data_types.includes("passwords")),
    );
  });

  it("rejects a missing required field", async () => {
    const sample = await loadSample();
    delete sample[0].summary;
    const result = validateBreaches(sample);
    assert.equal(result.ok, false);
    assert.ok(result.errors.some((error) => error.path.endsWith(".summary")));
  });

  it("rejects duplicate ids", async () => {
    const sample = await loadSample();
    sample[1].id = sample[0].id;
    const result = validateBreaches(sample);
    assert.equal(result.ok, false);
    assert.ok(result.errors.some((error) => error.message.includes("zduplikowane")));
  });

  it("rejects a critical flag that does not match sensitive types", async () => {
    const sample = await loadSample();
    sample[0].is_critical = false;
    const result = validateBreaches(sample);
    assert.equal(result.ok, false);
    assert.ok(result.errors.some((error) => error.path.endsWith(".is_critical")));
  });

  it("rejects an impossible calendar date", async () => {
    const sample = await loadSample();
    sample[0].date = "2026-02-31";
    const result = validateBreaches(sample);
    assert.equal(result.ok, false);
    assert.ok(result.errors.some((error) => error.path.endsWith(".date")));
  });

  it("rejects a sensitive type missing from leaked_data_types", async () => {
    const sample = await loadSample();
    sample[0].leaked_data_types = ["emails", "phones"];
    const result = validateBreaches(sample);
    assert.equal(result.ok, false);
    assert.ok(
      result.errors.some((error) => error.path.endsWith(".sensitive_data_types")),
    );
  });

  it("rejects an unknown country code", async () => {
    const sample = await loadSample();
    sample[0].country = "Poland";
    const result = validateBreaches(sample);
    assert.equal(result.ok, false);
    assert.ok(result.errors.some((error) => error.path.endsWith(".country")));
  });

  it("rejects mismatched organization names for the same slug", async () => {
    const sample = await loadSample();
    sample[1].organization_name = "Inna nazwa Luminy";
    const result = validateBreaches(sample);
    assert.equal(result.ok, false);
    assert.ok(
      result.errors.some((error) => error.path.endsWith(".organization_name")),
    );
  });
});
