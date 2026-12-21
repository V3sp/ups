import {
  CATEGORY_LABELS_PL,
  DATA_TYPE_LABELS_PL,
  MONTHS_PL,
  MONTHS_PL_NOMINATIVE,
  SENSITIVE_DATA_TYPES,
} from "./constants.mjs";

export function countryFlag(country) {
  if (country === "GLOBAL") return "🌍";
  if (!/^[A-Z]{2}$/.test(country)) return "🏳️";
  const chars = [...country].map((ch) =>
    String.fromCodePoint(127397 + ch.charCodeAt(0)),
  );
  return chars.join("");
}

export function formatDatePl(value) {
  if (!value) return "—";
  const monthOnly = /^(\d{4})-(\d{2})$/.exec(value);
  if (monthOnly) {
    const year = monthOnly[1];
    const month = Number(monthOnly[2]);
    return `${MONTHS_PL_NOMINATIVE[month - 1]} ${year}`;
  }
  const full = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!full) return value;
  const year = full[1];
  const month = Number(full[2]);
  const day = Number(full[3]);
  return `${day} ${MONTHS_PL[month - 1]} ${year}`;
}

export function dateSortKey(value) {
  if (/^\d{4}-\d{2}$/.test(value)) return `${value}-01`;
  return value;
}

export function labelDataType(type) {
  return DATA_TYPE_LABELS_PL[type] || type;
}

export function labelCategory(category) {
  return CATEGORY_LABELS_PL[category] || category;
}

export function isSensitiveType(type) {
  return SENSITIVE_DATA_TYPES.includes(type);
}

export function sortBreachesNewestFirst(breaches) {
  return [...breaches].sort((a, b) => {
    const byDate = dateSortKey(b.date).localeCompare(dateSortKey(a.date));
    if (byDate !== 0) return byDate;
    return a.id.localeCompare(b.id);
  });
}

export function groupByOrganization(breaches) {
  const groups = new Map();
  for (const breach of sortBreachesNewestFirst(breaches)) {
    const key = breach.organization_slug;
    if (!groups.has(key)) {
      groups.set(key, {
        organization_slug: key,
        organization_name: breach.organization_name,
        incidents: [],
      });
    }
    groups.get(key).incidents.push(breach);
  }
  return [...groups.values()].sort((a, b) => {
    if (b.incidents.length !== a.incidents.length) {
      return b.incidents.length - a.incidents.length;
    }
    return a.organization_name.localeCompare(b.organization_name, "pl");
  });
}

export function computeStats(breaches) {
  const organizations = groupByOrganization(breaches);
  return {
    total: breaches.length,
    polish: breaches.filter((item) => item.country === "PL").length,
    critical: breaches.filter((item) => item.is_critical).length,
    personal: breaches.filter((item) => item.involves_personal_data).length,
    organizations: organizations.length,
    repeatOrganizations: organizations.filter((org) => org.incidents.length > 1)
      .length,
  };
}

export function escapeMarkdown(text) {
  return String(text).replace(/\|/g, "\\|").replace(/\n/g, " ");
}

export function criticalBadges(breach) {
  if (!breach.is_critical) return "—";
  const labels = breach.sensitive_data_types.map((type) => labelDataType(type));
  return `🚨 ${labels.join(", ")}`;
}
