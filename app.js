const batchSize = 9;
const grid = document.querySelector("#places");
const search = document.querySelector("#query");
const resultCount = document.querySelector("#result-count");
const more = document.querySelector("#more");
const filterButtons = document.querySelectorAll("[data-filter]");
const atlasBoard = document.querySelector("#atlas-board");
const atlasPins = document.querySelector("#atlas-pins");
const atlasLines = document.querySelector("#atlas-lines");
const atlasStatus = document.querySelector("#atlas-status");
const atlasButtons = document.querySelectorAll("[data-map-layer]");
const preview = document.querySelector("#atlas-preview");
const previewTitle = preview.querySelector("#preview-title");
const previewLocation = preview.querySelector(".preview-location");
const previewStory = preview.querySelector(".preview-story");
const previewLink = preview.querySelector(".preview-link");
let activePin;
let filter = "all";
let limit = batchSize;

const normalize = (text) => text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
const searchable = places.map((place) => {
  const labels = Object.keys(collectionLabels).filter((kind) => inCollection(place, kind)).map((kind) => collectionLabels[kind]);
  return { place, labels, text: normalize([place.name, place.location, place.goddess, ...labels].join(" ")) };
});

function shrineLink(place) {
  const link = document.createElement("a");
  link.href = `shrines/${place.id}.html`;
  return link;
}

function closePreview(restoreFocus = false) {
  if (!activePin) return;
  activePin.setAttribute("aria-expanded", "false");
  preview.hidden = true;
  if (restoreFocus) activePin.focus();
  activePin = undefined;
}

function showPreview(place, pin) {
  if (activePin === pin) {
    closePreview(true);
    return;
  }
  closePreview();
  activePin = pin;
  pin.setAttribute("aria-expanded", "true");
  previewTitle.textContent = place.name;
  previewLocation.textContent = place.location;
  previewStory.textContent = place.preview ?? place.story;
  previewLink.href = shrineLink(place).getAttribute("href");
  preview.hidden = false;
  previewTitle.focus();
}

preview.querySelector(".preview-close").addEventListener("click", () => closePreview(true));
document.addEventListener("click", (event) => {
  if (activePin && !atlasBoard.contains(event.target) && !preview.contains(event.target)) {
    closePreview();
  }
});
document.querySelector("#atlas").addEventListener("keydown", (event) => {
  if (event.key === "Escape" && activePin) closePreview(true);
});

function drawAtlas(kind) {
  const { width, height } = atlasLines.viewBox.baseVal;
  const { west, north, originX, originY, scaleX, scaleY } = projection;
  const gap = 60;
  const collection = places.filter((place) => inCollection(place, kind));
  const plotted = collection.filter((place) => place.coordinates);
  const positions = [];
  closePreview();
  atlasBoard.dataset.layer = kind;
  for (const button of atlasButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.mapLayer === kind));
  }
  atlasPins.replaceChildren();
  atlasLines.replaceChildren();

  for (const place of plotted) {
    const [lat, lon] = place.coordinates;
    const x = originX + (lon - west) * scaleX;
    const y = originY + (north - lat) * scaleY;
    let position = { x, y };

    // Keep dense regional pins individually clickable; leaders mark their actual positions.
    const fits = (p) => p.x > 25 && p.x < width - 25 && p.y > 25 && p.y < height - 25 &&
      positions.every((other) => Math.hypot(p.x - other.x, p.y - other.y) >= gap - 0.1);
    for (let ring = 1; !fits(position) && ring * gap <= Math.hypot(width, height); ring++) {
      for (let step = 0; step < 8; step++) {
        const angle = step * Math.PI / 4;
        const candidate = { x: x + Math.cos(angle) * gap * ring, y: y + Math.sin(angle) * gap * ring };
        if (fits(candidate)) {
          position = candidate;
          break;
        }
      }
    }
    positions.push(position);

    if (position.x !== x || position.y !== y) {
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      for (const [key, value] of Object.entries({ x1: x, y1: y, x2: position.x, y2: position.y })) {
        line.setAttribute(key, value);
      }
      const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dot.setAttribute("cx", x);
      dot.setAttribute("cy", y);
      dot.setAttribute("r", "2.5");
      atlasLines.append(line, dot);
    }

    const pin = document.createElement("button");
    pin.type = "button";
    pin.className = "atlas-pin";
    const pinName = kind === "chardham" ? place.charDhamName ?? place.name : place.name;
    pin.setAttribute("aria-label", pinName);
    pin.setAttribute("aria-controls", preview.id);
    pin.setAttribute("aria-expanded", "false");
    pin.addEventListener("click", () => showPreview(place, pin));
    pin.style.left = `${position.x / width * 100}%`;
    pin.style.top = `${position.y / height * 100}%`;
    const label = document.createElement("span");
    label.className = "pin-label";
    label.textContent = pinName;
    label.setAttribute("aria-hidden", "true");
    if (position.x > width - 155) label.classList.add("pin-label-right");
    if (position.x < 155) label.classList.add("pin-label-left");
    pin.append(label);
    atlasPins.append(pin);
  }

  atlasStatus.textContent = plotted.length === collection.length
    ? `${plotted.length} of ${collection.length} shrines mapped. Select a marker to preview a destination.`
    : `${plotted.length} of ${collection.length} entries mapped. Browse the directory for all entries.`;
}

