/*! Turning Point — "The Wall Comes Down, 1989" scenario preset. AGPL-3.0-or-later (see LICENSE). Built on Open Historia's preset generator. */
// The world on 9 November 1989, the evening the Berlin Wall is opened.
//
// Borders are approximated from modern admin-1 regions. Overrides only where 1989
// differs from today: the Soviet Union, Yugoslavia and Czechoslovakia are whole,
// Germany and Yemen are each two states, and the territories that became
// independent or changed hands after 1989 go back to who held them that night.
// Known approximations, also told to the model:
//   - West Berlin is inside the Berlin region, shown East German.
//   - The Polisario Front holds the Western Sahara east of the Moroccan berm;
//     the whole territory is shown Moroccan.
//
// Sources checked: the 1989 Soviet census (city populations), the dates of
// German reunification (3 October 1990), Yemeni unification (22 May 1990),
// Namibian independence (21 March 1990), Eritrean independence (24 May 1993),
// the Hong Kong (1997) and Macau (1999) handovers, Indonesia's occupation of
// East Timor (1975-1999) and Israel's of the West Bank and Gaza (from 1967).

const ids = (prefix, nums) => nums.map((n) => `${prefix}.${n}_1`);
const assign = (owner, list) => Object.fromEntries(list.map((id) => [id, owner]));

