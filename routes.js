/*
  Cebu Jeepney Routes starter dataset
  Source route-code index: https://cebujeepneys.weebly.com/jeepney-routes.html
  Attribution: Cebu Jeepney Maps by John Mercado Lee, licensed CC BY-NC 3.0 per source website.
  Notes:
  - A few popular routes include detailed waypoints copied/structured from route pages.
  - The remaining entries are editable starter records. Please verify exact current stops locally before production use.
*/

const routes = [
  {
    code: "01K",
    origin: "Urgello",
    destination: "Parkmall PUJ Terminal",
    summary: "Urgello ⇄ Parkmall via Colon, SM City Cebu, North Bus Terminal",
    waypoints: ["Urgello St.", "Sacred Heart Hospital", "Southwestern University", "E-Mall", "L. Kilat St.", "Colon St.", "Metro Gaisano Colon", "Colonnade Supermarket", "University of the Visayas", "Gaisano Main", "Parian", "Zulueta St.", "MJ Cuenco Ave.", "NSO", "General Maxilom Ave.", "A. Soriano Ave.", "SM City Cebu", "SM Hypermarket", "North Bus Terminal", "Cebu Doctors' University", "CICC", "Parkmall PUJ Terminal"],
    reverseWaypoints: ["Parkmall", "MO2", "North Bus Terminal", "SM Hypermarket", "SM City Cebu", "White Gold Club", "T. Padilla St.", "NSO", "CITU", "V. Gullas St.", "Manalili St.", "Legaspi St.", "Colonnade Supermarket", "Pelaez St.", "Sanciangko St.", "E-Mall", "Urgello St.", "Southwestern University", "Sacred Heart Hospital"],
    tags: ["Urgello", "Colon", "SM City Cebu", "North Bus Terminal", "Mandaue", "Parkmall"],
    sourceUrl: "https://cebujeepneys.weebly.com/01k.html",
    verifiedDetail: true
  },
  {
    code: "01B",
    origin: "Urgello",
    destination: "Downtown Cebu",
    summary: "Urgello area route serving downtown Cebu landmarks",
    waypoints: ["Urgello", "Southwestern University", "E-Mall", "Colon", "Downtown Cebu"],
    reverseWaypoints: ["Downtown Cebu", "Colon", "E-Mall", "Southwestern University", "Urgello"],
    tags: ["Urgello", "Colon", "E-Mall", "Downtown Cebu"],
    sourceUrl: "https://cebujeepneys.weebly.com/01b.html",
    verifiedDetail: false
  },
  {
    code: "01C",
    origin: "Urgello",
    destination: "Cebu City Proper",
    summary: "Urgello area route serving city-proper landmarks",
    waypoints: ["Urgello", "E-Mall", "Colon", "Parian", "Cebu City Proper"],
    reverseWaypoints: ["Cebu City Proper", "Parian", "Colon", "E-Mall", "Urgello"],
    tags: ["Urgello", "Colon", "Parian", "Downtown Cebu"],
    sourceUrl: "https://cebujeepneys.weebly.com/01c.html",
    verifiedDetail: false
  },
  {
    code: "02B",
    origin: "South Cebu City",
    destination: "Colon",
    summary: "South Cebu City ⇄ Colon starter route record",
    waypoints: ["South Bus Terminal", "N. Bacalso Ave.", "E-Mall", "Colon", "Plaza Independencia"],
    reverseWaypoints: ["Plaza Independencia", "Colon", "E-Mall", "N. Bacalso Ave.", "South Bus Terminal"],
    tags: ["Colon", "South Bus Terminal", "E-Mall", "Downtown Cebu"],
    sourceUrl: "https://cebujeepneys.weebly.com/02b.html",
    verifiedDetail: false
  },
  {
    code: "03A",
    origin: "Mabolo",
    destination: "Carbon",
    summary: "Mabolo/Panagdait area ⇄ Carbon starter route record",
    waypoints: ["Mabolo", "Panagdait", "F. Cabahug", "MJ Cuenco", "Colon", "Carbon"],
    reverseWaypoints: ["Carbon", "Colon", "MJ Cuenco", "F. Cabahug", "Panagdait", "Mabolo"],
    tags: ["Mabolo", "Panagdait", "Colon", "Carbon"],
    sourceUrl: "https://cebujeepneys.weebly.com/03a.html",
    verifiedDetail: false
  },
  {
    code: "03B",
    origin: "Mabolo",
    destination: "Downtown Cebu",
    summary: "Mabolo area route serving downtown Cebu",
    waypoints: ["Mabolo", "MJ Cuenco", "Parian", "Colon", "Downtown Cebu"],
    reverseWaypoints: ["Downtown Cebu", "Colon", "Parian", "MJ Cuenco", "Mabolo"],
    tags: ["Mabolo", "Colon", "Parian", "Downtown Cebu"],
    sourceUrl: "https://cebujeepneys.weebly.com/03b.html",
    verifiedDetail: false
  },
  {
    code: "03L",
    origin: "Mabolo",
    destination: "Carbon",
    summary: "Mabolo ⇄ Carbon starter route record",
    waypoints: ["Mabolo", "SM City Cebu", "MJ Cuenco", "Colon", "Carbon"],
    reverseWaypoints: ["Carbon", "Colon", "MJ Cuenco", "SM City Cebu", "Mabolo"],
    tags: ["Mabolo", "SM City Cebu", "Colon", "Carbon"],
    sourceUrl: "https://cebujeepneys.weebly.com/03l.html",
    verifiedDetail: false
  },
  {
    code: "03Q",
    origin: "Mabolo",
    destination: "Cebu City Proper",
    summary: "Mabolo route serving Cebu City proper",
    waypoints: ["Mabolo", "F. Cabahug", "Ayala Access", "Downtown Cebu", "Colon"],
    reverseWaypoints: ["Colon", "Downtown Cebu", "Ayala Access", "F. Cabahug", "Mabolo"],
    tags: ["Mabolo", "Ayala", "Colon", "Downtown Cebu"],
    sourceUrl: "https://cebujeepneys.weebly.com/03q.html",
    verifiedDetail: false
  },
  {
    code: "04B",
    origin: "Lahug",
    destination: "Carbon",
    summary: "Lahug area route serving downtown Cebu",
    waypoints: ["Lahug", "JY Square", "Gorordo Ave.", "Fuente Osmeña", "Colon", "Carbon"],
    reverseWaypoints: ["Carbon", "Colon", "Fuente Osmeña", "Gorordo Ave.", "JY Square", "Lahug"],
    tags: ["Lahug", "JY Square", "Fuente", "Colon", "Carbon"],
    sourceUrl: "https://cebujeepneys.weebly.com/04b.html",
    verifiedDetail: false
  },
  {
    code: "04C",
    origin: "Lahug",
    destination: "Downtown Cebu",
    summary: "Lahug ⇄ Downtown Cebu starter route record",
    waypoints: ["Lahug", "JY Square", "Gorordo Ave.", "Capitol", "Fuente Osmeña", "Downtown Cebu"],
    reverseWaypoints: ["Downtown Cebu", "Fuente Osmeña", "Capitol", "Gorordo Ave.", "JY Square", "Lahug"],
    tags: ["Lahug", "JY Square", "Capitol", "Fuente", "Downtown Cebu"],
    sourceUrl: "https://cebujeepneys.weebly.com/04c.html",
    verifiedDetail: false
  },
  {
    code: "04D",
    origin: "Lahug",
    destination: "Colon",
    summary: "Lahug ⇄ Colon starter route record",
    waypoints: ["Lahug", "JY Square", "UP Cebu", "Gorordo Ave.", "Fuente Osmeña", "Colon"],
    reverseWaypoints: ["Colon", "Fuente Osmeña", "Gorordo Ave.", "UP Cebu", "JY Square", "Lahug"],
    tags: ["Lahug", "JY Square", "UP Cebu", "Fuente", "Colon"],
    sourceUrl: "https://cebujeepneys.weebly.com/04d.html",
    verifiedDetail: false
  },
  {
    code: "04I",
    origin: "Lahug",
    destination: "Ayala Center Cebu",
    summary: "Lahug area route serving Ayala and nearby business district",
    waypoints: ["Lahug", "JY Square", "Gorordo Ave.", "UP Cebu", "Cebu Business Park", "Ayala Center Cebu"],
    reverseWaypoints: ["Ayala Center Cebu", "Cebu Business Park", "UP Cebu", "Gorordo Ave.", "JY Square", "Lahug"],
    tags: ["Lahug", "JY Square", "UP Cebu", "Ayala", "Cebu Business Park"],
    sourceUrl: "https://cebujeepneys.weebly.com/04i.html",
    verifiedDetail: false
  },
  {
    code: "04L",
    origin: "Lahug",
    destination: "SM City Cebu",
    summary: "Lahug ⇄ SM City Cebu via Ayala and Mabolo",
    waypoints: ["Lahug", "JY Square Mall", "Gorordo Ave.", "Sudlon", "Beverly Hills corner", "DepEd / Ecotech", "Lahug Barangay Hall", "UP Cebu", "Sugbo Cultural Center", "Harolds Hotel", "Golden Peak Hotel", "PhilHealth", "Cebu Parklane Hotel", "Cebu Business Park", "Mindanao Ave.", "Pag-IBIG Fund", "Ayala Center Cebu", "Cardinal Rosales Ave.", "Pope John Paul II Ave.", "PLDT", "Carmelite Monastery", "Mabolo Church", "SM City Cebu"],
    reverseWaypoints: ["SM City Cebu", "Radisson Hotel", "Sergio Osmeña Blvd.", "Kaohsiung St.", "Cebu Daily News", "A. Soriano Ave.", "Juan Luna Ave. Ext.", "Pope John Paul II Ave.", "Mabolo Church", "Andoks Mabolo", "Carmelite Monastery", "San Carlos Seminary College", "TESDA VII", "Salinas Drive", "Cebu IT Park", "Waterfront Hotel", "Crowne Garden Hotel", "JY Square Mall", "Lahug"],
    tags: ["Lahug", "JY Square", "UP Cebu", "Ayala", "Mabolo", "SM City Cebu", "IT Park"],
    sourceUrl: "https://cebujeepneys.weebly.com/04l.html",
    verifiedDetail: true
  },
  {
    code: "04M",
    origin: "Lahug",
    destination: "SM City Cebu",
    summary: "Lahug ⇄ SM City Cebu starter route record",
    waypoints: ["Lahug", "JY Square", "IT Park", "Mabolo", "SM City Cebu"],
    reverseWaypoints: ["SM City Cebu", "Mabolo", "IT Park", "JY Square", "Lahug"],
    tags: ["Lahug", "IT Park", "Mabolo", "SM City Cebu"],
    sourceUrl: "https://cebujeepneys.weebly.com/04m.html",
    verifiedDetail: false
  },
  {
    code: "04H",
    origin: "Lahug",
    destination: "Downtown Cebu",
    summary: "Lahug route serving Cebu City downtown",
    waypoints: ["Lahug", "JY Square", "Escario", "Fuente Osmeña", "Colon"],
    reverseWaypoints: ["Colon", "Fuente Osmeña", "Escario", "JY Square", "Lahug"],
    tags: ["Lahug", "JY Square", "Escario", "Fuente", "Colon"],
    sourceUrl: "https://cebujeepneys.weebly.com/04h.html",
    verifiedDetail: false
  },
  {
    code: "06B",
    origin: "Guadalupe",
    destination: "Carbon",
    summary: "Guadalupe ⇄ Carbon starter route record",
    waypoints: ["Guadalupe", "V. Rama", "B. Rodriguez", "Fuente Osmeña", "Colon", "Carbon"],
    reverseWaypoints: ["Carbon", "Colon", "Fuente Osmeña", "B. Rodriguez", "V. Rama", "Guadalupe"],
    tags: ["Guadalupe", "Fuente", "Colon", "Carbon"],
    sourceUrl: "https://cebujeepneys.weebly.com/06b.html",
    verifiedDetail: false
  },
  {
    code: "06C",
    origin: "Guadalupe",
    destination: "Downtown Cebu",
    summary: "Guadalupe ⇄ Downtown Cebu starter route record",
    waypoints: ["Guadalupe", "V. Rama", "Capitol", "Fuente Osmeña", "Downtown Cebu"],
    reverseWaypoints: ["Downtown Cebu", "Fuente Osmeña", "Capitol", "V. Rama", "Guadalupe"],
    tags: ["Guadalupe", "Capitol", "Fuente", "Downtown Cebu"],
    sourceUrl: "https://cebujeepneys.weebly.com/06c.html",
    verifiedDetail: false
  },
  {
    code: "06H",
    origin: "Guadalupe",
    destination: "SM City Cebu",
    summary: "Guadalupe route serving Fuente/Ayala/SM areas",
    waypoints: ["Guadalupe", "V. Rama", "Fuente Osmeña", "Mango", "Ayala", "Mabolo", "SM City Cebu"],
    reverseWaypoints: ["SM City Cebu", "Mabolo", "Ayala", "Mango", "Fuente Osmeña", "V. Rama", "Guadalupe"],
    tags: ["Guadalupe", "Fuente", "Mango", "Ayala", "SM City Cebu"],
    sourceUrl: "https://cebujeepneys.weebly.com/06h.html",
    verifiedDetail: false
  },
  {
    code: "06F",
    origin: "Guadalupe",
    destination: "Colon",
    summary: "Guadalupe ⇄ Colon starter route record",
    waypoints: ["Guadalupe", "V. Rama", "B. Rodriguez", "Fuente Osmeña", "Sanciangko", "Colon"],
    reverseWaypoints: ["Colon", "Sanciangko", "Fuente Osmeña", "B. Rodriguez", "V. Rama", "Guadalupe"],
    tags: ["Guadalupe", "Fuente", "Sanciangko", "Colon"],
    sourceUrl: "https://cebujeepneys.weebly.com/06f.html",
    verifiedDetail: false
  },
  {
    code: "06G",
    origin: "Guadalupe",
    destination: "Downtown Cebu",
    summary: "Guadalupe route serving downtown Cebu",
    waypoints: ["Guadalupe", "V. Rama", "Fuente Osmeña", "Colon", "Downtown Cebu"],
    reverseWaypoints: ["Downtown Cebu", "Colon", "Fuente Osmeña", "V. Rama", "Guadalupe"],
    tags: ["Guadalupe", "Fuente", "Colon", "Downtown Cebu"],
    sourceUrl: "https://cebujeepneys.weebly.com/06g.html",
    verifiedDetail: false
  },
  {
    code: "07B",
    origin: "Banawa",
    destination: "Carbon",
    summary: "Banawa ⇄ Carbon starter route record",
    waypoints: ["Banawa", "Capitol", "Fuente Osmeña", "Colon", "Carbon"],
    reverseWaypoints: ["Carbon", "Colon", "Fuente Osmeña", "Capitol", "Banawa"],
    tags: ["Banawa", "Capitol", "Fuente", "Colon", "Carbon"],
    sourceUrl: "https://cebujeepneys.weebly.com/07b.html",
    verifiedDetail: false
  },
  {
    code: "08G",
    origin: "Alumnos / Basak Area",
    destination: "Carbon",
    summary: "South Cebu City area ⇄ Carbon starter route record",
    waypoints: ["Basak", "Pardo", "N. Bacalso Ave.", "E-Mall", "Colon", "Carbon"],
    reverseWaypoints: ["Carbon", "Colon", "E-Mall", "N. Bacalso Ave.", "Pardo", "Basak"],
    tags: ["Basak", "Pardo", "E-Mall", "Colon", "Carbon"],
    sourceUrl: "https://cebujeepneys.weebly.com/08g.html",
    verifiedDetail: false
  },
  {
    code: "09C",
    origin: "Basak / Pardo",
    destination: "Colon",
    summary: "Basak/Pardo ⇄ Colon starter route record",
    waypoints: ["Basak", "Pardo", "N. Bacalso Ave.", "South Bus Terminal", "E-Mall", "Colon"],
    reverseWaypoints: ["Colon", "E-Mall", "South Bus Terminal", "N. Bacalso Ave.", "Pardo", "Basak"],
    tags: ["Basak", "Pardo", "South Bus Terminal", "E-Mall", "Colon"],
    sourceUrl: "https://cebujeepneys.weebly.com/09c.html",
    verifiedDetail: false
  },
  {
    code: "09F",
    origin: "Basak / Pardo",
    destination: "Downtown Cebu",
    summary: "Basak/Pardo route serving downtown Cebu",
    waypoints: ["Basak", "Pardo", "N. Bacalso Ave.", "South Bus Terminal", "Colon", "Downtown Cebu"],
    reverseWaypoints: ["Downtown Cebu", "Colon", "South Bus Terminal", "N. Bacalso Ave.", "Pardo", "Basak"],
    tags: ["Basak", "Pardo", "Colon", "Downtown Cebu"],
    sourceUrl: "https://cebujeepneys.weebly.com/09f.html",
    verifiedDetail: false
  },
  {
    code: "09G",
    origin: "Basak / Pardo",
    destination: "Carbon",
    summary: "Basak/Pardo ⇄ Carbon starter route record",
    waypoints: ["Basak", "Pardo", "N. Bacalso Ave.", "E-Mall", "Colon", "Carbon"],
    reverseWaypoints: ["Carbon", "Colon", "E-Mall", "N. Bacalso Ave.", "Pardo", "Basak"],
    tags: ["Basak", "Pardo", "Colon", "Carbon"],
    sourceUrl: "https://cebujeepneys.weebly.com/09g.html",
    verifiedDetail: false
  },
  {
    code: "09H",
    origin: "Bulacao / Pardo",
    destination: "Downtown Cebu",
    summary: "Bulacao/Pardo route serving downtown Cebu",
    waypoints: ["Bulacao", "Pardo", "N. Bacalso Ave.", "South Bus Terminal", "Colon"],
    reverseWaypoints: ["Colon", "South Bus Terminal", "N. Bacalso Ave.", "Pardo", "Bulacao"],
    tags: ["Bulacao", "Pardo", "South Bus Terminal", "Colon"],
    sourceUrl: "https://cebujeepneys.weebly.com/09h.html",
    verifiedDetail: false
  },
  {
    code: "10G",
    origin: "Pardo",
    destination: "Ayala Center Cebu",
    summary: "Pardo ⇄ Ayala starter route record",
    waypoints: ["Pardo", "N. Bacalso Ave.", "South Bus Terminal", "Fuente Osmeña", "Mango", "Ayala Center Cebu"],
    reverseWaypoints: ["Ayala Center Cebu", "Mango", "Fuente Osmeña", "South Bus Terminal", "N. Bacalso Ave.", "Pardo"],
    tags: ["Pardo", "South Bus Terminal", "Fuente", "Mango", "Ayala"],
    sourceUrl: "https://cebujeepneys.weebly.com/10g.html",
    verifiedDetail: false
  },
  {
    code: "10M",
    origin: "Pardo",
    destination: "SM City Cebu",
    summary: "Pardo ⇄ SM City Cebu starter route record",
    waypoints: ["Pardo", "N. Bacalso Ave.", "South Bus Terminal", "Colon", "SM City Cebu"],
    reverseWaypoints: ["SM City Cebu", "Colon", "South Bus Terminal", "N. Bacalso Ave.", "Pardo"],
    tags: ["Pardo", "Colon", "SM City Cebu"],
    sourceUrl: "https://cebujeepneys.weebly.com/10m.html",
    verifiedDetail: false
  },
  {
    code: "10H",
    origin: "Bulacao / Pardo",
    destination: "Ayala Center Cebu",
    summary: "Bulacao/Pardo route serving Fuente and Ayala",
    waypoints: ["Bulacao", "Pardo", "N. Bacalso Ave.", "South Bus Terminal", "Fuente Osmeña", "Ayala Center Cebu"],
    reverseWaypoints: ["Ayala Center Cebu", "Fuente Osmeña", "South Bus Terminal", "N. Bacalso Ave.", "Pardo", "Bulacao"],
    tags: ["Bulacao", "Pardo", "Fuente", "Ayala"],
    sourceUrl: "https://cebujeepneys.weebly.com/10h.html",
    verifiedDetail: false
  },
  {
    code: "10F",
    origin: "Pardo",
    destination: "Colon",
    summary: "Pardo ⇄ Colon starter route record",
    waypoints: ["Pardo", "N. Bacalso Ave.", "South Bus Terminal", "E-Mall", "Colon"],
    reverseWaypoints: ["Colon", "E-Mall", "South Bus Terminal", "N. Bacalso Ave.", "Pardo"],
    tags: ["Pardo", "South Bus Terminal", "E-Mall", "Colon"],
    sourceUrl: "https://cebujeepneys.weebly.com/10f.html",
    verifiedDetail: false
  },
  {
    code: "11A",
    origin: "Inayawan / Pardo",
    destination: "Carbon",
    summary: "Inayawan/Pardo ⇄ Carbon starter route record",
    waypoints: ["Inayawan", "Pardo", "N. Bacalso Ave.", "E-Mall", "Colon", "Carbon"],
    reverseWaypoints: ["Carbon", "Colon", "E-Mall", "N. Bacalso Ave.", "Pardo", "Inayawan"],
    tags: ["Inayawan", "Pardo", "Colon", "Carbon"],
    sourceUrl: "https://cebujeepneys.weebly.com/11a.html",
    verifiedDetail: false
  },
  {
    code: "12G",
    origin: "Labangon",
    destination: "Carbon",
    summary: "Labangon ⇄ Carbon starter route record",
    waypoints: ["Labangon", "Punta Princesa", "Tres de Abril", "N. Bacalso Ave.", "Colon", "Carbon"],
    reverseWaypoints: ["Carbon", "Colon", "N. Bacalso Ave.", "Tres de Abril", "Punta Princesa", "Labangon"],
    tags: ["Labangon", "Punta Princesa", "Colon", "Carbon"],
    sourceUrl: "https://cebujeepneys.weebly.com/12g.html",
    verifiedDetail: false
  },
  {
    code: "12I",
    origin: "Labangon",
    destination: "Downtown Cebu",
    summary: "Labangon route serving Fuente and downtown Cebu",
    waypoints: ["Labangon", "Punta Princesa", "V. Rama", "Fuente Osmeña", "Downtown Cebu"],
    reverseWaypoints: ["Downtown Cebu", "Fuente Osmeña", "V. Rama", "Punta Princesa", "Labangon"],
    tags: ["Labangon", "Punta Princesa", "V. Rama", "Fuente"],
    sourceUrl: "https://cebujeepneys.weebly.com/12i.html",
    verifiedDetail: false
  },
  {
    code: "12L",
    origin: "Labangon / Punta Princesa",
    destination: "Ayala Center Cebu",
    summary: "Labangon ⇄ Ayala Center Cebu via Fuente and Mango; return via Escario, Capitol and Banawa",
    waypoints: ["Punta Princesa Church", "Tres de Abril", "Salvador St.", "Katipunan St.", "Tres de Abril St.", "N. Bacalso Ave.", "V. Rama Ave.", "B. Rodriguez Ave.", "Fuente Osmeña Circle", "Robinsons Place Cebu", "Mango Ave.", "General Maxilom Ave.", "Gorordo Ave.", "Cebu City Police Station", "Ayala Road", "Ayala Center Cebu PUJ Terminal"],
    reverseWaypoints: ["Ayala Terminal", "Harolds Hotel", "Escario St.", "Cebu Provincial Capitol", "M. Velez St.", "Banawa", "R. Duterte St.", "Rustan's Supermarket Banawa", "Salvador Extension", "Katipunan St.", "F. Llamas St.", "Gaisano Capital Tisa", "Barangay Tisa", "Punta Princesa", "Punta Princesa Church"],
    tags: ["Labangon", "Punta Princesa", "V. Rama", "Fuente", "Mango", "Ayala", "Capitol", "Banawa", "Tisa"],
    sourceUrl: "https://cebujeepneys.weebly.com/12l.html",
    verifiedDetail: true
  },
  {
    code: "12D",
    origin: "Labangon",
    destination: "Colon",
    summary: "Labangon ⇄ Colon starter route record",
    waypoints: ["Labangon", "Punta Princesa", "Tres de Abril", "N. Bacalso Ave.", "E-Mall", "Colon"],
    reverseWaypoints: ["Colon", "E-Mall", "N. Bacalso Ave.", "Tres de Abril", "Punta Princesa", "Labangon"],
    tags: ["Labangon", "Punta Princesa", "E-Mall", "Colon"],
    sourceUrl: "https://cebujeepneys.weebly.com/12d.html",
    verifiedDetail: false
  },
  {
    code: "13B",
    origin: "Talamban",
    destination: "Colon",
    summary: "Talamban ⇄ Colon starter route record",
    waypoints: ["Talamban", "Banilad", "Country Mall", "IT Park", "Lahug", "Fuente Osmeña", "Colon"],
    reverseWaypoints: ["Colon", "Fuente Osmeña", "Lahug", "IT Park", "Country Mall", "Banilad", "Talamban"],
    tags: ["Talamban", "Banilad", "IT Park", "Lahug", "Fuente", "Colon"],
    sourceUrl: "https://cebujeepneys.weebly.com/13b.html",
    verifiedDetail: false
  },
  {
    code: "13C",
    origin: "Talamban",
    destination: "Colon",
    summary: "Talamban route serving Banilad, Lahug, Fuente and Colon",
    waypoints: ["Talamban", "Banilad", "Country Mall", "IT Park", "Lahug", "JY Square", "Gorordo Ave.", "Fuente Osmeña", "Colon"],
    reverseWaypoints: ["Colon", "Fuente Osmeña", "Gorordo Ave.", "JY Square", "Lahug", "IT Park", "Country Mall", "Banilad", "Talamban"],
    tags: ["Talamban", "Banilad", "IT Park", "Lahug", "JY Square", "Fuente", "Colon"],
    sourceUrl: "https://cebujeepneys.weebly.com/13c.html",
    verifiedDetail: false
  },
  {
    code: "13H",
    origin: "Talamban",
    destination: "Ayala / Cebu Business Park",
    summary: "Talamban route serving Banilad, IT Park, Lahug and Ayala",
    waypoints: ["Talamban", "Banilad", "Country Mall", "IT Park", "Lahug", "Gorordo Ave.", "Ayala Center Cebu"],
    reverseWaypoints: ["Ayala Center Cebu", "Gorordo Ave.", "Lahug", "IT Park", "Country Mall", "Banilad", "Talamban"],
    tags: ["Talamban", "Banilad", "IT Park", "Lahug", "Ayala"],
    sourceUrl: "https://cebujeepneys.weebly.com/13h.html",
    verifiedDetail: false
  },
  {
    code: "14D",
    origin: "Ayala / Lahug",
    destination: "Colon",
    summary: "Route serving Ayala/Lahug and downtown Cebu",
    waypoints: ["Ayala Center Cebu", "Gorordo Ave.", "Fuente Osmeña", "Colon", "Carbon"],
    reverseWaypoints: ["Carbon", "Colon", "Fuente Osmeña", "Gorordo Ave.", "Ayala Center Cebu"],
    tags: ["Ayala", "Gorordo", "Fuente", "Colon", "Carbon"],
    sourceUrl: "https://cebujeepneys.weebly.com/14d.html",
    verifiedDetail: false
  },
  {
    code: "15",
    origin: "Opra / Lahug Area",
    destination: "Downtown Cebu",
    summary: "Opra/Lahug area route serving downtown Cebu",
    waypoints: ["Opra", "Lahug", "JY Square", "Gorordo Ave.", "Fuente Osmeña", "Colon"],
    reverseWaypoints: ["Colon", "Fuente Osmeña", "Gorordo Ave.", "JY Square", "Lahug", "Opra"],
    tags: ["Opra", "Lahug", "JY Square", "Fuente", "Colon"],
    sourceUrl: "https://cebujeepneys.weebly.com/15.html",
    verifiedDetail: false
  },
  {
    code: "17D",
    origin: "Apas",
    destination: "Carbon",
    summary: "Apas ⇄ Carbon starter route record",
    waypoints: ["Apas", "IT Park", "Lahug", "Gorordo Ave.", "Fuente Osmeña", "Colon", "Carbon"],
    reverseWaypoints: ["Carbon", "Colon", "Fuente Osmeña", "Gorordo Ave.", "Lahug", "IT Park", "Apas"],
    tags: ["Apas", "IT Park", "Lahug", "Fuente", "Colon", "Carbon"],
    sourceUrl: "https://cebujeepneys.weebly.com/17d.html",
    verifiedDetail: false
  },
  {
    code: "17B",
    origin: "Apas",
    destination: "Carbon",
    summary: "Apas route serving IT Park, Lahug, Fuente, Colon and Carbon",
    waypoints: ["Apas", "IT Park", "Waterfront Hotel", "Lahug", "JY Square", "Gorordo Ave.", "Escario", "Fuente Osmeña", "Colon", "Carbon"],
    reverseWaypoints: ["Carbon", "Colon", "Fuente Osmeña", "Escario", "Gorordo Ave.", "JY Square", "Lahug", "Waterfront Hotel", "IT Park", "Apas"],
    tags: ["Apas", "IT Park", "Lahug", "JY Square", "Fuente", "Colon", "Carbon"],
    sourceUrl: "https://cebujeepneys.weebly.com/17b.html",
    verifiedDetail: false
  },
  {
    code: "17C",
    origin: "Apas",
    destination: "Downtown Cebu",
    summary: "Apas route serving IT Park, Lahug and downtown Cebu",
    waypoints: ["Apas", "IT Park", "Lahug", "JY Square", "Gorordo Ave.", "Fuente Osmeña", "Downtown Cebu"],
    reverseWaypoints: ["Downtown Cebu", "Fuente Osmeña", "Gorordo Ave.", "JY Square", "Lahug", "IT Park", "Apas"],
    tags: ["Apas", "IT Park", "Lahug", "Fuente", "Downtown Cebu"],
    sourceUrl: "https://cebujeepneys.weebly.com/17c.html",
    verifiedDetail: false
  },
  {
    code: "20A",
    origin: "Mandaue",
    destination: "Cebu City Proper",
    summary: "Mandaue ⇄ Cebu City starter route record",
    waypoints: ["Mandaue", "A.S. Fortuna", "Mabolo", "SM City Cebu", "Cebu City Proper"],
    reverseWaypoints: ["Cebu City Proper", "SM City Cebu", "Mabolo", "A.S. Fortuna", "Mandaue"],
    tags: ["Mandaue", "A.S. Fortuna", "Mabolo", "SM City Cebu"],
    sourceUrl: "https://cebujeepneys.weebly.com/20a.html",
    verifiedDetail: false
  },
  {
    code: "20B",
    origin: "Mandaue",
    destination: "Downtown Cebu",
    summary: "Mandaue route serving SM City Cebu and downtown Cebu",
    waypoints: ["Mandaue", "A.S. Fortuna", "Mabolo", "SM City Cebu", "MJ Cuenco", "Downtown Cebu"],
    reverseWaypoints: ["Downtown Cebu", "MJ Cuenco", "SM City Cebu", "Mabolo", "A.S. Fortuna", "Mandaue"],
    tags: ["Mandaue", "Mabolo", "SM City Cebu", "Downtown Cebu"],
    sourceUrl: "https://cebujeepneys.weebly.com/20b.html",
    verifiedDetail: false
  },
  {
    code: "21A",
    origin: "Mandaue",
    destination: "SM City Cebu",
    summary: "Mandaue ⇄ SM City Cebu starter route record",
    waypoints: ["Mandaue", "A.C. Cortes", "Subangdaku", "North Bus Terminal", "SM City Cebu"],
    reverseWaypoints: ["SM City Cebu", "North Bus Terminal", "Subangdaku", "A.C. Cortes", "Mandaue"],
    tags: ["Mandaue", "Subangdaku", "North Bus Terminal", "SM City Cebu"],
    sourceUrl: "https://cebujeepneys.weebly.com/21a.html",
    verifiedDetail: false
  },
  {
    code: "21D",
    origin: "Mandaue",
    destination: "Cebu City Proper",
    summary: "Mandaue route serving North Bus Terminal and Cebu City proper",
    waypoints: ["Mandaue", "Subangdaku", "North Bus Terminal", "SM City Cebu", "Cebu City Proper"],
    reverseWaypoints: ["Cebu City Proper", "SM City Cebu", "North Bus Terminal", "Subangdaku", "Mandaue"],
    tags: ["Mandaue", "North Bus Terminal", "SM City Cebu", "Cebu City Proper"],
    sourceUrl: "https://cebujeepneys.weebly.com/21d.html",
    verifiedDetail: false
  },
  {
    code: "22A",
    origin: "Mandaue",
    destination: "Cebu City Proper",
    summary: "Mandaue route serving Cebu City proper",
    waypoints: ["Mandaue", "A.C. Cortes", "Subangdaku", "Mabolo", "Cebu City Proper"],
    reverseWaypoints: ["Cebu City Proper", "Mabolo", "Subangdaku", "A.C. Cortes", "Mandaue"],
    tags: ["Mandaue", "Subangdaku", "Mabolo", "Cebu City Proper"],
    sourceUrl: "https://cebujeepneys.weebly.com/22a.html",
    verifiedDetail: false
  },
  {
    code: "22D",
    origin: "Mandaue",
    destination: "SM City Cebu",
    summary: "Mandaue ⇄ SM City Cebu starter route record",
    waypoints: ["Mandaue", "A.C. Cortes", "North Bus Terminal", "SM City Cebu"],
    reverseWaypoints: ["SM City Cebu", "North Bus Terminal", "A.C. Cortes", "Mandaue"],
    tags: ["Mandaue", "North Bus Terminal", "SM City Cebu"],
    sourceUrl: "https://cebujeepneys.weebly.com/22d.html",
    verifiedDetail: false
  },
  {
    code: "22G",
    origin: "Mandaue",
    destination: "Ayala Center Cebu",
    summary: "Mandaue route serving Banilad and Ayala",
    waypoints: ["Mandaue", "A.S. Fortuna", "Banilad", "Country Mall", "Cebu Business Park", "Ayala Center Cebu"],
    reverseWaypoints: ["Ayala Center Cebu", "Cebu Business Park", "Country Mall", "Banilad", "A.S. Fortuna", "Mandaue"],
    tags: ["Mandaue", "A.S. Fortuna", "Banilad", "Country Mall", "Ayala"],
    sourceUrl: "https://cebujeepneys.weebly.com/22g.html",
    verifiedDetail: false
  },
  {
    code: "22I",
    origin: "Mandaue",
    destination: "IT Park / Lahug",
    summary: "Mandaue route serving Banilad, IT Park and Lahug",
    waypoints: ["Mandaue", "A.S. Fortuna", "Banilad", "Country Mall", "IT Park", "Lahug"],
    reverseWaypoints: ["Lahug", "IT Park", "Country Mall", "Banilad", "A.S. Fortuna", "Mandaue"],
    tags: ["Mandaue", "Banilad", "Country Mall", "IT Park", "Lahug"],
    sourceUrl: "https://cebujeepneys.weebly.com/22i.html",
    verifiedDetail: false
  },
  {
    code: "23D",
    origin: "Mandaue / Consolacion Area",
    destination: "Cebu City Proper",
    summary: "North Metro Cebu route serving Mandaue and Cebu City proper",
    waypoints: ["Consolacion Area", "Mandaue", "North Bus Terminal", "SM City Cebu", "Cebu City Proper"],
    reverseWaypoints: ["Cebu City Proper", "SM City Cebu", "North Bus Terminal", "Mandaue", "Consolacion Area"],
    tags: ["Consolacion", "Mandaue", "North Bus Terminal", "SM City Cebu"],
    sourceUrl: "https://cebujeepneys.weebly.com/23d.html",
    verifiedDetail: false
  },
  {
    code: "23",
    origin: "Mandaue / Consolacion Area",
    destination: "Cebu City Proper",
    summary: "North Metro Cebu route serving Mandaue and Cebu City proper",
    waypoints: ["Consolacion Area", "Mandaue", "Subangdaku", "SM City Cebu", "Cebu City Proper"],
    reverseWaypoints: ["Cebu City Proper", "SM City Cebu", "Subangdaku", "Mandaue", "Consolacion Area"],
    tags: ["Consolacion", "Mandaue", "Subangdaku", "SM City Cebu"],
    sourceUrl: "https://cebujeepneys.weebly.com/23.html",
    verifiedDetail: false
  },
  {
    code: "24",
    origin: "Mandaue / Liloan Area",
    destination: "Cebu City Proper",
    summary: "North Cebu route serving Mandaue and Cebu City proper",
    waypoints: ["Liloan Area", "Mandaue", "North Bus Terminal", "SM City Cebu", "Cebu City Proper"],
    reverseWaypoints: ["Cebu City Proper", "SM City Cebu", "North Bus Terminal", "Mandaue", "Liloan Area"],
    tags: ["Liloan", "Mandaue", "North Bus Terminal", "SM City Cebu"],
    sourceUrl: "https://cebujeepneys.weebly.com/24.html",
    verifiedDetail: false
  },
  {
    code: "25",
    origin: "Liloan / Compostela Area",
    destination: "Mandaue / Cebu City Proper",
    summary: "North Cebu route serving Mandaue and Cebu City proper",
    waypoints: ["Compostela Area", "Liloan", "Mandaue", "North Bus Terminal", "SM City Cebu"],
    reverseWaypoints: ["SM City Cebu", "North Bus Terminal", "Mandaue", "Liloan", "Compostela Area"],
    tags: ["Compostela", "Liloan", "Mandaue", "SM City Cebu"],
    sourceUrl: "https://cebujeepneys.weebly.com/25.html",
    verifiedDetail: false
  },
  {
    code: "62B",
    origin: "Pit-os / Talamban",
    destination: "Carbon",
    summary: "Pit-os/Talamban ⇄ Carbon starter route record",
    waypoints: ["Pit-os", "Talamban", "Banilad", "Country Mall", "J. Ramos", "Colon", "Carbon"],
    reverseWaypoints: ["Carbon", "Colon", "J. Ramos", "Country Mall", "Banilad", "Talamban", "Pit-os"],
    tags: ["Pit-os", "Talamban", "Banilad", "Country Mall", "Colon", "Carbon"],
    sourceUrl: "https://cebujeepneys.weebly.com/62b.html",
    verifiedDetail: false
  },
  {
    code: "62C",
    origin: "Pit-os / Talamban",
    destination: "Carbon",
    summary: "Pit-os/Talamban route serving Banilad, downtown Cebu and Carbon",
    waypoints: ["Pit-os", "Talamban", "Banilad", "Country Mall", "J. Ramos", "Colon", "Carbon"],
    reverseWaypoints: ["Carbon", "Colon", "J. Ramos", "Country Mall", "Banilad", "Talamban", "Pit-os"],
    tags: ["Pit-os", "Talamban", "Banilad", "Country Mall", "Colon", "Carbon"],
    sourceUrl: "https://cebujeepneys.weebly.com/62c.html",
    verifiedDetail: false
  },
  {
    code: "MI-01A",
    origin: "Punta Engaño",
    destination: "Opon / Lapu-Lapu City",
    summary: "Mactan Island route serving Punta Engaño and Opon",
    waypoints: ["Punta Engaño", "Mactan Newtown Area", "Mactan Island Road", "Lapu-Lapu City", "Opon Market"],
    reverseWaypoints: ["Opon Market", "Lapu-Lapu City", "Mactan Island Road", "Mactan Newtown Area", "Punta Engaño"],
    tags: ["Mactan", "Punta Engaño", "Lapu-Lapu", "Opon"],
    sourceUrl: "https://cebujeepneys.weebly.com/mi-01a.html",
    verifiedDetail: false
  },
  {
    code: "MI-02B",
    origin: "Lapu-Lapu City",
    destination: "Mactan Area",
    summary: "Mactan Island route serving Lapu-Lapu City and Mactan landmarks",
    waypoints: ["Opon Market", "Lapu-Lapu City", "Mactan Island Road", "Mactan Area"],
    reverseWaypoints: ["Mactan Area", "Mactan Island Road", "Lapu-Lapu City", "Opon Market"],
    tags: ["Mactan", "Lapu-Lapu", "Opon"],
    sourceUrl: "https://cebujeepneys.weebly.com/mi-02b.html",
    verifiedDetail: false
  },
  {
    code: "MI-03A",
    origin: "Lapu-Lapu City",
    destination: "Cordova / Mactan Area",
    summary: "Mactan Island route serving Lapu-Lapu and Cordova area",
    waypoints: ["Opon Market", "Lapu-Lapu City", "Mactan Island Road", "Cordova Area"],
    reverseWaypoints: ["Cordova Area", "Mactan Island Road", "Lapu-Lapu City", "Opon Market"],
    tags: ["Mactan", "Lapu-Lapu", "Opon", "Cordova"],
    sourceUrl: "https://cebujeepneys.weebly.com/mi-03a.html",
    verifiedDetail: false
  },
  {
    code: "MI-03B",
    origin: "Lapu-Lapu City",
    destination: "Cordova / Mactan Area",
    summary: "Mactan Island route serving Lapu-Lapu and Cordova area",
    waypoints: ["Opon Market", "Lapu-Lapu City", "Mactan Island Road", "Cordova Area"],
    reverseWaypoints: ["Cordova Area", "Mactan Island Road", "Lapu-Lapu City", "Opon Market"],
    tags: ["Mactan", "Lapu-Lapu", "Opon", "Cordova"],
    sourceUrl: "https://cebujeepneys.weebly.com/mi-03b.html",
    verifiedDetail: false
  },
  {
    code: "MI-04A",
    origin: "Lapu-Lapu City",
    destination: "Mactan-Cebu International Airport Area",
    summary: "Mactan Island route serving Lapu-Lapu and airport area",
    waypoints: ["Opon Market", "Lapu-Lapu City", "Pusok", "Mactan-Cebu International Airport Area"],
    reverseWaypoints: ["Mactan-Cebu International Airport Area", "Pusok", "Lapu-Lapu City", "Opon Market"],
    tags: ["Mactan", "Lapu-Lapu", "Opon", "Pusok", "Airport"],
    sourceUrl: "https://cebujeepneys.weebly.com/mi-04a.html",
    verifiedDetail: false
  },
  {
    code: "MI-04B",
    origin: "Lapu-Lapu City",
    destination: "Mactan-Cebu International Airport Area",
    summary: "Mactan Island route serving Lapu-Lapu and airport area",
    waypoints: ["Opon Market", "Lapu-Lapu City", "Pusok", "Mactan-Cebu International Airport Area"],
    reverseWaypoints: ["Mactan-Cebu International Airport Area", "Pusok", "Lapu-Lapu City", "Opon Market"],
    tags: ["Mactan", "Lapu-Lapu", "Opon", "Pusok", "Airport"],
    sourceUrl: "https://cebujeepneys.weebly.com/mi-04b.html",
    verifiedDetail: false
  },
  {
    code: "MI-05A",
    origin: "Lapu-Lapu City",
    destination: "Mactan Island Resort Area",
    summary: "Mactan Island route serving Lapu-Lapu and resort/coastal areas",
    waypoints: ["Opon Market", "Lapu-Lapu City", "Mactan Island Road", "Maribago", "Resort Area"],
    reverseWaypoints: ["Resort Area", "Maribago", "Mactan Island Road", "Lapu-Lapu City", "Opon Market"],
    tags: ["Mactan", "Lapu-Lapu", "Opon", "Maribago"],
    sourceUrl: "https://cebujeepneys.weebly.com/mi-05a.html",
    verifiedDetail: false
  },
  {
    code: "MI-23A",
    origin: "Mactan / Lapu-Lapu City",
    destination: "Mandaue / Cebu City Connection",
    summary: "Mactan Island route with connection toward Mandaue/Cebu City area",
    waypoints: ["Mactan", "Lapu-Lapu City", "Opon", "Mandaue Connection"],
    reverseWaypoints: ["Mandaue Connection", "Opon", "Lapu-Lapu City", "Mactan"],
    tags: ["Mactan", "Lapu-Lapu", "Opon", "Mandaue"],
    sourceUrl: "https://cebujeepneys.weebly.com/mi-23a.html",
    verifiedDetail: false
  }
];

const routeMeta = {
  sourceName: "Cebu Jeepneys Route Map",
  sourceUrl: "https://cebujeepneys.weebly.com/jeepney-routes.html",
  attribution: "Cebu Jeepney Maps by John Mercado Lee. Source page states the map work is licensed under Creative Commons Attribution-NonCommercial 3.0 Unported.",
  lastUpdated: "2026-05-30",
  note: "Use this dataset as a GitHub Pages-ready starter. Exact jeepney stops may change; verify before public production use."
};
