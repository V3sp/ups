import { readFile } from "node:fs/promises";
import {
  ALLOWED_FIELDS,
  DATA_CATEGORIES,
  ISO_ALPHA2,
  LEAKED_DATA_TYPES,
  REQUIRED_FIELDS,
  SENSITIVE_DATA_TYPES,
} from "./constants.mjs";

const DATE_RE = /^(\d{4})-(0[1-9]|1[0-2])(?:-(0[1-9]|[12]\d|3[01]))?$/;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ID_RE = /^\d{4}-(0[1-9]|1[0-2])(?:-\d{2})?-[a-z0-9]+(?:-[a-z0-9]+)*$/;
const URL_RE = /^https?:\/\/[^\s]+$/i;

function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function daysInMonth(year, month) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

export function isValidPartialDate(value) {
  if (typeof value !== "string") return false;
  const match = DATE_RE.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = match[3] ? Number(match[3]) : null;
  if (year < 1990 || year > 2100) return false;
  if (day == null) return true;
  return day <= daysInMonth(year, month);
}

function push(errors, path, message) {
  errors.push({ path, message });
}

function uniqueStrings(values) {
  return new Set(values).size === values.length;
}

function validateSource(source, path, errors) {
  if (!isPlainObject(source)) {
    push(errors, path, "źródło musi być obiektem");
    return;
  }
  for (const key of Object.keys(source)) {
    if (!["title", "url", "published_at"].includes(key)) {
      push(errors, `${path}.${key}`, "niedozwolone pole źródła");
    }
  }
  if (typeof source.title !== "string" || source.title.trim().length < 3) {
    push(errors, `${path}.title`, "tytuł źródła musi mieć co najmniej 3 znaki");
  }
  if (typeof source.url !== "string" || !URL_RE.test(source.url)) {
    push(errors, `${path}.url`, "URL źródła musi zaczynać się od http:// lub https://");
  }
  if (
    source.published_at != null &&
    !isValidPartialDate(source.published_at)
  ) {
    push(
      errors,
      `${path}.published_at`,
      "published_at musi mieć format YYYY-MM-DD albo YYYY-MM",
    );
  }
}

function validateScale(scale, path, errors) {
  if (!isPlainObject(scale)) {
    push(errors, path, "scale musi być obiektem");
    return;
  }
  for (const key of Object.keys(scale)) {
    if (!["estimate", "display"].includes(key)) {
      push(errors, `${path}.${key}`, "niedozwolone pole skali");
    }
  }
  if (typeof scale.display !== "string" || scale.display.trim().length < 2) {
    push(errors, `${path}.display`, "scale.display jest wymagane");
  }
  if (
    scale.estimate != null &&
    (!Number.isInteger(scale.estimate) || scale.estimate < 0)
  ) {
    push(errors, `${path}.estimate`, "scale.estimate musi być liczbą całkowitą >= 0");
  }
}

