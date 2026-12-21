#!/usr/bin/env node
import path from "node:path";
import { fileURLToPath } from "node:url";
import { formatErrors, validateFile } from "./lib/validate.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const target = path.resolve(process.cwd(), process.argv[2] || path.join(root, "data/breaches.json"));

try {
  const result = await validateFile(target);
  if (!result.ok) {
    console.error(`Walidacja nie powiodła się: ${target}`);
    console.error(formatErrors(result.errors));
    process.exit(1);
  }
  console.log(`OK: ${target} (${result.data.length} rekordów)`);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
