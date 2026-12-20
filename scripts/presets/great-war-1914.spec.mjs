/*! Turning Point — "The Last Summer, 1914" scenario preset. AGPL-3.0-or-later (see LICENSE). Built on Open Historia's preset generator. */
// The world on 28 June 1914, the morning Archduke Franz Ferdinand is shot in
// Sarajevo. Nothing has been declared yet: the July Crisis is a month away.
//
// Borders are approximated from modern admin-1 regions, as every preset is. The
// spec overrides only where 1914 differs from today. Known approximations (the
// region grid is too coarse to draw them exactly) are listed in simulationRules
// so the model knows the real line:
//   - Alsace-Lorraine (German) is a third of the modern Grand Est region; the
//     region stays French on the map.
//   - North Schleswig (German) is inside modern Syddanmark; it stays Danish.
//   - Western Thrace (Bulgarian 1913-1919) is inside Greece's "Macedonia and Thrace".
//   - Friuli-Venezia Giulia is given to Austria-Hungary for Trieste and Gorizia,
//     though Udine was Italian.
//
// Sources checked: the 1913 Treaties of London and Bucharest (Balkan borders),
// the 1878 Congress of Berlin (Kars, Ardahan, Batumi to Russia), the partitions
// of Poland (German Posen/West Prussia/Silesia, Austrian Galicia, Russian
// Congress Poland), the 1912 Treaty of Ouchy (Libya to Italy) and the 1912
// Treaty of Fez (French and Spanish Morocco).

const ids = (prefix, nums) => nums.map((n) => `${prefix}.${n}_1`);
const assign = (owner, list) => Object.fromEntries(list.map((id) => [id, owner]));