function validateBreach(breach, index, errors) {
  const path = `[${index}]`;
  if (!isPlainObject(breach)) {
    push(errors, path, "rekord musi być obiektem");
    return;
  }

  for (const field of REQUIRED_FIELDS) {
    if (!(field in breach)) {
      push(errors, `${path}.${field}`, "brak wymaganego pola");
    }
  }
  for (const key of Object.keys(breach)) {
    if (!ALLOWED_FIELDS.has(key)) {
      push(errors, `${path}.${key}`, "niedozwolone pole");
    }
  }

  if (typeof breach.id !== "string" || !ID_RE.test(breach.id)) {
    push(
      errors,
      `${path}.id`,
      "id musi mieć format YYYY-MM-slug albo YYYY-MM-DD-slug",
    );
  }
  if (
    typeof breach.organization_name !== "string" ||
    breach.organization_name.trim().length < 2
  ) {
    push(errors, `${path}.organization_name`, "nazwa organizacji jest wymagana");
  }
  if (
    typeof breach.organization_slug !== "string" ||
    !SLUG_RE.test(breach.organization_slug)
  ) {
    push(
      errors,
      `${path}.organization_slug`,
      "slug organizacji może zawierać tylko małe litery, cyfry i myślniki",
    );
  }
  if (!isValidPartialDate(breach.date)) {
    push(errors, `${path}.date`, "date musi mieć format YYYY-MM-DD albo YYYY-MM");
  }
  if (breach.disclosed_at != null && !isValidPartialDate(breach.disclosed_at)) {
    push(
      errors,
      `${path}.disclosed_at`,
      "disclosed_at musi mieć format YYYY-MM-DD albo YYYY-MM",
    );
  }
  if (
    typeof breach.country !== "string" ||
    (breach.country !== "GLOBAL" && !ISO_ALPHA2.has(breach.country))
  ) {
    push(
      errors,
      `${path}.country`,
      "country musi być kodem ISO 3166-1 alpha-2 albo GLOBAL",
    );
  }
  if (typeof breach.involves_personal_data !== "boolean") {
    push(errors, `${path}.involves_personal_data`, "wymagana wartość true/false");
  }
  if (!DATA_CATEGORIES.includes(breach.data_category)) {
    push(
      errors,
      `${path}.data_category`,
      "data_category musi być personal, other albo mixed",
    );
  }
  if (typeof breach.summary !== "string" || breach.summary.trim().length < 20) {
    push(errors, `${path}.summary`, "summary musi mieć co najmniej 20 znaków");
  } else if (breach.summary.length > 600) {
    push(errors, `${path}.summary`, "summary może mieć najwyżej 600 znaków");
  }

  if (!Array.isArray(breach.leaked_data_types) || breach.leaked_data_types.length < 1) {
    push(errors, `${path}.leaked_data_types`, "wymagana niepusta lista typów danych");
  } else {
    if (!uniqueStrings(breach.leaked_data_types)) {
      push(errors, `${path}.leaked_data_types`, "typy danych nie mogą się powtarzać");
    }
    for (const type of breach.leaked_data_types) {
      if (!LEAKED_DATA_TYPES.includes(type)) {
        push(errors, `${path}.leaked_data_types`, `nieznany typ danych: ${type}`);
      }
    }
  }

  if (!Array.isArray(breach.sensitive_data_types)) {
    push(errors, `${path}.sensitive_data_types`, "wymagana lista, może być pusta");
  } else {
    if (!uniqueStrings(breach.sensitive_data_types)) {
      push(
        errors,
        `${path}.sensitive_data_types`,
        "typy wrażliwe nie mogą się powtarzać",
      );
    }
    for (const type of breach.sensitive_data_types) {
      if (!SENSITIVE_DATA_TYPES.includes(type)) {
        push(
          errors,
          `${path}.sensitive_data_types`,
          `niedozwolony typ wrażliwy: ${type}`,
        );
      }
      if (
        Array.isArray(breach.leaked_data_types) &&
        !breach.leaked_data_types.includes(type)
      ) {
        push(
          errors,
          `${path}.sensitive_data_types`,
          `${type} musi też występować w leaked_data_types`,
        );
      }
    }
  }

  if (typeof breach.is_critical !== "boolean") {
    push(errors, `${path}.is_critical`, "wymagana wartość true/false");
  } else if (Array.isArray(breach.sensitive_data_types)) {
    const shouldBeCritical = breach.sensitive_data_types.length > 0;
    if (breach.is_critical !== shouldBeCritical) {
      push(
        errors,
        `${path}.is_critical`,
        "is_critical musi być true wtedy i tylko wtedy, gdy sensitive_data_types nie jest puste",
      );
    }
  }

  if (breach.involves_personal_data === false && breach.data_category === "personal") {
    push(
      errors,
      `${path}.data_category`,
      "gdy involves_personal_data=false, kategoria nie może być personal",
    );
  }
  if (breach.involves_personal_data === true && breach.data_category === "other") {
    push(
      errors,
      `${path}.data_category`,
      "gdy involves_personal_data=true, kategoria nie może być other",
    );
  }

  if (breach.scale != null) validateScale(breach.scale, `${path}.scale`, errors);

  if (!Array.isArray(breach.sources) || breach.sources.length < 1) {
    push(errors, `${path}.sources`, "wymagane jest co najmniej jedno źródło");
  } else {
    breach.sources.forEach((source, sourceIndex) => {
      validateSource(source, `${path}.sources[${sourceIndex}]`, errors);
    });
  }

  if (breach.notes != null) {
    if (typeof breach.notes !== "string" || breach.notes.length > 800) {
      push(errors, `${path}.notes`, "notes musi być tekstem do 800 znaków");
    }
  }

  if (
    typeof breach.id === "string" &&
    typeof breach.organization_slug === "string" &&
    ID_RE.test(breach.id) &&
    !breach.id.endsWith(`-${breach.organization_slug}`) &&
    !new RegExp(`-${breach.organization_slug}-\\d+$`).test(breach.id)
  ) {
    push(
      errors,
      `${path}.id`,
      "id powinno kończyć się organization_slug albo organization_slug-N",
    );
  }
}

export function validateBreaches(data) {
  const errors = [];
  if (!Array.isArray(data)) {
    return {
      ok: false,
      errors: [{ path: "$", message: "plik główny musi być tablicą JSON" }],
    };
  }

  data.forEach((breach, index) => validateBreach(breach, index, errors));

  const ids = new Map();
  const namesBySlug = new Map();
  data.forEach((breach, index) => {
    if (!isPlainObject(breach)) return;
    if (typeof breach.id === "string") {
      if (ids.has(breach.id)) {
        push(
          errors,
          `[${index}].id`,
          `zduplikowane id, wcześniej w [${ids.get(breach.id)}]`,
        );
      } else {
        ids.set(breach.id, index);
      }
    }
    if (
      typeof breach.organization_slug === "string" &&
      typeof breach.organization_name === "string"
    ) {
      const previous = namesBySlug.get(breach.organization_slug);
      if (previous && previous !== breach.organization_name) {
        push(
          errors,
          `[${index}].organization_name`,
          `slug ${breach.organization_slug} ma już nazwę "${previous}"`,
        );
      } else {
        namesBySlug.set(breach.organization_slug, breach.organization_name);
      }
    }
  });

  return { ok: errors.length === 0, errors };
}

export async function loadJson(filePath) {
  const raw = await readFile(filePath, "utf8");
  try {
    return JSON.parse(raw);
  } catch (error) {
    const wrapped = new Error(`Nie można sparsować JSON: ${filePath}`);
    wrapped.cause = error;
    throw wrapped;
  }
}

export async function validateFile(filePath) {
  const data = await loadJson(filePath);
  return { data, ...validateBreaches(data) };
}

export function formatErrors(errors) {
  return errors.map((error) => `${error.path}: ${error.message}`).join("\n");
}
