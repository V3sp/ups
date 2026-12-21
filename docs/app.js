import {
  CATEGORY_LABELS,
  computeStats,
  countryFlag,
  filterBreaches,
  formatDatePl,
  groupByOrganization,
  highlightSensitive,
  labelDataType,
  uniqueDataTypes,
  uniqueYears,
} from "./lib.js";

const state = {
  breaches: [],
  query: "",
  polandOnly: false,
  criticalOnly: false,
  dataType: "",
  year: "",
};

const els = {
  stats: document.querySelector("#stats"),
  list: document.querySelector("#incident-list"),
  empty: document.querySelector("#empty-state"),
  emptyTitle: document.querySelector("#empty-title"),
  emptyText: document.querySelector("#empty-text"),
  search: document.querySelector("#search"),
  poland: document.querySelector("#filter-poland"),
  critical: document.querySelector("#filter-critical"),
  dataType: document.querySelector("#filter-type"),
  year: document.querySelector("#filter-year"),
  reset: document.querySelector("#reset-filters"),
  resultCount: document.querySelector("#result-count"),
};

function currentFilters() {
  return {
    query: state.query,
    polandOnly: state.polandOnly,
    criticalOnly: state.criticalOnly,
    dataType: state.dataType,
    year: state.year,
  };
}

function renderStats(breaches) {
  const stats = computeStats(breaches);
  els.stats.innerHTML = `
    <article class="stat"><span>Wszystkie incydenty</span><strong>${stats.total}</strong></article>
    <article class="stat"><span>W Polsce</span><strong>${stats.polish}</strong></article>
    <article class="stat"><span>Krytyczne wycieki</span><strong>${stats.critical}</strong></article>
    <article class="stat"><span>Firmy z wieloma wyciekami</span><strong>${stats.repeatOrganizations}</strong></article>
  `;
}

function fillSelect(select, values, getLabel, placeholder) {
  const current = select.value;
  select.innerHTML = `<option value="">${placeholder}</option>`;
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = getLabel(value);
    select.append(option);
  }
  select.value = values.includes(current) ? current : "";
}

function sourceList(sources) {
  return sources
    .map((source) => {
      const date = source.published_at
        ? ` · ${formatDatePl(source.published_at)}`
        : "";
      return `<li><a href="${escapeAttr(source.url)}" rel="noopener noreferrer" target="_blank">${escapeHtml(source.title)}</a>${date}</li>`;
    })
    .join("");
}

function badge(text, kind) {
  return `<span class="badge badge-${kind}">${escapeHtml(text)}</span>`;
}

function pluralPl(count, one, few, many) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (count === 1) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

function renderIncident(breach, orgGroup) {
  const sensitive = highlightSensitive(breach);
  const historyCount = orgGroup.incidents.length;
  const otherIncidents = orgGroup.incidents.filter((item) => item.id !== breach.id);
  const criticalBadges = sensitive
    .map((type) => badge(`🚨 ${labelDataType(type)}`, "critical"))
    .join("");
  const typeBadges = (breach.leaked_data_types || [])
    .filter((type) => !sensitive.includes(type))
    .map((type) => badge(labelDataType(type), "muted"))
    .join("");

  const history =
    historyCount > 1
      ? `<details class="history">
          <summary>Ta firma ma ${historyCount} ${pluralPl(historyCount, "wyciek", "wycieki", "wycieków")} na liście — pokaż historię</summary>
          <ol>
            ${orgGroup.incidents
              .map((item) => {
                const mark = item.is_critical ? "🚨 " : "";
                const current = item.id === breach.id ? " <em>(ten wpis)</em>" : "";
                return `<li>${mark}<strong>${formatDatePl(item.date)}</strong> — ${escapeHtml(item.summary)}${current}</li>`;
              })
              .join("")}
          </ol>
        </details>`
      : "";

  return `
    <article class="card ${breach.is_critical ? "card-critical" : ""}" id="${escapeAttr(breach.id)}">
      <header class="card-head">
        <div>
          <p class="eyebrow">${countryFlag(breach.country)} ${escapeHtml(breach.country)} · ${formatDatePl(breach.date)}</p>
          <h2>${escapeHtml(breach.organization_name)}</h2>
        </div>
        <div class="card-flags">
          ${breach.is_critical ? badge("Krytyczny wyciek", "critical") : badge("Bez danych krytycznych", "ok")}
          ${historyCount > 1 ? badge(`${historyCount} ${pluralPl(historyCount, "incydent", "incydenty", "incydentów")}`, "repeat") : ""}
        </div>
      </header>
      <p class="summary">${escapeHtml(breach.summary)}</p>
      <div class="badges">${criticalBadges}${typeBadges}</div>
      <dl class="meta">
        <div><dt>Rodzaj danych</dt><dd>${escapeHtml(CATEGORY_LABELS[breach.data_category] || breach.data_category)}</dd></div>
        <div><dt>Skala</dt><dd>${escapeHtml(breach.scale?.display || "nie podano")}</dd></div>
        <div><dt>Ujawniono</dt><dd>${breach.disclosed_at ? formatDatePl(breach.disclosed_at) : "tak jak data incydentu albo nie podano"}</dd></div>
      </dl>
      ${history}
      <div class="sources">
        <h3>Źródła</h3>
        <ul>${sourceList(breach.sources || [])}</ul>
      </div>
    </article>
  `;
}

