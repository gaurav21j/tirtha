const fs = require("node:fs");
const path = require("node:path");
const { projection: { west, north, originX, originY, scaleX, scaleY } } = require("./destinations.json");

const source = process.argv[2];
if (!source) throw new Error("Usage: node build-map.cjs <India ADM1 GeoJSON>");
const { type, features } = JSON.parse(fs.readFileSync(source, "utf8"));
if (type !== "FeatureCollection" || features.length !== 36) {
  throw new Error("Expected an India ADM1 FeatureCollection with 36 states and union territories.");
}

const project = ([lon, lat]) => [originX + (lon - west) * scaleX, originY + (north - lat) * scaleY]
  .map(value => value.toFixed(2)).join(" ");
const edges = new Map();
const shapes = features.map(({ geometry }) => {
  if (!["Polygon", "MultiPolygon"].includes(geometry.type)) {
    throw new Error(`Unsupported geometry: ${geometry.type}`);
  }
  const polygons = geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
  const rings = polygons.flatMap(polygon => polygon.map(ring => {
    for (let i = 1; i < ring.length; i++) {
      const key = [ring[i - 1].join(","), ring[i].join(",")].sort().join(";");
      if (edges.has(key)) edges.get(key).count++;
      else edges.set(key, { from: ring[i - 1], to: ring[i], count: 1 });
    }
    return `M${ring.map(project).join("L")}Z`;
  }));
  return rings.join("");
});
const fills = shapes.map(d => `    <path d="${d}"/>`);

const boundaries = { shared: [], exterior: [] };
for (const { from, to, count } of edges.values()) {
  if (count > 2) throw new Error("Expected at most two polygons to share an edge.");
  boundaries[count === 2 ? "shared" : "exterior"].push(`M${project(from)}L${project(to)}`);
}
if (!boundaries.shared.length) throw new Error("The source polygons have no shared state edges.");

fs.writeFileSync(path.join(__dirname, "india-outline.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 600">
  <!-- DataMeet India community via geoBoundaries and GeoDataViewer, CC BY 2.5 IN. Projected and styled for Tirtha. -->
  <defs>
    <linearGradient id="land-fill" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#f2e5cf"/>
      <stop offset=".55" stop-color="#e9d9bd"/>
      <stop offset="1" stop-color="#d9c3a0"/>
    </linearGradient>
    <radialGradient id="himalaya-relief" gradientUnits="userSpaceOnUse" cx="360" cy="145" r="250">
      <stop stop-color="#fffaf0" stop-opacity=".42"/>
      <stop offset="1" stop-color="#fffaf0" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="western-relief" gradientUnits="userSpaceOnUse" cx="160" cy="365" r="125">
      <stop stop-color="#a3835e" stop-opacity=".13"/>
      <stop offset="1" stop-color="#a3835e" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="india-land">
      <path d="${shapes.join("")}" fill-rule="evenodd"/>
    </clipPath>
  </defs>
  <g fill="url(#land-fill)" stroke="#e9d9bd" stroke-width=".6" fill-rule="evenodd">
${fills.join("\n")}
  </g>
  <g clip-path="url(#india-land)" pointer-events="none">
    <rect width="680" height="600" fill="url(#himalaya-relief)"/>
    <rect width="680" height="600" fill="url(#western-relief)"/>
  </g>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path stroke="#bda989" stroke-width=".65" d="${boundaries.shared.join("")}"/>
    <path stroke="#94785c" stroke-width="1.2" d="${boundaries.exterior.join("")}"/>
  </g>
</svg>
`);