export default {
  id: "fall-of-the-wall-1989",

  meta: {
    name: "The Wall Comes Down — 1989",
    heroTitle: "The Wall Comes Down",
    heroSubtitle: "The night the Berlin Wall opens, 9 November 1989",
    eyebrow: "Historical Scenario",
    subtitle: "9 November 1989",
    accentColor: "#6f5a2f",
    coverImage: "public/loading_screen.jpg",
    description:
      "A fumbled announcement in East Berlin sends thousands to the checkpoints, and the guards " +
      "open the gates. The Eastern Bloc is cracking, the Soviet Union is straining at its seams, " +
      "and nobody knows what Europe will look like in a year. Hold an empire together, or remake it.",
  },

  relabelOwnedCountries: false,
  unassignedKeepModernOwner: true,

  game: { country: "GDR", startDate: "1989-11-09", gameDate: "1989-11-09" },

  polities: {
    SOV: { name: "Soviet Union", color: "#a12020", aliases: ["USSR", "Soviet Russia"] },
    GDR: { name: "East Germany", color: "#7a4a4a", aliases: ["German Democratic Republic", "GDR", "DDR"] },
    FRG: { name: "West Germany", color: "#5a5a5a", aliases: ["Federal Republic of Germany", "FRG", "Bonn"] },
    CZS: { name: "Czechoslovakia", color: "#5a8fb0", aliases: ["Czechoslovak Socialist Republic", "ČSSR"] },
    YUG: { name: "Yugoslavia", color: "#6a8caf", aliases: ["Socialist Federal Republic of Yugoslavia", "SFRY"] },
    YAR: { name: "North Yemen", color: "#8a6a4a", aliases: ["Yemen Arab Republic", "Sanaa"] },
    PDY: { name: "South Yemen", color: "#9a4a4a", aliases: ["People's Democratic Republic of Yemen", "Aden"] },
    ZAF: { name: "South Africa", color: "#6a7a5a", aliases: ["Republic of South Africa"] },
    ETH: { name: "Ethiopia", color: "#5a8a3a", aliases: ["People's Democratic Republic of Ethiopia"] },
    SDN: { name: "Sudan", color: "#9a7a5a", aliases: ["Republic of the Sudan"] },
    IDN: { name: "Indonesia", color: "#b85a4a", aliases: ["Republic of Indonesia"] },
    ISR: { name: "Israel", color: "#4a6ab0", aliases: ["State of Israel"] },
    MOR: { name: "Morocco", color: "#9a5a3a", aliases: ["Kingdom of Morocco"] },
    GBR: { name: "United Kingdom", color: "#c0507a", aliases: ["Britain", "Great Britain"] },
    POR: { name: "Portugal", color: "#2e7d6b", aliases: ["Portuguese Republic"] },
  },

  countryAssignments: {
    SOV: ["RUS", "UKR", "BLR", "LTU", "LVA", "EST", "MDA", "KAZ", "UZB", "TKM", "TJK", "KGZ", "GEO", "ARM", "AZE"],
    FRG: ["DEU"],
    CZS: ["CZE", "SVK"],
    YUG: ["SRB", "HRV", "BIH", "MNE", "MKD", "SVN", "XKO"],
    YAR: ["YEM"],
    // South West Africa: run by South Africa until 21 March 1990.
    ZAF: ["ZAF", "NAM"],
    // Eritrea is a province at war with the government until 1991.
    ETH: ["ETH", "ERI"],
    SDN: ["SDN", "SSD"],
    // East Timor: occupied by Indonesia since 1975.
    IDN: ["IDN", "TLS"],
    // The West Bank and Gaza: occupied by Israel since 1967. The First Intifada is two years old.
    ISR: ["ISR", "PSE"],
    MOR: ["MAR", "ESH"],
  },

  regionAssignments: {
    // East Germany: Berlin, Brandenburg, Mecklenburg, Saxony, Saxony-Anhalt, Thuringia.
    ...assign("GDR", ids("DEU", [3, 4, 8, 13, 14, 16])),
    // South Yemen: Aden, Lahij, Abyan, Al Dali', Shabwah, Hadramawt and Al Mahrah (with Socotra).
    ...assign("PDY", ids("YEM", [1, 15, 2, 4, 20, 12, 7])),
    // Hong Kong (British until 1997) and Macau (Portuguese until 1999).
    ...assign("GBR", ["CHN.HKG"]),
    ...assign("POR", ["CHN.MAC"]),
  },

  // Era cities: [name, modern-seed-name | [lng,lat], tier, population].
  // Names as they were in 1989: Leningrad, Sverdlovsk, Gorky, Kiev, Alma-Ata, Bombay.
  cities: [
    ["Moscow", "Moscow", 4, 8967000],
    ["Leningrad", [30.32, 59.94], 3, 4989000],
    ["Kiev", [30.52, 50.45], 3, 2587000],
    ["Minsk", "Minsk", 2, 1607000],
    ["Tashkent", "Tashkent", 2, 2073000],
    ["Alma-Ata", [76.95, 43.24], 2, 1128000],
    ["Baku", "Baku", 2, 1757000],
    ["Tbilisi", "Tbilisi", 2, 1260000],
    ["Yerevan", "Yerevan", 2, 1199000],
    ["Riga", "Riga", 2, 915000],
    ["Vilnius", "Vilnius", 1, 582000],
    ["Tallinn", "Tallinn", 1, 482000],
    ["Kishinev", [28.86, 47.01], 1, 665000],
    ["Gorky", [44.0, 56.33], 2, 1438000],
    ["Sverdlovsk", [60.6, 56.84], 2, 1367000],
    ["Kuybyshev", [50.15, 53.2], 2, 1257000],
    ["Novosibirsk", "Novosibirsk", 2, 1436000],
    ["Vladivostok", "Vladivostok", 1, 648000],
    ["Murmansk", "Murmansk", 1, 468000],
    ["East Berlin", [13.41, 52.52], 4, 1279000],
    ["Leipzig", "Leipzig", 2, 530000],
    ["Dresden", "Dresden", 2, 501000],
    ["Karl-Marx-Stadt", [12.92, 50.83], 1, 302000],
    ["Rostock", "Rostock", 1, 253000],
    ["Bonn", "Bonn", 3, 287000],
    ["West Berlin", [13.3, 52.5], 2, 2130000],
    ["Hamburg", "Hamburg", 3, 1626000],
    ["Munich", "Munich", 3, 1211000],
    ["Frankfurt", [8.68, 50.11], 2, 626000],
    ["Warsaw", "Warsaw", 3, 1651000],
    ["Gdańsk", "Gdańsk", 2, 465000],
    ["Prague", "Prague", 3, 1215000],
    ["Bratislava", "Bratislava", 2, 441000],
    ["Budapest", "Budapest", 3, 2016000],
    ["Bucharest", "Bucharest", 3, 2325000],
    ["Timișoara", [21.23, 45.75], 1, 333000],
    ["Sofia", "Sofia", 3, 1137000],
    ["Belgrade", "Belgrade", 3, 1130000],
    ["Zagreb", "Zagreb", 2, 763000],
    ["Ljubljana", "Ljubljana", 1, 267000],
    ["Sarajevo", "Sarajevo", 2, 527000],
    ["Tirana", "Tirana", 1, 238000],
    ["Vienna", "Vienna", 3, 1488000],
    ["Paris", "Paris", 4, 2152000],
    ["London", "London", 4, 6756000],
    ["Rome", "Rome", 3, 2803000],
    ["Madrid", "Madrid", 3, 3121000],
    ["Lisbon", "Lisbon", 2, 830000],
    ["Brussels", "Brussels", 2, 970000],
    ["Amsterdam", "Amsterdam", 2, 696000],
    ["Stockholm", "Stockholm", 2, 672000],
    ["Helsinki", "Helsinki", 1, 491000],
    ["Athens", "Athens", 2, 886000],
    ["Ankara", "Ankara", 2, 2559000],
    ["Istanbul", "Istanbul", 3, 6620000],
    ["Washington", [-77.04, 38.91], 4, 607000],
    ["New York", "New York", 4, 7323000],
    ["Los Angeles", "Los Angeles", 3, 3485000],
    ["Chicago", "Chicago", 3, 2784000],
    ["Ottawa", "Ottawa", 2, 314000],
    ["Mexico City", "Mexico City", 3, 8235000],
    ["Havana", "Havana", 2, 2096000],
    ["Panama City", "Panama City", 1, 584000],
    ["Managua", "Managua", 1, 682000],
    ["São Paulo", "São Paulo", 3, 9646000],
    ["Buenos Aires", "Buenos Aires", 3, 2965000],
    ["Santiago", "Santiago", 2, 4385000],
    ["Lima", "Lima", 2, 6000000],
    ["Bogotá", "Bogotá", 2, 4800000],
    ["Cairo", "Cairo", 3, 6000000],
    ["Tripoli", "Tripoli", 1, 990000],
    ["Algiers", "Algiers", 2, 1500000],
    ["Rabat", "Rabat", 1, 520000],
    ["Lagos", "Lagos", 2, 5000000],
    ["Kinshasa", "Kinshasa", 2, 3000000],
    ["Addis Ababa", "Addis Ababa", 2, 1700000],
    ["Asmara", "Asmara", 1, 360000],
    ["Khartoum", "Khartoum", 2, 1500000],
    ["Nairobi", "Nairobi", 2, 1300000],
    ["Luanda", "Luanda", 1, 1500000],
    ["Windhoek", "Windhoek", 1, 140000],
    ["Pretoria", "Pretoria", 3, 740000],
    ["Johannesburg", "Johannesburg", 2, 1900000],
    ["Cape Town", "Cape Town", 2, 1900000],
    ["Jerusalem", "Jerusalem", 2, 500000],
    ["Beirut", "Beirut", 1, 1100000],
    ["Damascus", "Damascus", 2, 1300000],
    ["Baghdad", "Baghdad", 3, 3800000],
    ["Tehran", "Tehran", 3, 6000000],
    ["Riyadh", "Riyadh", 2, 1500000],
    ["Sanaa", [44.21, 15.35], 1, 430000],
    ["Aden", "Aden", 1, 400000],
    ["Kabul", "Kabul", 2, 1400000],
    ["Islamabad", "Islamabad", 1, 300000],
    ["Karachi", "Karachi", 2, 6000000],
    ["New Delhi", [77.21, 28.61], 3, 7200000],
    ["Bombay", [72.88, 19.08], 3, 9900000],
    ["Calcutta", [88.36, 22.57], 3, 10800000],
    ["Madras", [80.27, 13.08], 2, 5300000],
    ["Dhaka", "Dhaka", 2, 6000000],
    ["Rangoon", [96.16, 16.87], 2, 2500000],
    ["Bangkok", "Bangkok", 3, 5800000],
    ["Hanoi", "Hanoi", 2, 1100000],
    ["Ho Chi Minh City", "Ho Chi Minh City", 2, 3900000],
    ["Phnom Penh", "Phnom Penh", 1, 600000],
    ["Jakarta", "Jakarta", 3, 8200000],
    ["Dili", "Dili", 1, 100000],
    ["Kuala Lumpur", "Kuala Lumpur", 1, 1100000],
    ["Singapore", "Singapore", 2, 2700000],
    ["Manila", "Manila", 2, 1600000],
    ["Beijing", "Beijing", 4, 7000000],
    ["Shanghai", "Shanghai", 3, 7800000],
    ["Hong Kong", "Hong Kong", 3, 5700000],
    ["Macau", [113.54, 22.2], 1, 400000],
    ["Taipei", "Taipei", 2, 2700000],
    ["Pyongyang", "Pyongyang", 2, 2000000],
    ["Seoul", "Seoul", 3, 10600000],
    ["Tokyo", "Tokyo", 4, 8200000],
    ["Osaka", "Ōsaka", 2, 2600000],
    ["Ulan Bator", [106.92, 47.92], 1, 550000],
    ["Canberra", "Canberra", 1, 280000],
    ["Sydney", "Sydney", 2, 3600000],
    ["Wellington", "Wellington", 1, 325000],
  ],

  // Each country's flag as it was in this year (scripts/presets/flags/, sources
  // in SOURCES.json): every era polity, and the countries that kept their modern
  // owner but flew another flag then. The rest fly the flag they fly today.
  // Who rules whom: each colony, dominion and puppet state is its own country,
  // directed by its overlord. kind: client = self-governing dominion or client
  // state, protectorate = ruled colony, satellite = puppet regime. loyalty is the
  // starting 0-100 the game hides behind a band.
  subjects: {
    GDR: { overlord: "SOV", kind: "satellite", loyalty: 30, since: "1949-10-07" }, // the Wall opens tonight
    CZS: { overlord: "SOV", kind: "satellite", loyalty: 35, since: "1948-02-25" },
    POL: { overlord: "SOV", kind: "satellite", loyalty: 30, since: "1947-01-19" }, // Solidarity already leads the government
    HUN: { overlord: "SOV", kind: "satellite", loyalty: 30, since: "1949-08-20" },
    BGR: { overlord: "SOV", kind: "satellite", loyalty: 45, since: "1946-09-15" },
    MNG: { overlord: "SOV", kind: "satellite", loyalty: 50, since: "1924-11-26" },
    AFG: { overlord: "SOV", kind: "client", loyalty: 45, since: "1978-04-28" }, // Soviet troops left in February
  },

  flags: {
    SOV: "soviet-1955", GDR: "east-germany", FRG: "germany", CZS: "czechoslovakia", YUG: "yugoslavia-sfr",
    YAR: "north-yemen", PDY: "south-yemen", ZAF: "south-africa-1928", ETH: "ethiopia-1987",
    Afghanistan: "afghanistan-1987", Albania: "albania-1946", Bulgaria: "bulgaria-1971", Romania: "romania-1965",
    Libya: "libya-1977", Iraq: "iraq-1963", Benin: "benin-1975", "Democratic Republic of the Congo": "zaire",
    "Republic of the Congo": "congo-pr", Rwanda: "rwanda-1962", Cambodia: "cambodia-1989",
    Myanmar: "myanmar-1974", Seychelles: "seychelles-1977", Mongolia: "mongolia-1945",
    Mauritania: "mauritania-1959", Brazil: "brazil-1968", Lesotho: "lesotho-1987",
    Comoros: "comoros-1978",
  },

  simulationRules:
    "It is the evening of 9 November 1989. At a televised press conference in East Berlin, the " +
    "East Germany, Czechoslovakia, Poland, Hungary, Bulgaria and Mongolia are Soviet satellites and Afghanistan a Soviet client: separate countries that have taken their direction from Moscow, though Gorbachev will no longer send tanks to keep them in line. " +
    "Politburo spokesman Günter Schabowski has just said, by mistake, that East Germans may " +
    "cross the border 'immediately'. Crowds are gathering at the checkpoints, and before " +
    "midnight the guards at Bornholmer Strasse will open the gates. The Eastern Bloc is coming " +
    "apart: Poland has had a non-communist prime minister since August, Hungary has opened its " +
    "Austrian border and declared itself a republic, Erich Honecker fell three weeks ago and " +
    "East Germany is led by Egon Krenz. Czechoslovakia, Bulgaria and Romania are still ruled by " +
    "hardliners. Mikhail Gorbachev leads the Soviet Union, preaching glasnost and perestroika and " +
    "refusing to send tanks into Eastern Europe; the Baltic republics, Georgia, Armenia and " +
    "Azerbaijan are restless, and the Soviet economy is failing. The Soviet army left " +
    "Afghanistan in February, where the communist government still fights the mujahideen. " +
    "George H. W. Bush is US president, Margaret Thatcher British prime minister, Helmut Kohl " +
    "West German chancellor, François Mitterrand French president. China crushed the Tiananmen " +
    "Square protests in June. South Africa is ruled by apartheid under F. W. de Klerk, with " +
    "Nelson Mandela still in prison, and Namibia votes this week for its independence. Iran and " +
    "Iraq ended their war last year; Lebanon's civil war is ending under the Taif Agreement; " +
    "Panama is ruled by Manuel Noriega in open defiance of Washington. Technology must reflect " +
    "1989: personal computers but no public web, no mobile internet, satellite TV, cruise " +
    "missiles, the first stealth aircraft, nuclear arsenals at their Cold War height. " +
    "Map notes: West Berlin is a Western enclave inside East Germany, shown East German; the " +
    "Western Sahara is contested by the Polisario Front, which holds its eastern strip.",

  startingTimelineText:
    "Thursday, 9 November 1989. Just before seven in the evening, a tired Politburo spokesman " +
    "reads out a note he has not studied: East Germans may now travel abroad, and when asked " +
    "when, he shuffles his papers and says 'immediately, without delay'. Within hours, " +
    "thousands are pressing against the gates at Bornholmer Strasse, chanting to be let " +
    "through. The border guards have no orders. In Moscow, nobody thinks to wake Gorbachev. In Bonn, " +
    "Chancellor Kohl is on a state visit to Poland. Nobody, on either side of the Wall, " +
    "knows what tomorrow looks like.",
};
