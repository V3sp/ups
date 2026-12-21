export const DATA_TYPE_LABELS = {
  emails: "adresy e-mail",
  phones: "numery telefonów",
  names: "imiona i nazwiska",
  addresses: "adresy",
  dates_of_birth: "daty urodzenia",
  usernames: "nazwy użytkowników",
  passwords: "hasła",
  password_hashes: "skróty haseł",
  credit_cards: "numery kart kredytowych",
  cvv: "kody CVV",
  pesel: "PESEL",
  id_documents: "dowody osobiste",
  medical: "dane medyczne",
  financial: "dane finansowe",
  bank_accounts: "numery kont bankowych",
  ip_addresses: "adresy IP",
  location: "dane lokalizacji",
  employment: "dane o zatrudnieniu",
  other: "inne dane",
};

export const SENSITIVE_TYPES = [
  "passwords",
  "credit_cards",
  "cvv",
  "pesel",
  "id_documents",
  "medical",
  "financial",
];

export const CATEGORY_LABELS = {
  personal: "dane osobowe",
  other: "inne dane",
  mixed: "dane osobowe i inne",
};

const MONTHS = [
  "stycznia",
  "lutego",
  "marca",
  "kwietnia",
  "maja",
  "czerwca",
  "lipca",
  "sierpnia",
  "września",
  "października",
  "listopada",
  "grudnia",
];

const MONTHS_NOM = [
  "styczeń",
  "luty",
  "marzec",
  "kwiecień",
  "maj",
  "czerwiec",
  "lipiec",
  "sierpień",
  "wrzesień",
  "październik",
  "listopad",
  "grudzień",
];

export function labelDataType(type) {
  return DATA_TYPE_LABELS[type] || type;
}

export function countryFlag(country) {
  if (country === "GLOBAL") return "🌍";
  if (!/^[A-Z]{2}$/.test(country || "")) return "🏳️";
  return [...country]
    .map((ch) => String.fromCodePoint(127397 + ch.charCodeAt(0)))
    .join("");
}

export function formatDatePl(value) {
  if (!value) return "—";
  const monthOnly = /^(\d{4})-(\d{2})$/.exec(value);
  if (monthOnly) {
    return `${MONTHS_NOM[Number(monthOnly[2]) - 1]} ${monthOnly[1]}`;
  }
  const full = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!full) return value;
  return `${Number(full[3])} ${MONTHS[Number(full[2]) - 1]} ${full[1]}`;
}

export function yearOf(value) {
  return String(value || "").slice(0, 4);
}

export function dateSortKey(value) {
  return /^\d{4}-\d{2}$/.test(value) ? `${value}-01` : value;
}

export function sortBreachesNewestFirst(breaches) {
  return [...breaches].sort((a, b) => {
    const byDate = dateSortKey(b.date).localeCompare(dateSortKey(a.date));
    return byDate !== 0 ? byDate : a.id.localeCompare(b.id);
  });
}

export function groupByOrganization(breaches) {
  const groups = new Map();
  for (const breach of sortBreachesNewestFirst(breaches)) {
    if (!groups.has(breach.organization_slug)) {
      groups.set(breach.organization_slug, {
        organization_slug: breach.organization_slug,
        organization_name: breach.organization_name,
        incidents: [],
      });
    }
    groups.get(breach.organization_slug).incidents.push(breach);
  }
  return groups;
}

export function computeStats(breaches) {
  const groups = groupByOrganization(breaches);
  let repeat = 0;
  for (const group of groups.values()) {
    if (group.incidents.length > 1) repeat += 1;
  }
  return {
    total: breaches.length,
    polish: breaches.filter((item) => item.country === "PL").length,
    critical: breaches.filter((item) => item.is_critical).length,
    organizations: groups.size,
    repeatOrganizations: repeat,
  };
}

export function uniqueYears(breaches) {
  return [...new Set(breaches.map((item) => yearOf(item.date)).filter(Boolean))].sort(
    (a, b) => b.localeCompare(a),
  );
}

export function uniqueDataTypes(breaches) {
  const types = new Set();
  for (const breach of breaches) {
    for (const type of breach.leaked_data_types || []) types.add(type);
  }
  return [...types].sort((a, b) =>
    labelDataType(a).localeCompare(labelDataType(b), "pl"),
  );
}

export function matchesQuery(breach, query) {
  const needle = query.trim().toLocaleLowerCase("pl");
  if (!needle) return true;
  const haystack = [
    breach.organization_name,
    breach.organization_slug,
    breach.summary,
    breach.notes,
    breach.scale?.display,
    ...(breach.leaked_data_types || []).map(labelDataType),
    ...(breach.sensitive_data_types || []).map(labelDataType),
  ]
    .filter(Boolean)
    .join(" ")
    .toLocaleLowerCase("pl");
  return haystack.includes(needle);
}

export function filterBreaches(breaches, filters) {
  return sortBreachesNewestFirst(breaches).filter((breach) => {
    if (filters.polandOnly && breach.country !== "PL") return false;
    if (filters.criticalOnly && !breach.is_critical) return false;
    if (filters.year && yearOf(breach.date) !== filters.year) return false;
    if (
      filters.dataType &&
      !(breach.leaked_data_types || []).includes(filters.dataType)
    ) {
      return false;
    }
    return matchesQuery(breach, filters.query || "");
  });
}

export function highlightSensitive(breach) {
  return (breach.sensitive_data_types || []).filter((type) =>
    SENSITIVE_TYPES.includes(type),
  );
}
