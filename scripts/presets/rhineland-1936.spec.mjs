/*! Turning Point — "The Gathering Storm, 1936" scenario preset. AGPL-3.0-or-later (see LICENSE). Built on Open Historia's preset generator. */
// The world on 7 March 1936, the day German troops march into the demilitarised
// Rhineland. Austria and Czechoslovakia are still independent, Spain is still a
// republic at peace, and Italy is still fighting in Ethiopia.
//
// Borders are approximated from modern admin-1 regions. Overrides only where 1936
// differs from today. Known approximations, also told to the model:
//   - The Free City of Danzig sits inside modern Pomorskie, which is shown Polish.
//   - Polish Wilno (Vilnius) is the whole modern Vilnius county; Poland's share of
//     modern Minsk and Vitebsk oblasts is left Soviet.
//   - Finnish Karelia (Viipuri) is inside modern Leningrad oblast, shown Soviet.
//   - Italian Fiume and Zara are not drawn; Istria and the Slovene Littoral are.
//
// Sources checked: the Treaty of Versailles (1919) and the Saar plebiscite (1935),
// the Treaty of Riga (1921), the Treaty of Trianon (1920), the Treaty of Lausanne
// (1923), the League of Nations mandates, and the founding of Manchukuo (1932).

const ids = (prefix, nums) => nums.map((n) => `${prefix}.${n}_1`);
const assign = (owner, list) => Object.fromEntries(list.map((id) => [id, owner]));

