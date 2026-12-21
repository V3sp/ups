export const LEAKED_DATA_TYPES = [
  "emails",
  "phones",
  "names",
  "addresses",
  "dates_of_birth",
  "usernames",
  "passwords",
  "password_hashes",
  "credit_cards",
  "cvv",
  "pesel",
  "id_documents",
  "medical",
  "financial",
  "bank_accounts",
  "ip_addresses",
  "location",
  "employment",
  "other",
];

export const SENSITIVE_DATA_TYPES = [
  "passwords",
  "credit_cards",
  "cvv",
  "pesel",
  "id_documents",
  "medical",
  "financial",
];

export const DATA_CATEGORIES = ["personal", "other", "mixed"];

export const DATA_TYPE_LABELS_PL = {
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

export const CATEGORY_LABELS_PL = {
  personal: "dane osobowe",
  other: "inne dane",
  mixed: "dane osobowe i inne",
};

export const MONTHS_PL = [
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

export const MONTHS_PL_NOMINATIVE = [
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

export const ISO_ALPHA2 = new Set([
  "AD","AE","AF","AG","AI","AL","AM","AO","AQ","AR","AS","AT","AU","AW","AX","AZ",
  "BA","BB","BD","BE","BF","BG","BH","BI","BJ","BL","BM","BN","BO","BQ","BR","BS","BT","BV","BW","BY","BZ",
  "CA","CC","CD","CF","CG","CH","CI","CK","CL","CM","CN","CO","CR","CU","CV","CW","CX","CY","CZ",
  "DE","DJ","DK","DM","DO","DZ",
  "EC","EE","EG","EH","ER","ES","ET",
  "FI","FJ","FK","FM","FO","FR",
  "GA","GB","GD","GE","GF","GG","GH","GI","GL","GM","GN","GP","GQ","GR","GS","GT","GU","GW","GY",
  "HK","HM","HN","HR","HT","HU",
  "ID","IE","IL","IM","IN","IO","IQ","IR","IS","IT",
  "JE","JM","JO","JP",
  "KE","KG","KH","KI","KM","KN","KP","KR","KW","KY","KZ",
  "LA","LB","LC","LI","LK","LR","LS","LT","LU","LV","LY",
  "MA","MC","MD","ME","MF","MG","MH","MK","ML","MM","MN","MO","MP","MQ","MR","MS","MT","MU","MV","MW","MX","MY","MZ",
  "NA","NC","NE","NF","NG","NI","NL","NO","NP","NR","NU","NZ",
  "OM",
  "PA","PE","PF","PG","PH","PK","PL","PM","PN","PR","PS","PT","PW","PY",
  "QA",
  "RE","RO","RS","RU","RW",
  "SA","SB","SC","SD","SE","SG","SH","SI","SJ","SK","SL","SM","SN","SO","SR","SS","ST","SV","SX","SY","SZ",
  "TC","TD","TF","TG","TH","TJ","TK","TL","TM","TN","TO","TR","TT","TV","TW","TZ",
  "UA","UG","UM","US","UY","UZ",
  "VA","VC","VE","VG","VI","VN","VU",
  "WF","WS",
  "YE","YT",
  "ZA","ZM","ZW",
]);

export const REQUIRED_FIELDS = [
  "id",
  "organization_name",
  "organization_slug",
  "date",
  "country",
  "involves_personal_data",
  "data_category",
  "summary",
  "leaked_data_types",
  "sensitive_data_types",
  "is_critical",
  "sources",
];

export const OPTIONAL_FIELDS = ["disclosed_at", "scale", "notes"];

export const ALLOWED_FIELDS = new Set([...REQUIRED_FIELDS, ...OPTIONAL_FIELDS]);
