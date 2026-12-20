/*! Turning Point — "Thirteen Days, 1962" scenario preset. AGPL-3.0-or-later (see LICENSE). Built on Open Historia's preset generator. */
// The world on 16 October 1962, the morning President Kennedy is shown the
// photographs of Soviet missile sites in Cuba.
//
// Borders are approximated from modern admin-1 regions. Overrides only where 1962
// differs from today: the Soviet Union, the two Germanys, Yugoslavia and
// Czechoslovakia are whole; the two Vietnams split at the 17th parallel; the
// colonies that were still colonies in October 1962 go back to their empires.
// Known approximations, also told to the model:
//   - West Berlin is inside the Berlin region, shown East German.
//   - Western New Guinea has been under UN administration since 1 October 1962,
//     on its way to Indonesia; it is shown Dutch.
//
// Sources checked: independence dates of each former colony (Algeria 5 July
// 1962, Rwanda and Burundi 1 July, Jamaica 6 August, Trinidad 31 August, Uganda
// 9 October; Kenya, Zanzibar, Malta, Malawi, Zambia only later), the 1954 Geneva
// Accords (17th parallel), the 1949 armistice lines (West Bank under Jordan, Gaza
// under Egypt), and the US administration of Okinawa until 1972.

const ids = (prefix, nums) => nums.map((n) => `${prefix}.${n}_1`);
const assign = (owner, list) => Object.fromEntries(list.map((id) => [id, owner]));

