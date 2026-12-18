# Tirtha

Tirtha is a read-only pilgrimage guide covering the all-India Char Dham, 12 Jyotirlingas, and one traditional 51-entry list of Shakti Peethas.

The atlas opens on Char Dham: Badrinath, Dwarka, Puri, and Rameswaram. This is the all-India circuit, not Uttarakhand's Chota Char Dham. Switch layers to see the 12 Jyotirlingas or the mapped Shakti Peethas. Pins open previews that link to shrine guides. To dismiss a preview, click outside the map and preview, press Escape, or use the close button. Entries without a pin are still available in the directory. Rameswaram is in both Char Dham and the Jyotirlingas and uses a single guide.

## Preview

Open [index.html](./index.html) directly in a modern browser. The ready-to-preview files do not need a build or dependency installation. To publish, serve the HTML, CSS, JS and image assets together on any static host, including the complete [shrines](./shrines/) directory.

At widths of 510px or less, the homepage and shrine headers use a three-line menu icon. Without JavaScript, the navigation links remain visible.

## Edit the guide

Update shrine records in [destinations.json](./destinations.json). Keep IDs stable for existing guide URLs. `coordinates` are optional `[latitude, longitude]` orientation points; omit them for unresolved sites and name the specific tradition in the description if an alternate identification is plotted. Optional `preview` copy overrides the guide's `story` in the map preview. The guide's Google Maps link is separate: leave its `map` field empty when the site has alternate identifications.

The Char Dham pins use published temple coordinates for [Badrinath](https://www.wikidata.org/wiki/Q799695), [Dwarka](https://mapcarta.com/W91573157), [Puri](https://bvml.org/fr/atlas-des-lieux-de-pelerinage/), and [Rameswaram](https://mapcarta.com/W362706060). Other pins use approximate site or locality coordinates. In dense areas, a short leader line connects a displaced marker to its plotted location.

The map uses 36 state and union territory geometries from the [DataMeet / geoBoundaries dataset](https://www.geoboundaries.org/api/current/gbOpen/IND/ADM1/), under [CC BY 2.5 India](https://creativecommons.org/licenses/by/2.5/in/). To regenerate the SVG, download the [simplified GeoJSON](https://static.geodataviewer.com/datasets/india-states.geojson) and run `node build-map.cjs <downloaded-file>`. The generator and marker UI share the projection in [destinations.json](./destinations.json). If the view box changes, keep the overlay SVG and the CSS aspect ratio in sync. The map is for orientation, not a statement on disputed borders.

Search and filtering run in the browser. The prototype does not collect data, save visits, or accept comments.

To update the browser data and static guides, edit [destinations.json](./destinations.json) or the illustration profiles in [shrine-art.cjs](./shrine-art.cjs), then run `node build-shrines.cjs`. It generates the browser-ready [places.js](./places.js), guide HTML, and sketches so direct `file:` preview still works. Don't edit generated files directly. The illustrations are stylized studies, not architectural records.

The four all-India Char Dham guides display their text over local temple photos instead of sketches. The photos are [Badrinath by Arpita Tripathy](https://commons.wikimedia.org/wiki/File:Badrinath_Temple-_Uttarakhand.jpg) (CC BY-SA 4.0), [Dwarka by Jigneshgohel](https://commons.wikimedia.org/wiki/File:Dwarkadish-temple-gujarat.jpg) (CC BY-SA 4.0), [Puri by Subham9423](https://commons.wikimedia.org/wiki/File:Shri_Jagannatha_Temple.jpg) (CC BY-SA 4.0), and [Rameswaram by AAK1969](https://commons.wikimedia.org/wiki/File:Sri_Rameshwaram_Temple,_Rameshwar.jpg) (CC0 1.0). The homepage atlas reuses the Badrinath photo behind the India map. Each page using a photo links to the image source and license. Images are stored locally in `shrines/photos/`, resized, and cropped in the page layout.