function render() {
  const filtered = filterBreaches(state.breaches, currentFilters());
  const groups = groupByOrganization(state.breaches);
  renderStats(state.breaches);

  if (state.breaches.length === 0) {
    els.list.innerHTML = "";
    els.empty.hidden = false;
    els.emptyTitle.textContent = "Lista jest jeszcze pusta";
    els.emptyText.textContent =
      "Nie ma tu zmyślonych wpisów. Pierwsze sprawdzone wycieki pojawią się po aktualizacji danych. Wróć wkrótce.";
    els.resultCount.textContent = "0 wpisów";
    return;
  }

  if (filtered.length === 0) {
    els.list.innerHTML = "";
    els.empty.hidden = false;
    els.emptyTitle.textContent = "Nic nie pasuje do filtrów";
    els.emptyText.textContent =
      "Zmień wyszukiwanie albo wyczyść filtry, żeby zobaczyć pozostałe incydenty.";
    els.resultCount.textContent = "0 wpisów";
    return;
  }

  els.empty.hidden = true;
  els.resultCount.textContent =
    filtered.length === 1 ? "1 wpis" : `${filtered.length} wpisów`;
  els.list.innerHTML = filtered
    .map((breach) => renderIncident(breach, groups.get(breach.organization_slug)))
    .join("");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll("'", "&#39;");
}

async function loadBreaches() {
  const response = await fetch("./data/breaches.json", { cache: "no-store" });
  if (!response.ok) {
    throw new Error("Nie udało się wczytać danych.");
  }
  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Plik z danymi ma niepoprawny kształt.");
  }
  return data;
}

function bindControls() {
  els.search.addEventListener("input", () => {
    state.query = els.search.value;
    render();
  });
  els.poland.addEventListener("change", () => {
    state.polandOnly = els.poland.checked;
    render();
  });
  els.critical.addEventListener("change", () => {
    state.criticalOnly = els.critical.checked;
    render();
  });
  els.dataType.addEventListener("change", () => {
    state.dataType = els.dataType.value;
    render();
  });
  els.year.addEventListener("change", () => {
    state.year = els.year.value;
    render();
  });
  els.reset.addEventListener("click", () => {
    state.query = "";
    state.polandOnly = false;
    state.criticalOnly = false;
    state.dataType = "";
    state.year = "";
    els.search.value = "";
    els.poland.checked = false;
    els.critical.checked = false;
    els.dataType.value = "";
    els.year.value = "";
    render();
  });
}

async function main() {
  bindControls();
  try {
    state.breaches = await loadBreaches();
    fillSelect(els.dataType, uniqueDataTypes(state.breaches), labelDataType, "Wszystkie typy danych");
    fillSelect(els.year, uniqueYears(state.breaches), (year) => year, "Wszystkie lata");
    render();
  } catch (error) {
    els.empty.hidden = false;
    els.emptyTitle.textContent = "Nie udało się wczytać listy";
    els.emptyText.textContent =
      "Odśwież stronę za chwilę. Jeśli problem zostanie, dane mogły nie zostać jeszcze opublikowane.";
    console.error(error);
  }
}

main();