function placeCard({ place, labels }) {
  const item = document.createElement("li");
  const link = shrineLink(place);
  link.className = "place";
  for (const [className, text] of [
    [`tag ${place.kind}`, labels.join(" / ")],
    ["place-name", place.name],
    ["place-location", place.location],
    ["place-link", "View guide \u2192"]
  ]) {
    const span = document.createElement("span");
    span.className = className;
    span.textContent = text;
    link.append(span);
  }
  item.append(link);
  return item;
}

function render(appendFrom = 0) {
  const terms = normalize(search.value).trim().split(/\s+/).filter(Boolean);
  const matches = searchable.filter(({ place, text }) =>
    (filter === "all" || inCollection(place, filter)) && terms.every((term) => text.includes(term))
  );
  const visible = Math.min(matches.length, limit);
  const cards = matches.slice(appendFrom, visible).map(placeCard);
  if (appendFrom) {
    grid.append(...cards);
    cards[0]?.querySelector("a").focus();
  } else {
    grid.replaceChildren(...cards);
  }
  resultCount.textContent = matches.length
    ? `Showing ${visible} of ${matches.length} ${matches.length === 1 ? "place" : "places"}`
    : "No places match. Try a different name or region, or choose All sites.";
  more.hidden = visible >= matches.length;
}

function selectFilter(next) {
  filter = next;
  limit = batchSize;
  for (const button of filterButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  }
  render();
}

for (const button of filterButtons) {
  button.addEventListener("click", () => selectFilter(button.dataset.filter));
}
for (const button of atlasButtons) {
  button.addEventListener("click", () => drawAtlas(button.dataset.mapLayer));
}
document.querySelector("#atlas-directory").addEventListener("click", (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  search.value = "";
  selectFilter(atlasBoard.dataset.layer);
  document.querySelector("#directory-title").focus({ preventScroll: true });
});
for (const link of document.querySelectorAll("[data-collection]")) {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    search.value = "";
    selectFilter(link.dataset.collection);
    document.querySelector("#directory-title").focus({ preventScroll: true });
  });
}
search.addEventListener("input", () => {
  limit = batchSize;
  render();
});
more.addEventListener("click", () => {
  const previous = limit;
  limit += batchSize;
  render(previous);
});
const requestedLayer = new URLSearchParams(location.search).get("collection");
const initialLayer = Object.hasOwn(collectionLabels, requestedLayer) ? requestedLayer : atlasBoard.dataset.layer;
selectFilter(location.hash === "#directory" && requestedLayer === initialLayer ? initialLayer : "all");
drawAtlas(initialLayer);
