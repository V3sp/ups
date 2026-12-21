#!/usr/bin/env node
import { copyFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { formatErrors, validateFile } from "./lib/validate.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "data/breaches.json");
const destinationDir = path.join(root, "docs/data");
const destination = path.join(destinationDir, "breaches.json");

const result = await validateFile(source);
if (!result.ok) {
  console.error("Nie można zbudować strony: data/breaches.json jest niepoprawny.");
  console.error(formatErrors(result.errors));
  process.exit(1);
}

await mkdir(destinationDir, { recursive: true });
await copyFile(source, destination);
console.log(`Zsynchronizowano ${source} -> ${destination}`);
