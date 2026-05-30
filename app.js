const searchInput = document.querySelector("#searchInput");
const clearSearch = document.querySelector("#clearSearch");
const routeList = document.querySelector("#routeList");
const routeDetail = document.querySelector("#routeDetail");
const resultCount = document.querySelector("#resultCount");
const sortSelect = document.querySelector("#sortSelect");
const quickFilters = document.querySelector("#quickFilters");

const popularFilters = ["Colon", "Carbon", "Ayala", "IT Park", "SM City Cebu", "Lahug", "Talamban", "Guadalupe", "Labangon", "Mandaue", "Lapu-Lapu", "Pardo", "Bulacao"];
let activeRouteCode = null;
let activeFilter = "";

function normalize(value) {
  return String(value || "").toLowerCase().trim();
}

function routeSearchBlob(route) {
  return normalize([
    route.code,
    route.origin,
    route.destination,
    route.summary,
    ...(route.waypoints || []),
    ...(route.reverseWaypoints || []),
    ...(route.tags || [])
  ].join(" "));
}

function sortRoutes(list) {
  const sortBy = sortSelect.value;
  return [...list].sort((a, b) => normalize(a[sortBy]).localeCompare(normalize(b[sortBy]), undefined, { numeric: true }));
}

function getFilteredRoutes() {
  const query = normalize(searchInput.value || activeFilter);
  const filtered = !query ? routes : routes.filter(route => routeSearchBlob(route).includes(query));
  return sortRoutes(filtered);
}

function createBadge(text, variant = "") {
  const span = document.createElement("span");
  span.className = `badge ${variant}`.trim();
  span.textContent = text;
  return span;
}

function renderRoutes() {
  const filtered = getFilteredRoutes();
  resultCount.textContent = `${filtered.length} route${filtered.length === 1 ? "" : "s"}`;
  routeList.innerHTML = "";

  if (!filtered.length) {
    routeList.innerHTML = `<div class="no-results"><strong>No routes found.</strong><br>Try a route code like 04L or a landmark like Colon, Ayala, IT Park, Talamban, or Mandaue.</div>`;
    return;
  }

  filtered.forEach(route => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `route-card-button ${route.code === activeRouteCode ? "active" : ""}`;
    button.setAttribute("aria-label", `View route ${route.code}`);

    const code = document.createElement("div");
    code.className = "route-code";
    code.textContent = route.code;

    const main = document.createElement("div");
    main.className = "route-main";
    main.innerHTML = `<strong>${route.origin} ⇄ ${route.destination}</strong><span>${route.summary}</span>`;

    const badges = document.createElement("div");
    badges.className = "badge-row";
    badges.appendChild(createBadge(route.verifiedDetail ? "Detailed" : "Starter", route.verifiedDetail ? "verified" : "seed"));
    (route.tags || []).slice(0, 3).forEach(tag => badges.appendChild(createBadge(tag)));
    main.appendChild(badges);

    button.append(code, main);
    button.addEventListener("click", () => showRoute(route));
    routeList.appendChild(button);
  });
}

function renderTimeline(stops) {
  return `<ol class="timeline">${stops.map(stop => `<li><span>${escapeHtml(stop)}</span></li>`).join("")}</ol>`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#039;",
    '"': "&quot;"
  }[char]));
}

function showRoute(route) {
  activeRouteCode = route.code;
  routeDetail.innerHTML = `
    <div class="detail-header">
      <div class="route-code-big">${escapeHtml(route.code)}</div>
      <h2>${escapeHtml(route.origin)} ⇄ ${escapeHtml(route.destination)}</h2>
      <p>${escapeHtml(route.summary)}</p>
    </div>

    ${route.verifiedDetail ? "" : `<div class="detail-block notice"><strong>Starter record:</strong> This route code is from the Cebu Jeepneys route index, but the waypoint list should be verified and edited in <code>routes.js</code> before production use.</div>`}

    <div class="detail-block">
      <h3>Outbound stops</h3>
      ${renderTimeline(route.waypoints || [])}
    </div>

    <div class="detail-block">
      <h3>Return stops</h3>
      ${renderTimeline(route.reverseWaypoints || [...(route.waypoints || [])].reverse())}
    </div>

    <div class="detail-block">
      <h3>Search tags</h3>
      <div class="badge-row">${(route.tags || []).map(tag => `<span class="badge">${escapeHtml(tag)}</span>`).join("")}</div>
    </div>

    <a class="source-link" href="${route.sourceUrl}" target="_blank" rel="noopener">Open source route page →</a>
  `;
  renderRoutes();

  if (window.matchMedia("(max-width: 900px)").matches) {
    routeDetail.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function renderFilters() {
  quickFilters.innerHTML = "";
  popularFilters.forEach(filter => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `filter-chip ${activeFilter === filter ? "active" : ""}`;
    button.textContent = filter;
    button.addEventListener("click", () => {
      activeFilter = activeFilter === filter ? "" : filter;
      searchInput.value = activeFilter;
      renderFilters();
      renderRoutes();
    });
    quickFilters.appendChild(button);
  });
}

searchInput.addEventListener("input", () => {
  activeFilter = "";
  renderFilters();
  renderRoutes();
});

clearSearch.addEventListener("click", () => {
  searchInput.value = "";
  activeFilter = "";
  searchInput.focus();
  renderFilters();
  renderRoutes();
});

sortSelect.addEventListener("change", renderRoutes);

renderFilters();
renderRoutes();

const defaultRoute = routes.find(route => route.code === "04L") || routes[0];
if (defaultRoute) showRoute(defaultRoute);