export default {
  id: "great-war-1914",

  meta: {
    name: "The Last Summer — 1914",
    heroTitle: "The Last Summer",
    heroSubtitle: "Europe's empires on the eve of the Great War, 28 June 1914",
    eyebrow: "Historical Scenario",
    subtitle: "28 June 1914",
    accentColor: "#9c6b2f",
    coverImage: "public/covers/great-war-1914.jpg",
    description:
      "Shots ring out in Sarajevo. Six great powers, bound by secret treaties and railway " +
      "timetables, stand a few weeks from a war none of them has planned for. Steer an empire " +
      "away from the abyss, or into it.",
  },

  relabelOwnedCountries: false,
  unassignedKeepModernOwner: true,

  game: { country: "AUH", startDate: "1914-06-28", gameDate: "1914-06-28" },

  polities: {
    GER: { name: "German Empire", color: "#4a4a4a", aliases: ["Germany", "Kaiserreich", "Deutsches Reich"] },
    AUH: { name: "Austria-Hungary", color: "#c9b458", aliases: ["Austro-Hungarian Empire", "Dual Monarchy", "Habsburg Empire"] },
    RUS: { name: "Russian Empire", color: "#3d7a4a", aliases: ["Russia", "Tsarist Russia"] },
    OTT: { name: "Ottoman Empire", color: "#7a2e2e", aliases: ["Turkey", "Sublime Porte", "Ottomans"] },
    GBR: { name: "British Empire", color: "#c0507a", aliases: ["United Kingdom", "Britain", "Great Britain"] },
    FRA: { name: "French Republic", color: "#3f6fd0", aliases: ["France", "French Empire", "Third Republic"] },
    ITA: { name: "Kingdom of Italy", color: "#5e8f4f", aliases: ["Italy"] },
    SRB: { name: "Kingdom of Serbia", color: "#9a4f4f", aliases: ["Serbia"] },
    BUL: { name: "Kingdom of Bulgaria", color: "#5f8f7a", aliases: ["Bulgaria"] },
    ROU: { name: "Kingdom of Romania", color: "#c08a3a", aliases: ["Romania"] },
    NLD: { name: "Netherlands", color: "#e08a2e", aliases: ["Dutch Empire", "Holland"] },
    BEL: { name: "Belgium", color: "#b0902e", aliases: ["Kingdom of Belgium"] },
    POR: { name: "Portugal", color: "#2e7d6b", aliases: ["Portuguese Republic", "Portuguese Empire"] },
    ESP: { name: "Spain", color: "#d0a02e", aliases: ["Kingdom of Spain"] },
    USA: { name: "United States", color: "#4a8f7a", aliases: ["America", "United States of America"] },
    JAP: { name: "Empire of Japan", color: "#b23b3b", aliases: ["Japan"] },
    CHI: { name: "Republic of China", color: "#4a6db5", aliases: ["China", "Beiyang Government"] },
    MON: { name: "Bogd Khanate of Mongolia", color: "#a85454", aliases: ["Mongolia", "Outer Mongolia"] },
    TIB: { name: "Tibet", color: "#b07a4a", aliases: ["Ganden Phodrang"] },
    PER: { name: "Persia", color: "#3a8a8a", aliases: ["Qajar Persia", "Iran"] },
    SIA: { name: "Siam", color: "#4068bf", aliases: ["Kingdom of Siam", "Thailand"] },
    NEJ: { name: "Emirate of Nejd and Hasa", color: "#8a7a3a", aliases: ["Nejd", "House of Saud"] },
    SHM: { name: "Emirate of Jabal Shammar", color: "#6a5a3a", aliases: ["Rashidi Emirate", "Ha'il"] },
    DAN: { name: "Denmark", color: "#8a5f6d", aliases: ["Kingdom of Denmark"] },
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
    GER: ["NRU", "DEU", "NAM", "CMR", "TGO", "TZA", "RWA", "BDI", "WSM", "MNP", "PLW", "MHL", "FSM"],
    AUH: ["AUT", "HUN", "CZE", "SVK", "SVN", "HRV", "BIH"],
    RUS: ["ALA", "RUS", "UKR", "BLR", "MDA", "FIN", "EST", "LVA", "LTU", "KAZ", "UZB", "TKM", "TJK", "KGZ", "GEO", "ARM", "AZE"],
    OTT: ["TUR", "SYR", "LBN", "ISR", "PSE", "JOR", "IRQ"],
    GBR: ["AIA", "BMU", "CYM", "VGB", "TCA", "MSR", "GGY", "JEY", "IMN", "SHN", "VCT", "XAD", "ZNC", "TKL", "TUV", "VUT", 
      "GBR", "IRL", "LKA",
      "NGA", "GHA", "KEN", "UGA", "ZMB", "ZWE", "MWI", "BWA", "LSO", "SWZ", "SDN", "SSD", "SLE", "GMB",
      "GUY", "BLZ", "JAM", "TTO", "BHS", "BRB", "ATG", "DMA", "GRD", "KNA", "LCA",
      "CYP", "MLT", "MYS", "SGP", "BRN", "KWT", "BHR", "ARE",
      "FJI", "SLB", "TON", "MUS", "SYC",
    ],
    FRA: ["BLM", "MYT", "SPM", "WLF", "ATF", 
      "FRA", "DZA", "TUN", "MAR",
      "SEN", "MLI", "CIV", "GIN", "BFA", "BEN", "NER", "TCD", "CAF", "COG", "GAB", "MRT",
      "MDG", "DJI", "COM", "GUF", "NCL", "PYF", "REU", "GLP", "MTQ",
    ],
    ITA: ["ITA", "LBY", "ERI", "SOM"],
    SRB: ["SRB", "XKO", "MKD"],
    BUL: ["BGR"],
    ROU: ["ROU"],
    NLD: ["BES", "NLD", "SUR"],
    BEL: ["BEL"],
    RAJ: ["IND", "PAK", "BGD", "MMR"],
    CAN: ["CAN"],
    AUS: ["AUS"],
    NZL: ["NZL", "COK"],
    SAF: ["ZAF"],
    INC: ["VNM", "LAO", "KHM"],
    DEI: ["IDN"],
    BCO: ["COD"],
    POR: ["PRT", "AGO", "MOZ", "GNB", "CPV", "STP", "TLS"],
    ESP: ["ESP", "ESH", "GNQ"],
    USA: ["ASM", "UMI", "USA", "PHL", "PRI", "GUM"],
    JAP: ["JPN", "KOR", "PRK", "TWN"],
    CHI: ["CHN"],
    MON: ["MNG"],
    PER: ["IRN"],
    SIA: ["THA"],
    NEJ: ["SAU"],
    DAN: ["VIR", "DNK", "GRL", "FRO", "ISL"],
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
    // German Empire in the east: Pomerania, West Prussia, Posen, Silesia and East
    // Prussia (Königsberg), plus the Memel strip.
    ...assign("GER", [...ids("POL", [16, 11, 2, 15, 5, 1, 8, 14, 12]), "RUS.21_1", "LTU.3_1"]),
    // Austrian Galicia and Bukovina, Transcarpathia (Hungarian), Transylvania,
    // the Banat, Crisana and Maramures (Hungarian), Vojvodina (Hungarian), and
    // the Austrian Littoral and Tyrol.
    ...assign("AUH", [
      ...ids("POL", [6, 9]),
      ...ids("UKR", [14, 7, 22, 3, 23]),
      ...ids("ROU", [1, 2, 5, 6, 8, 13, 14, 16, 22, 23, 27, 29, 33, 34, 35, 36, 38]),
      ...ids("SRB", [17, 18, 19, 24, 5, 6, 20]),
      ...ids("ITA", [17, 7]),
    ]),
    // Russian (Congress) Poland: Warsaw, Lodz, Lublin, Bialystok, Kielce.
    ...assign("RUS", [
      ...ids("POL", [7, 3, 4, 10, 13]),
      // Kars, Ardahan, Artvin and Igdir: Russian since 1878.
      ...ids("TUR", [45, 9, 10, 38]),
    ]),
    // Southern Dobruja: Romanian since the 1913 Treaty of Bucharest.
    ...assign("ROU", ids("BGR", [3, 18])),
    // Strumica: Bulgarian 1913-1919.
    ...assign("BUL", ids("MKD", [69, 51, 7, 76])),
    // Ottoman Hejaz and the Red Sea coast of Arabia; Ottoman Yemen highlands.
    ...assign("OTT", [...ids("SAU", [11, 5, 13]), ...ids("YEM", [9, 19, 10, 11, 13, 5, 8, 17, 14, 21, 18, 6, 3, 16])]),
    // The Rashidi emirate of Ha'il, rival of the Saudis.
    ...assign("SHM", ids("SAU", [9, 4, 3])),
    // Aden and the Aden Protectorate; British Somaliland; Hong Kong.
    ...assign("GBR", [...ids("YEM", [1, 15, 2, 4, 20, 12, 7]), ...ids("SOM", [1, 18, 17, 13, 16]), "CHN.HKG"]),
    // Spanish Morocco: the northern zone.
    ...assign("ESP", ids("MAR", [14, 15])),
    // German New Guinea: the north coast, the Bismarck Archipelago and Bougainville.
    // Papua in the south is Australian, and so British here.
    ...assign("GER", ids("PNG", [11, 12, 14, 16, 18, 1, 20, 4, 5, 3, 6, 7, 10, 21])),
    ...assign("AUS", ids("PNG", [2, 8, 9, 13, 15, 17, 19, 22])), // British Papua, run by Australia since 1906
    // Tibet, de facto independent since 1913.
    ...assign("TIB", ["CHN.29_1"]),
  },

  cities: [
    ["Berlin", "Berlin", 4, 2071000],
    ["Hamburg", "Hamburg", 3, 931000],
    ["Munich", "Munich", 2, 596000],
    ["Cologne", "Cologne", 2, 517000],
    ["Breslau", "Wrocław", 2, 512000],
    ["Danzig", "Gdańsk", 2, 170000],
    ["Königsberg", "Kaliningrad", 2, 246000],
    ["Posen", "Poznań", 1, 157000],
    ["Vienna", "Vienna", 4, 2031000],
    ["Budapest", "Budapest", 3, 880000],
    ["Prague", "Prague", 2, 224000],
    ["Lemberg", "Lviv", 2, 206000],
    ["Kraków", "Kraków", 2, 152000],
    ["Trieste", "Trieste", 2, 230000],
    ["Sarajevo", "Sarajevo", 2, 52000],
    ["Zagreb", "Zagreb", 1, 79000],
    ["Belgrade", "Belgrade", 3, 90000],
    ["Sofia", "Sofia", 2, 103000],
    ["Bucharest", "Bucharest", 3, 341000],
    ["Athens", "Athens", 2, 167000],
    ["Constantinople", "Istanbul", 4, 1125000],
    ["Smyrna", "İzmir", 2, 300000],
    ["Damascus", "Damascus", 2, 250000],
    ["Baghdad", "Baghdad", 2, 200000],
    ["Jerusalem", "Jerusalem", 1, 70000],
    ["Mecca", "Mecca", 1, 80000],
    ["St. Petersburg", [30.32, 59.94], 4, 2018000],
    ["Moscow", "Moscow", 3, 1617000],
    ["Warsaw", "Warsaw", 3, 885000],
    ["Kiev", "Kyiv", 2, 610000],
    ["Odessa", "Odesa", 2, 631000],
    ["Riga", "Riga", 2, 517000],
    ["Helsingfors", "Helsinki", 1, 147000],
    ["Tiflis", "Tbilisi", 2, 300000],
    ["Baku", "Baku", 2, 232000],
    ["Tashkent", "Tashkent", 2, 271000],
    ["Vladivostok", "Vladivostok", 1, 90000],
    ["London", "London", 4, 7160000],
    ["Manchester", "Manchester", 2, 714000],
    ["Glasgow", [-4.25, 55.86], 2, 784000],
    ["Dublin", "Dublin", 2, 305000],
    ["Paris", "Paris", 4, 2888000],
    ["Lyon", "Lyon", 2, 524000],
    ["Marseille", "Marseille", 2, 551000],
    ["Brussels", [4.35, 50.85], 2, 720000],
    ["Antwerp", "Antwerp", 1, 302000],
    ["Amsterdam", "Amsterdam", 2, 590000],
    ["Copenhagen", "Copenhagen", 2, 506000],
    ["Stockholm", "Stockholm", 2, 343000],
    ["Kristiania", "Oslo", 1, 243000],
    ["Rome", "Rome", 4, 542000],
    ["Milan", "Milan", 3, 599000],
    ["Naples", "Naples", 2, 723000],
    ["Madrid", "Madrid", 3, 600000],
    ["Barcelona", "Barcelona", 2, 587000],
    ["Lisbon", "Lisbon", 2, 435000],
    ["Bern", [7.45, 46.95], 1, 85000],
    ["Cairo", "Cairo", 3, 654000],
    ["Alexandria", "Alexandria", 2, 332000],
    ["Algiers", "Algiers", 2, 172000],
    ["Tunis", "Tunis", 1, 162000],
    ["Tripoli", "Tripoli", 1, 30000],
    ["Dakar", "Dakar", 1, 24000],
    ["Lagos", "Lagos", 1, 74000],
    ["Léopoldville", "Kinshasa", 1, 5000],
    ["Dar es Salaam", "Dar es Salaam", 1, 24000],
    ["Windhuk", "Windhoek", 1, 3000],
    ["Addis Ababa", "Addis Ababa", 2, 70000],
    ["Johannesburg", "Johannesburg", 2, 237000],
    ["Cape Town", "Cape Town", 2, 162000],
    ["Tehran", "Tehran", 2, 280000],
    ["Kabul", "Kabul", 1, 65000],
    ["Delhi", "Delhi", 3, 232000],
    ["Calcutta", [88.36, 22.57], 3, 1222000],
    ["Bombay", "Mumbai", 3, 979000],
    ["Madras", "Chennai", 2, 518000],
    ["Rangoon", [96.16, 16.87], 2, 293000],
    ["Bangkok", "Bangkok", 2, 500000],
    ["Singapore", "Singapore", 2, 303000],
    ["Batavia", "Jakarta", 2, 139000],
    ["Saigon", "Ho Chi Minh City", 2, 120000],
    ["Hanoi", "Hanoi", 1, 100000],
    ["Manila", "Manila", 2, 234000],
    ["Peking", "Beijing", 4, 1000000],
    ["Shanghai", "Shanghai", 3, 1300000],
    ["Canton", "Guangzhou", 2, 900000],
    ["Hong Kong", "Hong Kong", 2, 457000],
    ["Lhasa", "Lhasa", 1, 30000],
    ["Urga", "Ulaanbaatar", 1, 40000],
    ["Tokyo", "Tokyo", 4, 2186000],
    ["Osaka", "Ōsaka", 3, 1226000],
    ["Keijo", "Seoul", 2, 250000],
    ["Washington", [-77.04, 38.91], 4, 331000],
    ["New York", "New York", 3, 4767000],
    ["Chicago", "Chicago", 3, 2185000],
    ["Philadelphia", "Philadelphia", 2, 1549000],
    ["San Francisco", "San Francisco", 2, 417000],
    ["Ottawa", "Ottawa", 2, 87000],
    ["Montreal", "Montréal", 2, 471000],
    ["Mexico City", "Mexico City", 3, 471000],
    ["Havana", "Havana", 2, 297000],
    ["Panama", "Panama City", 1, 37000],
    ["Rio de Janeiro", "Rio de Janeiro", 3, 1000000],
    ["São Paulo", "São Paulo", 2, 450000],
    ["Buenos Aires", "Buenos Aires", 3, 1576000],
    ["Santiago", "Santiago", 2, 333000],
    ["Lima", "Lima", 1, 143000],
    ["Melbourne", "Melbourne", 2, 589000],
    ["Sydney", "Sydney", 2, 630000],
    ["Wellington", "Wellington", 1, 70000],
  ],

  // Each country's flag as it was in this year (scripts/presets/flags/, sources
  // in SOURCES.json): every era polity, and the countries that kept their modern
  // owner but flew another flag then. The rest fly the flag they fly today.
  // Who rules whom: each colony, dominion and puppet state is its own country,
  // directed by its overlord. kind: client = self-governing dominion or client
  // state, protectorate = ruled colony, satellite = puppet regime. loyalty is the
  // starting 0-100 the game hides behind a band.
  subjects: {
    RAJ: { overlord: "GBR", kind: "protectorate", loyalty: 60, since: "1858-08-02" }, // the Crown rules India through the Viceroy
    CAN: { overlord: "GBR", kind: "client", loyalty: 85, since: "1867-07-01" }, // self-governing dominion; London still decides war and peace
    AUS: { overlord: "GBR", kind: "client", loyalty: 85, since: "1901-01-01" },
    NZL: { overlord: "GBR", kind: "client", loyalty: 85, since: "1907-09-26" },
    SAF: { overlord: "GBR", kind: "client", loyalty: 65, since: "1910-05-31" }, // Boer resentment runs deep
    INC: { overlord: "FRA", kind: "protectorate", loyalty: 50, since: "1887-10-17" },
    DEI: { overlord: "NLD", kind: "protectorate", loyalty: 50, since: "1816-08-19" },
    BCO: { overlord: "BEL", kind: "protectorate", loyalty: 55, since: "1908-11-15" },
    MON: { overlord: "RUS", kind: "client", loyalty: 55, since: "1912-11-03" }, // Russian protection since the 1912 treaty
  },

  flags: {
    GBR: "united-kingdom", FRA: "france", RAJ: "british-raj", CAN: "canada-1868", AUS: "australia", NZL: "new-zealand", SAF: "south-africa-1912",
    INC: "france", DEI: "netherlands", BCO: "congo-free-state",
    GER: "german-empire", AUH: "austria-hungary", RUS: "russian-empire", OTT: "ottoman-empire",
    ITA: "italy-kingdom", SRB: "serbia-kingdom", BUL: "bulgaria-kingdom", ROU: "romania-kingdom",
    ESP: "spain-1785", USA: "usa-48", JAP: "japan", CHI: "china-1912", MON: "bogd-khanate",
    TIB: "tibet", PER: "persia-1910", SIA: "siam-1855", NEJ: "nejd", SHM: "jabal-shammar", DAN: "denmark",
    Greece: "greece-land", Afghanistan: "afghanistan-1901", Mexico: "mexico-1893", Brazil: "brazil-1889",
    Egypt: "egypt-khedivate", Ethiopia: "ethiopia-1897", Albania: "albania-1914", Venezuela: "venezuela-1905",
    Oman: "oman-red", Montenegro: "montenegro-kingdom",
  },

  simulationRules:
    "It is 28 June 1914. In Sarajevo a young Bosnian Serb has just killed Archduke Franz " +
    "The dominions (Canada, Australia, New Zealand, South Africa), the British Raj, French Indochina, the Dutch East Indies and the Belgian Congo are their own countries on the map, but each is ruled or directed by its overlord: the dominions govern themselves at home while London decides war and peace for the whole Empire, and the colonies are run by appointed governors. " +
    "Ferdinand, heir to the Austro-Hungarian throne. No war has been declared. Two blocs face " +
    "each other: the Triple Alliance (Germany, Austria-Hungary and a wavering Italy) and the " +
    "Triple Entente (France, Russia and Britain, the last bound only loosely). Serbia is backed " +
    "by Russia; Belgium's neutrality is guaranteed by treaty, Britain included. The Ottoman " +
    "Empire is neutral but courted by Berlin. The United States is neutral. Japan is allied " +
    "to Britain. Egypt is nominally Ottoman but occupied and run by Britain. Persia is split " +
    "into Russian and British spheres. Morocco is a French protectorate with a Spanish zone " +
    "in the north. Technology must reflect 1914: no tanks yet, few and fragile aircraft, " +
    "machine guns and quick-firing artillery dominate, dreadnought battleships rule the sea, " +
    "armies mobilise by railway and cavalry still matters. Map notes: borders follow modern " +
    "provinces, so some lines are approximate. Alsace-Lorraine (Strasbourg, Metz) is German " +
    "though the map shows it French; North Schleswig is German though shown Danish; Western " +
    "Thrace is Bulgarian though shown Greek; Udine is Italian though shown Austrian; Qingdao " +
    "is a German lease on the Chinese coast.",

  startingTimelineText:
    "Sunday, 28 June 1914. An open car takes a wrong turn on a Sarajevo street and stalls. " +
    "Two shots later, the heir to the Habsburg throne and his wife are dead. In Vienna the " +
    "generals want a reckoning with Serbia. In Berlin the Kaiser is about to leave on his " +
    "summer cruise. Paris is gripped by a scandal trial, London by the Irish question, and " +
    "St. Petersburg by strikes. The great powers have kept the peace in Europe for forty " +
    "years. Most people expect them to keep it this summer too.",
};