export default {
  id: "missile-crisis-1962",

  meta: {
    name: "Thirteen Days — 1962",
    heroTitle: "Thirteen Days",
    heroSubtitle: "The Cold War at its most dangerous, 16 October 1962",
    eyebrow: "Historical Scenario",
    subtitle: "16 October 1962",
    accentColor: "#2f6f6a",
    coverImage: "public/covers/missile-crisis-1962.jpg",
    description:
      "A U-2 has photographed Soviet missiles ninety miles from Florida. Two superpowers with " +
      "enough warheads to end civilisation have days to decide what happens next, while a " +
      "third of the world is newly free and choosing sides.",
  },

  relabelOwnedCountries: false,
  unassignedKeepModernOwner: true,

  game: { country: "USA", startDate: "1962-10-16", gameDate: "1962-10-16" },

  polities: {
    SOV: { name: "Soviet Union", color: "#a12020", aliases: ["USSR", "Soviet Russia"] },
    USA: { name: "United States", color: "#3a6fb0", aliases: ["America", "United States of America", "USA"] },
    FRG: { name: "West Germany", color: "#5a5a5a", aliases: ["Federal Republic of Germany", "FRG", "Bonn"] },
    GDR: { name: "East Germany", color: "#7a4a4a", aliases: ["German Democratic Republic", "GDR", "DDR"] },
    CZS: { name: "Czechoslovakia", color: "#5a8fb0", aliases: ["Czechoslovak Socialist Republic"] },
    YUG: { name: "Yugoslavia", color: "#6a8caf", aliases: ["Socialist Federal Republic of Yugoslavia"] },
    PRC: { name: "People's Republic of China", color: "#c23a2a", aliases: ["China", "Red China", "PRC"] },
    ROC: { name: "Republic of China", color: "#3a5aa0", aliases: ["Taiwan", "Nationalist China", "Formosa"] },
    DRV: { name: "North Vietnam", color: "#b04a3a", aliases: ["Democratic Republic of Vietnam"] },
    RVN: { name: "South Vietnam", color: "#c0a03a", aliases: ["Republic of Vietnam"] },
    GBR: { name: "United Kingdom", color: "#c0507a", aliases: ["Britain", "Great Britain", "British Empire"] },
    FRA: { name: "France", color: "#3f6fd0", aliases: ["French Republic", "Fifth Republic"] },
    POR: { name: "Portugal", color: "#2e7d6b", aliases: ["Estado Novo", "Portuguese Empire"] },
    ESP: { name: "Spain", color: "#d0a02e", aliases: ["Francoist Spain", "Spanish State"] },
    NLD: { name: "Netherlands", color: "#e08a2e", aliases: ["Holland"] },
    AUS: { name: "Australia", color: "#5a9a6a", aliases: ["Commonwealth of Australia"] },
    FRN: { name: "Federation of Rhodesia and Nyasaland", color: "#8a7a4a", aliases: ["Central African Federation", "Rhodesia"] },
    TAN: { name: "Tanganyika", color: "#4a8a6a", aliases: ["Republic of Tanganyika"] },
    UAR: { name: "United Arab Republic", color: "#b08a3a", aliases: ["Egypt"] },
    JOR: { name: "Jordan", color: "#7a6a9a", aliases: ["Hashemite Kingdom of Jordan"] },
    SYR: { name: "Syria", color: "#6a8a5a", aliases: ["Syrian Arab Republic"] },
    ETH: { name: "Ethiopia", color: "#5a8a3a", aliases: ["Ethiopian Empire"] },
    SUD: { name: "Sudan", color: "#9a7a5a", aliases: ["Republic of the Sudan"] },
    ZAF: { name: "South Africa", color: "#6a7a5a", aliases: ["Republic of South Africa"] },
    CYP: { name: "Cyprus", color: "#b07a3a", aliases: ["Republic of Cyprus"] },
    PAK: { name: "Pakistan", color: "#3a7a4a", aliases: ["East Pakistan", "West Pakistan"] },
  // The dominions, the Raj and the great colonies are countries of their own, each
  // tied to the power that rules it (see `subjects` below).
    ANG: { name: "Portuguese Angola", color: "#3e9a85", aliases: ["Angola"] },
    MOZ: { name: "Portuguese Mozambique", color: "#4aa890", aliases: ["Mozambique"] },
  },

  countryAssignments: {
    SOV: ["RUS", "UKR", "BLR", "LTU", "LVA", "EST", "MDA", "KAZ", "UZB", "TKM", "TJK", "KGZ", "GEO", "ARM", "AZE"],
    USA: ["ASM", "UMI", "VIR", "USA", "PRI", "GUM", "MNP", "PLW", "MHL", "FSM"],
    FRG: ["DEU"],
    CZS: ["CZE", "SVK"],
    YUG: ["SRB", "HRV", "BIH", "MNE", "MKD", "SVN", "XKO"],
    PRC: ["CHN"],
    ROC: ["TWN"],
    RVN: ["VNM"],
    GBR: ["AIA", "BMU", "CYM", "VGB", "TCA", "MSR", "SHN", "VCT", "XAD", "TUV", "VUT", 
      "GBR", "KEN", "BWA", "LSO", "SWZ", "GMB", "MUS", "SYC",
      "GUY", "BLZ", "BHS", "BRB", "ATG", "DMA", "GRD", "KNA", "LCA",
      "MLT", "SGP", "BRN", "BHR", "QAT", "ARE", "FJI", "SLB", "TON",
    ],
    FRA: ["BLM", "MYT", "SPM", "WLF", "ATF", "FRA", "DJI", "COM", "GUF", "NCL", "PYF", "REU", "GLP", "MTQ"],
    POR: ["PRT", "GNB", "CPV", "STP", "TLS"],
    ANG: ["AGO"],
    MOZ: ["MOZ"],
    ESP: ["ESP", "ESH", "GNQ"],
    NLD: ["BES", "NLD", "SUR"],
    AUS: ["NRU", "AUS", "PNG"],
    FRN: ["ZWE", "ZMB", "MWI"],
    TAN: ["TZA"],
    UAR: ["EGY"],
    JOR: ["JOR"],
    SYR: ["SYR"],
    ETH: ["ETH", "ERI"],
    SUD: ["SDN", "SSD"],
    ZAF: ["ZAF", "NAM"],
    PAK: ["PAK", "BGD"],
    // Cyprus is one republic (independent 1960); the island was divided only in 1974.
    CYP: ["CYP", "ZNC"],
  },

  regionAssignments: {
    // East Germany: Berlin, Brandenburg, Mecklenburg, Saxony, Saxony-Anhalt, Thuringia.
    ...assign("GDR", ids("DEU", [3, 4, 8, 13, 14, 16])),
    // North Vietnam: everything north of the Ben Hai river (Quang Binh and up).
    ...assign("DRV", ids("VNM", [14, 20, 22, 23, 26, 27, 28, 29, 30, 31, 35, 36, 38, 3, 40, 41, 42, 44, 46, 49, 4, 52, 55, 56, 57, 5, 60, 62, 63])),
    // British North Borneo (Sabah), Sarawak and Labuan join Malaysia only in 1963.
    ...assign("GBR", ids("MYS", [13, 14, 5])),
    // Aden and the Federation of South Arabia.
    ...assign("GBR", ids("YEM", [1, 15, 2, 4, 20, 12, 7])),
    // Zanzibar and Pemba: a British protectorate until December 1963.
    ...assign("GBR", ids("TZA", [18, 19, 28, 29])),
    // Hong Kong.
    ...assign("GBR", ["CHN.HKG"]),
    // Western New Guinea (UN administration, formerly Dutch).
    ...assign("NLD", ids("IDN", [22, 23])),
    // The West Bank is held by Jordan, Gaza by Egypt, the Golan by Syria.
    ...assign("JOR", ["PSE.2_1"]),
    ...assign("UAR", ["PSE.1_1"]),
    ...assign("SYR", ["ISR.1_1"]),
    // Okinawa is under US administration until 1972.
    ...assign("USA", ["JPN.32_1"]),
  },

  cities: [
    ["Washington", [-77.04, 38.91], 4, 764000],
    ["New York", "New York", 4, 7782000],
    ["Chicago", "Chicago", 3, 3550000],
    ["Los Angeles", "Los Angeles", 3, 2479000],
    ["Miami", "Miami", 2, 291000],
    ["Havana", "Havana", 3, 1500000],
    ["Mexico City", "Mexico City", 3, 5000000],
    ["Ottawa", "Ottawa", 2, 268000],
    ["Montreal", "Montréal", 2, 1191000],
    ["Caracas", "Caracas", 2, 1300000],
    ["Bogotá", "Bogotá", 2, 1600000],
    ["Lima", "Lima", 2, 1800000],
    ["Santiago", "Santiago", 2, 2000000],
    ["Buenos Aires", "Buenos Aires", 3, 6700000],
    ["Rio de Janeiro", "Rio de Janeiro", 3, 3300000],
    ["Brasília", "Brasília", 2, 140000],
    ["São Paulo", "São Paulo", 3, 3800000],
    ["Moscow", "Moscow", 4, 6200000],
    ["Leningrad", [30.32, 59.94], 3, 3300000],
    ["Kiev", "Kyiv", 2, 1100000],
    ["Baikonur", [63.31, 45.62], 1, 20000],
    ["Tashkent", "Tashkent", 2, 1000000],
    ["Novosibirsk", "Novosibirsk", 2, 900000],
    ["Vladivostok", "Vladivostok", 1, 300000],
    ["East Berlin", "Berlin", 3, 1070000],
    ["West Berlin", [13.3, 52.51], 2, 2200000],
    ["Bonn", "Bonn", 3, 140000],
    ["Hamburg", "Hamburg", 2, 1830000],
    ["Munich", "Munich", 2, 1100000],
    ["Warsaw", "Warsaw", 3, 1150000],
    ["Prague", "Prague", 2, 1000000],
    ["Budapest", "Budapest", 2, 1800000],
    ["Bucharest", "Bucharest", 2, 1200000],
    ["Belgrade", "Belgrade", 2, 600000],
    ["Sofia", "Sofia", 2, 700000],
    ["Tirana", "Tirana", 1, 150000],
    ["Vienna", "Vienna", 2, 1600000],
    ["London", "London", 4, 7900000],
    ["Paris", "Paris", 4, 2800000],
    ["Brussels", [4.35, 50.85], 2, 1000000],
    ["Amsterdam", "Amsterdam", 2, 870000],
    ["Rome", "Rome", 3, 2200000],
    ["Madrid", "Madrid", 3, 2200000],
    ["Lisbon", "Lisbon", 2, 800000],
    ["Athens", "Athens", 2, 1850000],
    ["Ankara", "Ankara", 2, 650000],
    ["Istanbul", "Istanbul", 3, 1500000],
    ["Stockholm", "Stockholm", 2, 800000],
    ["Oslo", "Oslo", 2, 475000],
    ["Copenhagen", "Copenhagen", 2, 1300000],
    ["Helsinki", "Helsinki", 2, 460000],
    ["Dublin", "Dublin", 2, 540000],
    ["Cairo", "Cairo", 3, 3300000],
    ["Tel Aviv", [34.78, 32.08], 2, 390000],
    ["Jerusalem", "Jerusalem", 1, 166000],
    ["Amman", "Amman", 1, 250000],
    ["Damascus", "Damascus", 2, 530000],
    ["Baghdad", "Baghdad", 2, 1000000],
    ["Tehran", "Tehran", 3, 2000000],
    ["Riyadh", "Riyadh", 1, 170000],
    ["Algiers", "Algiers", 2, 900000],
    ["Lagos", "Lagos", 2, 670000],
    ["Accra", "Accra", 1, 390000],
    ["Léopoldville", "Kinshasa", 2, 400000],
    ["Nairobi", "Nairobi", 1, 270000],
    ["Addis Ababa", "Addis Ababa", 2, 450000],
    ["Johannesburg", "Johannesburg", 2, 1150000],
    ["Luanda", "Luanda", 1, 225000],
    ["New Delhi", "Delhi", 3, 2300000],
    ["Bombay", "Mumbai", 3, 4100000],
    ["Calcutta", [88.36, 22.57], 3, 4400000],
    ["Karachi", "Karachi", 2, 2000000],
    ["Dacca", "Dhaka", 2, 550000],
    ["Beijing", "Beijing", 4, 7000000],
    ["Shanghai", "Shanghai", 3, 10000000],
    ["Taipei", "Taipei", 2, 900000],
    ["Hong Kong", "Hong Kong", 2, 3400000],
    ["Hanoi", "Hanoi", 2, 640000],
    ["Saigon", "Ho Chi Minh City", 2, 1400000],
    ["Vientiane", "Vientiane", 1, 150000],
    ["Bangkok", "Bangkok", 2, 1800000],
    ["Jakarta", "Jakarta", 3, 2900000],
    ["Kuala Lumpur", "Kuala Lumpur", 1, 320000],
    ["Singapore", "Singapore", 2, 1700000],
    ["Manila", "Manila", 2, 1200000],
    ["Pyongyang", "Pyongyang", 2, 650000],
    ["Seoul", "Seoul", 3, 2700000],
    ["Tokyo", "Tokyo", 4, 10000000],
    ["Naha", "Naha", 1, 220000],
    ["Canberra", "Canberra", 1, 60000],
    ["Sydney", "Sydney", 2, 2200000],
    ["Wellington", "Wellington", 1, 150000],
  ],

  // Each country's flag as it was in this year (scripts/presets/flags/, sources
  // in SOURCES.json): every era polity, and the countries that kept their modern
  // owner but flew another flag then. The rest fly the flag they fly today.
  // Who rules whom: each colony, dominion and puppet state is its own country,
  // directed by its overlord. kind: client = self-governing dominion or client
  // state, protectorate = ruled colony, satellite = puppet regime. loyalty is the
  // starting 0-100 the game hides behind a band.
  subjects: {
    ANG: { overlord: "POR", kind: "protectorate", loyalty: 40, since: "1951-06-11" }, // an overseas province at war with its rebels since 1961
    MOZ: { overlord: "POR", kind: "protectorate", loyalty: 50, since: "1951-06-11" },
    FRN: { overlord: "GBR", kind: "client", loyalty: 55, since: "1953-08-01" }, // a self-governing federation under the Crown
    GDR: { overlord: "SOV", kind: "satellite", loyalty: 55, since: "1949-10-07" },
    CZS: { overlord: "SOV", kind: "satellite", loyalty: 60, since: "1948-02-25" },
    POL: { overlord: "SOV", kind: "satellite", loyalty: 50, since: "1947-01-19" },
    HUN: { overlord: "SOV", kind: "satellite", loyalty: 45, since: "1949-08-20" }, // crushed in 1956
    BGR: { overlord: "SOV", kind: "satellite", loyalty: 70, since: "1946-09-15" },
    ROU: { overlord: "SOV", kind: "satellite", loyalty: 50, since: "1947-12-30" },
    MNG: { overlord: "SOV", kind: "satellite", loyalty: 65, since: "1924-11-26" },
  },

  flags: {
    ANG: "portugal", MOZ: "portugal",
    SOV: "soviet-1955", FRG: "germany", GDR: "east-germany", CZS: "czechoslovakia", YUG: "yugoslavia-sfr",
    DRV: "north-vietnam", RVN: "south-vietnam", ESP: "spain-1945", FRN: "rhodesia-nyasaland",
    TAN: "tanganyika", UAR: "uar", SYR: "syria-1932", ETH: "ethiopia-1897", SUD: "sudan-1956",
    ZAF: "south-africa-1928",
    Afghanistan: "afghanistan-1931", Albania: "albania-1946", Bulgaria: "bulgaria-1948", Romania: "romania-1952",
    Canada: "canada-1957", Iran: "iran-1925", Iraq: "iraq-1959", Libya: "libya-1951", "Burkina Faso": "upper-volta",
    "Democratic Republic of the Congo": "congo-leopoldville", Burundi: "burundi-1962", Rwanda: "rwanda-1962",
    Laos: "laos-kingdom", Myanmar: "burma-1948", Malaysia: "malaya", Yemen: "north-yemen",
    Mauritania: "mauritania-1959", Cameroon: "cameroon-1961", "Sri Lanka": "ceylon-1951",
    Mongolia: "mongolia-1945", Greece: "greece-land", "Saudi Arabia": "saudi-1938", Mexico: "mexico-1934",
  },

  simulationRules:
    "It is 16 October 1962. This morning President Kennedy was shown U-2 photographs of " +
    "Portuguese Angola and Mozambique are their own countries on the map but ruled from Lisbon, and Angola is already in revolt. The Federation of Rhodesia and Nyasaland governs itself under the British Crown. East Germany, Czechoslovakia, Poland, Hungary, Bulgaria, Romania and Mongolia are Soviet satellites: separate countries whose governments take their direction from Moscow. " +
    "Soviet medium-range ballistic missile sites being built in Cuba. Khrushchev does not " +
    "know he has been found out. The US has a large lead in long-range nuclear missiles and " +
    "Jupiter missiles in Turkey and Italy; the USSR has far fewer ICBMs and wants to close the " +
    "gap. NATO and the Warsaw Pact face each other across a divided Germany; the Berlin Wall " +
    "is a year old and West Berlin is a Western enclave inside East Germany. China and the " +
    "Soviet Union are splitting, and China is about to attack India in the Himalayas (20 " +
    "October). Vietnam is divided at the 17th parallel and the US has advisers in the South. " +
    "Yugoslavia leads the Non-Aligned Movement. Algeria won independence in July; most of " +
    "Africa is newly independent, but Portugal fights to keep Angola, Mozambique and Guinea, " +
    "and Britain still holds Kenya, Rhodesia, Aden and many islands. North Yemen's monarchy " +
    "was overthrown three weeks ago and a civil war has begun, with Egypt backing the " +
    "republicans. Technology must reflect 1962: hydrogen bombs, early ICBMs and Polaris " +
    "submarines, U-2 spy planes, satellites in orbit, jet fighters, no personal computers " +
    "or internet. Map notes: West Berlin is shown East German; Western New Guinea is under UN " +
    "administration though shown Dutch; Sikkim is an Indian protectorate.",

  startingTimelineText:
    "Tuesday, 16 October 1962. At 8:45 in the morning, the National Security Adviser walks " +
    "into the President's bedroom with a folder of grainy photographs from a cane field in " +
    "western Cuba: launch pads, trailers, missile shelters. In Moscow, Khrushchev expects the " +
    "missiles to be finished and announced in November. In Havana, Castro is preparing for an " +
    "invasion he is sure is coming. In Berlin, tanks have faced each other at Checkpoint " +
    "Charlie within the year. Neither side has yet said a word in public. The clock has " +
    "started.",
};
