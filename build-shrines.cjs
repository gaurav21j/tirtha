const fs = require("node:fs");
const path = require("node:path");
const sketch = require("./shrine-art.cjs");
const data = require("./destinations.json");
const { places, collectionLabels } = data;
function inCollection(place, kind) {
  return place.kind === kind || (kind === "chardham" && Boolean(place.charDhamName));
}
const out = path.join(__dirname, "shrines");
const artOut = path.join(out, "sketches");
const escape = (text) => text.replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

function shrinePage(place, art) {
  const name = escape(place.name);
  const atlas = `../index.html?collection=${place.kind}#atlas`;
  const directory = `../index.html?collection=${place.kind}#directory`;
  const otherCollections = Object.keys(collectionLabels).filter((kind) => kind !== place.kind && inCollection(place, kind));
  const back = `<a class="shrine-back" href="${atlas}" aria-label="Back to the map"><span aria-hidden="true">&larr;</span></a>`;
  const returnLinks = otherCollections.length
    ? `<div class="shrine-return">${back}${otherCollections.map((kind) =>
        `<a class="shrine-back" href="../index.html?collection=${kind}#atlas">${collectionLabels[kind]} map</a>`
      ).join("")}</div>`
    : back;
  const mapLink = place.map
    ? `<a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(place.map)}" target="_blank" rel="noopener noreferrer">Find on Google Maps (new tab) &nearr;</a>`
    : "";
  const photo = place.heroPhoto;
  const photoPath = `photos/${place.id}.jpg`;
  if (photo && !fs.existsSync(path.join(out, photoPath))) {
    throw new Error(`Missing shrine photo: ${photoPath}`);
  }
  const heroPhoto = photo
    ? `\n      <img class="shrine-hero-photo" src="${photoPath}" alt="${escape(photo.alt)}">`
    : "";
  const photoCredit = photo
    ? `\n    <p class="shrine-photo-credit">Photo: <a href="${escape(photo.source)}">${escape(photo.author)} / Wikimedia Commons</a> &middot; <a href="${escape(photo.licenseUrl)}">${escape(photo.license)}</a> &middot; Resized and cropped to fit</p>`
    : "";
  const sketchFigure = photo
    ? ""
    : `
        <figure class="shrine-figure">
          <img src="sketches/${place.id}.svg" width="620" height="390" alt="${escape(art.alt)}">
          <figcaption><strong>${art.label}</strong>${escape(art.note)}</figcaption>
        </figure>`;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(place.story)}">
  <title>${name} | Tirtha</title>
  <link rel="icon" type="image/svg+xml" href="../mark.svg">
  <link rel="stylesheet" href="../styles.css">
  <script defer src="../nav.js"></script>
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="../index.html" aria-label="Tirtha home"><img src="../mark.svg" width="36" height="36" alt="">Tirtha<span>.</span></a>
      <button class="nav-toggle" type="button" aria-label="Menu" aria-expanded="false" aria-controls="main-nav" hidden>
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
      </button>
      <nav id="main-nav" aria-label="Main navigation">
        <a href="${atlas}">Map</a>
        <a href="${directory}">Directory</a>
        <a href="../index.html#travel">Travel notes</a>
      </nav>
    </div>
  </header>
  <main class="wrap shrine-main" id="main">
    ${returnLinks}
    <article${photo ? ' class="shrine-with-photo"' : ""} aria-labelledby="shrine-title">${heroPhoto}
      <header class="shrine-heading">
        <h1 id="shrine-title">${name}</h1>
        <p class="guide-location">${escape(place.location)}</p>
      </header>
      <div class="shrine-layout">${sketchFigure}
        <div class="shrine-copy">
          <h2>Significance</h2>
          <p>${escape(place.story)}</p>
          <h2>Before you visit</h2>
          <p>${escape(place.visit)}</p>
          <div class="guide-links">
            ${mapLink}
            <a href="${escape(place.source)}">Read the source &rarr;</a>
          </div>
        </div>
      </div>
    </article>${photoCredit}
  </main>
  <footer>
    <div class="wrap footer-inner"><a class="brand" href="../index.html" aria-label="Tirtha home"><img src="../mark.svg" width="32" height="32" alt="">Tirtha<span>.</span></a><p>A guide to sacred journeys.</p><a href="${directory}">Browse the collection &rarr;</a></div>
  </footer>
</body>
</html>
`;
}

const ids = new Set();
const pages = places.map((place) => {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(place.id) || ids.has(place.id) || !Object.hasOwn(collectionLabels, place.kind)) {
    throw new Error(`Invalid or duplicate shrine record: ${place.id}`);
  }
  ids.add(place.id);
  if (place.coordinates && (place.coordinates.length !== 2 ||
    !place.coordinates.every(Number.isFinite) || Math.abs(place.coordinates[0]) > 90 || Math.abs(place.coordinates[1]) > 180)) {
    throw new Error(`Invalid coordinates for shrine: ${place.id}`);
  }
  const art = sketch(place);
  return { id: place.id, html: shrinePage(place, art), svg: art.svg };
});

fs.mkdirSync(artOut, { recursive: true });
for (const { id, html, svg } of pages) {
  fs.writeFileSync(path.join(out, `${id}.html`), html);
  fs.writeFileSync(path.join(artOut, `${id}.svg`), svg);
}
console.log(`Wrote ${pages.length} shrine pages and sketches.`);
fs.writeFileSync(path.join(__dirname, "places.js"),
  `// Generated from destinations.json by build-shrines.cjs. Do not edit.\n` +
  `const { places, collectionLabels, projection } = ${JSON.stringify(data, null, 2)};\n${inCollection.toString()}\n`);