export default {
  id: "rhineland-1936",

  meta: {
    name: "The Gathering Storm — 1936",
    heroTitle: "The Gathering Storm",
    heroSubtitle: "The years between the wars run out, 7 March 1936",
    eyebrow: "Historical Scenario",
    subtitle: "7 March 1936",
    accentColor: "#5a6f8a",
    coverImage: "public/covers/rhineland-1936.jpg",
    description:
      "German columns cross the Rhine bridges in defiance of every treaty. The League of " +
      "Nations is failing, the Depression still bites, and three years remain before the next " +
      "world war. Rearm, appease, ally or resist: the choices start now.",
  },

  relabelOwnedCountries: false,
  unassignedKeepModernOwner: true,

  game: { country: "FRA", startDate: "1936-03-07", gameDate: "1936-03-07" },

  polities: {
    GER: { name: "Germany", color: "#3a3a3a", aliases: ["German Reich", "Third Reich", "Nazi Germany"] },
    POL: { name: "Poland", color: "#c4566a", aliases: ["Second Polish Republic"] },
    CZS: { name: "Czechoslovakia", color: "#5a8fb0", aliases: ["Czechoslovak Republic"] },
    ITA: { name: "Kingdom of Italy", color: "#4f7942", aliases: ["Italy", "Fascist Italy"] },
    SOV: { name: "Soviet Union", color: "#8b1a1a", aliases: ["USSR", "Soviet Russia"] },
    GBR: { name: "British Empire", color: "#c0507a", aliases: ["United Kingdom", "Britain", "Great Britain"] },
    FRA: { name: "French Republic", color: "#3f6fd0", aliases: ["France", "French Empire"] },
    NLD: { name: "Netherlands", color: "#e08a2e", aliases: ["Dutch Empire", "Holland"] },
    BEL: { name: "Belgium", color: "#b0902e", aliases: ["Belgian Empire"] },
    POR: { name: "Portugal", color: "#2e7d6b", aliases: ["Portuguese Empire", "Estado Novo"] },
    ESP: { name: "Spanish Republic", color: "#b0503a", aliases: ["Spain", "Second Spanish Republic"] },
    USA: { name: "United States", color: "#4a8f7a", aliases: ["America", "United States of America"] },
    JAP: { name: "Empire of Japan", color: "#b23b3b", aliases: ["Japan", "Imperial Japan"] },
    MAN: { name: "Manchukuo", color: "#cc8844", aliases: ["Manchuria"] },
    CHI: { name: "Republic of China", color: "#4a6db5", aliases: ["China", "Nationalist China"] },
    TIB: { name: "Tibet", color: "#b07a4a", aliases: ["Ganden Phodrang"] },
    MON: { name: "Mongolian People's Republic", color: "#a85454", aliases: ["Mongolia"] },
    TUV: { name: "Tuvan People's Republic", color: "#8a6a5a", aliases: ["Tannu Tuva", "Tuva"] },
    YUG: { name: "Yugoslavia", color: "#6a8caf", aliases: ["Kingdom of Yugoslavia"] },
    ROU: { name: "Kingdom of Romania", color: "#c08a3a", aliases: ["Romania", "Greater Romania"] },
    BUL: { name: "Kingdom of Bulgaria", color: "#5f8f7a", aliases: ["Bulgaria"] },
    SIA: { name: "Siam", color: "#4068bf", aliases: ["Kingdom of Siam", "Thailand"] },
    DAN: { name: "Denmark", color: "#8a5f6d", aliases: ["Kingdom of Denmark"] },
    LIT: { name: "Lithuania", color: "#a0a050", aliases: ["Republic of Lithuania"] },
  // The dominions, the Raj and the great colonies are countries of their own, each
  // tied to the power that rules it (see `subjects` below).
    RAJ: { name: "British Raj", color: "#d4789a", aliases: ["India", "British India", "Indian Empire"] },
    CAN: { name: "Canada", color: "#a8406a", aliases: ["Dominion of Canada"] },
    AUS: { name: "Australia", color: "#b85a85", aliases: ["Commonwealth of Australia"] },
    NZL: { name: "New Zealand", color: "#cc6690", aliases: ["Dominion of New Zealand"] },
    SAF: { name: "Union of South Africa", color: "#9a3f62", aliases: ["South Africa"] },
    INC: { name: "French Indochina", color: "#5f86d8", aliases: ["Indochina", "Indochinese Union"] },
    DEI: { name: "Dutch East Indies", color: "#e8a050", aliases: ["Netherlands East Indies", "Indonesia"] },
    BCO: { name: "Belgian Congo", color: "#c4a648", aliases: ["Congo"] },
  },

  countryAssignments: {
    // The Raj, the dominions and the great colonies: countries of their own (see subjects).
    RAJ: ["IND", "PAK", "BGD", "MMR"],
    CAN: ["CAN"],
    AUS: ["AUS", "PNG", "NRU"],
    NZL: ["NZL", "COK"],
    SAF: ["ZAF", "NAM"],
    INC: ["VNM", "LAO", "KHM"],
    DEI: ["IDN"],
    BCO: ["COD", "RWA", "BDI"],
    GER: ["DEU"],
    POL: ["POL"],
    CZS: ["CZE", "SVK"],
    ITA: ["ITA", "LBY", "ERI", "SOM", "ALB"],
    SOV: ["RUS", "UKR", "BLR", "KAZ", "UZB", "TKM", "TJK", "KGZ", "GEO", "ARM", "AZE"],
    GBR: ["AIA", "BMU", "CYM", "VGB", "TCA", "MSR", "GGY", "JEY", "IMN", "SHN", "VCT", "XAD", "ZNC", "TKL", "TUV", "VUT", 
      "GBR", "LKA",
      "NGA", "GHA", "KEN", "UGA", "TZA", "ZMB", "ZWE", "MWI", "BWA", "LSO", "SWZ", "SDN", "SSD", "SLE", "GMB",
      "GUY", "BLZ", "JAM", "TTO", "BHS", "BRB", "ATG", "DMA", "GRD", "KNA", "LCA",
      "CYP", "MLT", "MYS", "SGP", "BRN", "JOR", "ISR", "PSE",
      "KWT", "BHR", "QAT", "ARE",
      "FJI", "SLB", "TON", "MUS", "SYC",
    ],
    FRA: ["BLM", "MYT", "SPM", "WLF", "ATF", 
      "FRA", "DZA", "TUN", "MAR", "SYR", "LBN",
      "SEN", "MLI", "CIV", "GIN", "BFA", "BEN", "NER", "TCD", "CAF", "COG", "GAB", "CMR", "MRT", "TGO",
      "MDG", "DJI", "COM", "GUF", "NCL", "PYF", "REU", "GLP", "MTQ",
    ],
    NLD: ["BES", "NLD", "SUR"],
    BEL: ["BEL"],
    POR: ["PRT", "AGO", "MOZ", "GNB", "CPV", "STP", "TLS"],
    ESP: ["ESP", "ESH", "GNQ"],
    USA: ["ASM", "UMI", "VIR", "USA", "PHL", "PRI", "GUM"],
    JAP: ["JPN", "KOR", "PRK", "TWN", "MNP", "PLW", "MHL", "FSM"],
    CHI: ["CHN"],
    MON: ["MNG"],
    YUG: ["SRB", "HRV", "BIH", "MNE", "MKD", "SVN", "XKO"],
    ROU: ["ROU", "MDA"],
    BUL: ["BGR"],
    SIA: ["THA"],
    DAN: ["DNK", "GRL", "FRO"],
    LIT: ["LTU"],
  },

  regionAssignments: {
    // The disputed Himalayan districts the modern map draws apart (Kashmir,
    // Gilgit, the Indian and Pakistani Kashmir lines, Arunachal): British India
    // and its princely state of Jammu and Kashmir in this year, not the modern
    // owners they otherwise kept.
    "Z01.14_1": "RAJ", "Z06.6_1": "RAJ", "Z06.1_1": "RAJ", "Z04.13_1": "RAJ", "Z09.13_1": "RAJ",
    "Z05.35_1": "RAJ", "Z09.35_1": "RAJ", "Z07.3_1": "RAJ",
    // Aksai Chin and the other Chinese-held strips: Xinjiang is Chinese.
    "Z02.28_1": "CHI", "Z03.28_1": "CHI",
    // The strips of Tibet the modern map draws apart go with Tibet.
    "Z03.29_1": "TIB", "Z08.29_1": "TIB",
    // East Prussia (Königsberg) is German; Memel is Lithuanian (since 1923).
    ...assign("GER", ["RUS.21_1"]),
    // Interwar Poland's east: Lwów, Stanisławów, Tarnopol, Volhynia, Polesie,
    // Nowogródek (Brest, Grodno), and Wilno.
    ...assign("POL", [...ids("UKR", [14, 7, 22, 25, 19]), ...ids("BLR", [1, 3]), "LTU.10_1"]),
    // Interwar Germany's east: Pomerania, Brandenburg east of the Oder, Lower and
    // Upper Silesia (west), and East Prussia.
    ...assign("GER", ids("POL", [16, 5, 1, 8, 14])),
    // Subcarpathian Ruthenia belongs to Czechoslovakia.
    ...assign("CZS", ["UKR.23_1"]),
    // Northern Bukovina belongs to Romania; Transnistria is the Soviet Moldavian ASSR.
    ...assign("ROU", ["UKR.3_1"]),
    ...assign("SOV", ["MDA.36_1"]),
    // Southern Dobruja: Romanian until 1940.
    ...assign("ROU", ids("BGR", [3, 18])),
    // Italian Venezia Giulia: Istria and the Slovene Littoral.
    ...assign("ITA", ["HRV.5_1", ...ids("SVN", [2, 6, 5])]),
    // The Sanjak of Alexandretta (Hatay) is part of French Syria until 1939.
    ...assign("FRA", ["TUR.37_1"]),
    // Tuva, a Soviet satellite.
    ...assign("TUV", ["RUS.71_1"]),
    // Manchukuo: the three Manchurian provinces and Jehol.
    ...assign("MAN", ["CHN.11_1", "CHN.17_1", "CHN.18_1"]),
    // Tibet, de facto independent.
    ...assign("TIB", ["CHN.29_1"]),
    // Hong Kong; Aden and its protectorate; British Somaliland.
    ...assign("GBR", ["CHN.HKG", ...ids("YEM", [1, 15, 2, 4, 20, 12, 7]), ...ids("SOM", [1, 18, 17, 13, 16])]),
    // Spanish Morocco.
    ...assign("ESP", ids("MAR", [14, 15])),
  },

  cities: [
    ["Berlin", "Berlin", 4, 4242000],
    ["Hamburg", "Hamburg", 3, 1682000],
    ["Munich", "Munich", 2, 735000],
    ["Cologne", "Cologne", 2, 757000],
    ["Königsberg", "Kaliningrad", 2, 316000],
    ["Breslau", "Wrocław", 2, 625000],
    ["Danzig", "Gdańsk", 2, 400000],
    ["Warsaw", "Warsaw", 3, 1180000],
    ["Lwów", "Lviv", 2, 312000],
    ["Wilno", "Vilnius", 1, 200000],
    ["Kaunas", "Kaunas", 1, 135000],
    ["Riga", "Riga", 2, 385000],
    ["Tallinn", "Tallinn", 1, 137000],
    ["Helsinki", "Helsinki", 2, 285000],
    ["Prague", "Prague", 3, 900000],
    ["Vienna", "Vienna", 3, 1874000],
    ["Budapest", "Budapest", 3, 1060000],
    ["Bucharest", "Bucharest", 2, 640000],
    ["Belgrade", "Belgrade", 2, 270000],
    ["Sofia", "Sofia", 2, 287000],
    ["Athens", "Athens", 2, 450000],
    ["Tirana", "Tirana", 1, 30000],
    ["Rome", "Rome", 4, 1150000],
    ["Milan", "Milan", 3, 1100000],
    ["Trieste", "Trieste", 2, 250000],
    ["Paris", "Paris", 4, 2830000],
    ["Strasbourg", "Strasbourg", 2, 193000],
    ["Marseille", "Marseille", 2, 914000],
    ["London", "London", 4, 8600000],
    ["Birmingham", "Birmingham", 2, 1000000],
    ["Dublin", "Dublin", 2, 468000],
    ["Brussels", [4.35, 50.85], 2, 900000],
    ["Amsterdam", "Amsterdam", 2, 780000],
    ["Copenhagen", "Copenhagen", 2, 700000],
    ["Oslo", "Oslo", 2, 260000],
    ["Stockholm", "Stockholm", 2, 540000],
    ["Madrid", "Madrid", 3, 1000000],
    ["Barcelona", "Barcelona", 2, 1060000],
    ["Lisbon", "Lisbon", 2, 590000],
    ["Geneva", "Geneva", 1, 124000],
    ["Moscow", "Moscow", 4, 3600000],
    ["Leningrad", [30.32, 59.94], 3, 2900000],
    ["Kiev", "Kyiv", 2, 800000],
    ["Kharkov", "Kharkiv", 2, 800000],
    ["Stalingrad", "Volgograd", 2, 400000],
    ["Magnitogorsk", "Magnitogorsk", 1, 200000],
    ["Baku", "Baku", 2, 700000],
    ["Tashkent", "Tashkent", 2, 500000],
    ["Vladivostok", "Vladivostok", 1, 190000],
    ["Istanbul", "Istanbul", 3, 740000],
    ["Ankara", "Ankara", 2, 120000],
    ["Tehran", "Tehran", 2, 500000],
    ["Baghdad", "Baghdad", 2, 350000],
    ["Damascus", "Damascus", 2, 280000],
    ["Jerusalem", "Jerusalem", 1, 125000],
    ["Riyadh", "Riyadh", 1, 30000],
    ["Cairo", "Cairo", 3, 1300000],
    ["Addis Ababa", "Addis Ababa", 2, 300000],
    ["Asmara", "Asmara", 1, 80000],
    ["Tripoli", "Tripoli", 1, 100000],
    ["Algiers", "Algiers", 2, 250000],
    ["Casablanca", "Casablanca", 2, 250000],
    ["Dakar", "Dakar", 1, 90000],
    ["Lagos", "Lagos", 1, 160000],
    ["Léopoldville", "Kinshasa", 1, 40000],
    ["Nairobi", "Nairobi", 1, 55000],
    ["Johannesburg", "Johannesburg", 2, 500000],
    ["Cape Town", "Cape Town", 2, 340000],
    ["New Delhi", "Delhi", 3, 450000],
    ["Bombay", "Mumbai", 3, 1300000],
    ["Calcutta", [88.36, 22.57], 3, 1400000],
    ["Rangoon", [96.16, 16.87], 2, 400000],
    ["Bangkok", "Bangkok", 2, 650000],
    ["Singapore", "Singapore", 2, 550000],
    ["Batavia", "Jakarta", 2, 500000],
    ["Hanoi", "Hanoi", 1, 140000],
    ["Saigon", "Ho Chi Minh City", 2, 250000],
    ["Manila", "Manila", 2, 600000],
    ["Nanking", "Nanjing", 4, 1000000],
    ["Shanghai", "Shanghai", 3, 3500000],
    ["Peiping", "Beijing", 3, 1550000],
    ["Canton", "Guangzhou", 2, 1100000],
    ["Hong Kong", "Hong Kong", 2, 950000],
    ["Yan'an", [109.49, 36.59], 1, 30000],
    ["Hsinking", [125.32, 43.88], 2, 330000],
    ["Mukden", "Shenyang", 2, 800000],
    ["Ulan Bator", "Ulaanbaatar", 1, 60000],
    ["Tokyo", "Tokyo", 4, 6300000],
    ["Osaka", "Ōsaka", 3, 3000000],
    ["Keijo", "Seoul", 2, 700000],
    ["Washington", [-77.04, 38.91], 4, 620000],
    ["New York", "New York", 3, 7300000],
    ["Chicago", "Chicago", 3, 3380000],
    ["Detroit", "Detroit", 2, 1600000],
    ["Los Angeles", "Los Angeles", 2, 1400000],
    ["Ottawa", "Ottawa", 2, 140000],
    ["Toronto", "Toronto", 2, 640000],
    ["Mexico City", "Mexico City", 3, 1200000],
    ["Havana", "Havana", 2, 550000],
    ["Rio de Janeiro", "Rio de Janeiro", 3, 1700000],
    ["Buenos Aires", "Buenos Aires", 3, 2400000],
    ["Santiago", "Santiago", 2, 800000],
    ["Lima", "Lima", 2, 400000],
    ["Sydney", "Sydney", 2, 1250000],
    ["Melbourne", "Melbourne", 2, 1000000],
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
    RAJ: { overlord: "GBR", kind: "protectorate", loyalty: 50, since: "1858-08-02" }, // the Congress movement presses for self-rule
    CAN: { overlord: "GBR", kind: "client", loyalty: 80, since: "1867-07-01" }, // sovereign in law since the Statute of Westminster, loyal in practice
    AUS: { overlord: "GBR", kind: "client", loyalty: 85, since: "1901-01-01" },
    NZL: { overlord: "GBR", kind: "client", loyalty: 85, since: "1907-09-26" },
    SAF: { overlord: "GBR", kind: "client", loyalty: 60, since: "1910-05-31" },
    INC: { overlord: "FRA", kind: "protectorate", loyalty: 45, since: "1887-10-17" },
    DEI: { overlord: "NLD", kind: "protectorate", loyalty: 50, since: "1816-08-19" },
    BCO: { overlord: "BEL", kind: "protectorate", loyalty: 55, since: "1908-11-15" },
    MAN: { overlord: "JAP", kind: "satellite", loyalty: 30, since: "1932-03-01" }, // the Kwantung Army rules behind the Emperor Puyi
    MON: { overlord: "SOV", kind: "satellite", loyalty: 55, since: "1924-11-26" },
    TUV: { overlord: "SOV", kind: "satellite", loyalty: 50, since: "1921-08-14" },
  },

  flags: {
    GBR: "united-kingdom", FRA: "france", RAJ: "british-raj", CAN: "canada-1921", AUS: "australia", NZL: "new-zealand", SAF: "south-africa-1928",
    INC: "france", DEI: "netherlands", BCO: "congo-free-state",
    GER: "germany-1935", POL: "poland", CZS: "czechoslovakia", ITA: "italy-kingdom", SOV: "soviet-1924",
    ESP: "spain-republic", USA: "usa-48", JAP: "japan", MAN: "manchukuo", CHI: "roc", TIB: "tibet",
    MON: "mongolia-1930", TUV: "tuva-1933", YUG: "yugoslavia-kingdom", ROU: "romania-kingdom",
    BUL: "bulgaria-kingdom", SIA: "thailand", DAN: "denmark", LIT: "lithuania",
    Afghanistan: "afghanistan-1931", Egypt: "egypt-kingdom", Ethiopia: "ethiopia-1897", Greece: "greece-land",
    Iran: "iran-1925", Iraq: "iraq-1924", "Saudi Arabia": "saudi-1934", Yemen: "yemen-mutawakkilite",
    Oman: "oman-red", Brazil: "brazil-1889", Mexico: "mexico-1934", Venezuela: "venezuela-1930",
  },

  simulationRules:
    "It is 7 March 1936. German troops have just reoccupied the demilitarised Rhineland, " +
    "breaking the Treaty of Versailles and the Locarno Pact. France has a larger army but a " +
    "caretaker government weeks from an election; Britain is unwilling to fight over it. " +
    "Italy is fighting in Ethiopia: Addis Ababa has not fallen yet, and the League of Nations " +
    "has imposed weak sanctions on Italy. Austria is independent but under German pressure. " +
    "Czechoslovakia is a democracy allied to France and, since 1935, to the Soviet Union. " +
    "Spain is a republic; the Popular Front won its February election and the army is " +
    "restless (a coup will come in July if nothing changes). Stalin's purges are beginning. " +
    "Japan holds Korea, Taiwan, Manchukuo and the Pacific mandate, and is pushing into North " +
    "China; the Nationalists fight the Communists, who have just finished the Long March to " +
    "Shaanxi. The United States is neutral by law and still in the Depression. No nuclear " +
    "weapons, no radar in service yet, biplanes giving way to monoplanes, battleships and " +
    "early carriers at sea. Map notes: Danzig is a Free City under the League though shown " +
    "Polish; Finnish Karelia (Viipuri) is Finnish though shown Soviet; southern Sakhalin is " +
    "Japanese though shown Soviet; Fiume and Zara are Italian. " +
    "The dominions (Canada, Australia, New Zealand, South Africa), the British Raj, French Indochina, the Dutch East Indies and the Belgian Congo are their own countries on the map, each ruled or directed by its overlord; Manchukuo is a Japanese puppet, and Mongolia and Tuva are Soviet satellites.",

  startingTimelineText:
    "Saturday, 7 March 1936. At dawn, three battalions of German infantry cross the Rhine " +
    "bridges into Cologne, Düsseldorf and Mainz, cheered by crowds and carrying orders to " +
    "withdraw at the first sign of French resistance. In the Reichstag, Hitler offers peace " +
    "pacts in the same speech that tears up Locarno. Paris calls its generals; London calls " +
    "it Germany walking into its own back garden. Far to the south, Italian bombers fly over " +
    "the Ethiopian highlands. Every government in the world is now deciding what it is " +
    "willing to risk.",
};
