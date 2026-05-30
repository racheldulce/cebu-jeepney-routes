# Cebu Jeepney Routes

A mobile-friendly static web app for searching Cebu jeepney route codes, destinations, and waypoints.

## Features

- Title: **Cebu Jeepney Routes**
- Route-code search
- Destination and landmark search
- Route-detail panel per jeepney code
- Mobile-friendly public-transport route-screen layout
- Cebu-focused filters such as Colon, Carbon, Ayala, IT Park, SM City Cebu, Lahug, Talamban, Guadalupe, Labangon, Mandaue, Lapu-Lapu, Pardo, and Bulacao
- Static HTML, CSS, and JavaScript
- GitHub Pages-ready

## Files

```text
index.html
styles.css
app.js
routes.js
README.md
```

## Route data

The route-code index is based on:

- Cebu Jeepneys Route Map: https://cebujeepneys.weebly.com/jeepney-routes.html

Attribution stated by the source website:

> Cebu Jeepney Maps by John Mercado Lee is licensed under a Creative Commons Attribution-NonCommercial 3.0 Unported License.

This project includes a starter `routes.js` dataset. Some popular routes, such as `01K`, `04L`, and `12L`, include more detailed waypoint records from individual source pages. Other route records are starter entries and should be verified locally before production use.

## Deploy to GitHub Pages

1. Create a new GitHub repository, for example `cebu-jeepney-routes`.
2. Upload these files to the repository root.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/root` folder.
6. Save. GitHub will publish the site.

## Editing routes

Open `routes.js` and edit each route object:

```js
{
  code: "04L",
  origin: "Lahug",
  destination: "SM City Cebu",
  summary: "Lahug ⇄ SM City Cebu via Ayala and Mabolo",
  waypoints: ["Lahug", "JY Square", "Ayala Center Cebu", "SM City Cebu"],
  reverseWaypoints: ["SM City Cebu", "Mabolo", "IT Park", "Lahug"],
  tags: ["Lahug", "Ayala", "IT Park", "SM City Cebu"],
  sourceUrl: "https://cebujeepneys.weebly.com/04l.html",
  verifiedDetail: true
}
```

Set `verifiedDetail` to `true` after verifying the route.
