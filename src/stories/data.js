// Shared sample data for the stories. Paris is the default centre,
// as in the former demo app.
export const PARIS = [48.8566, 2.3522];
export const LILLE = [50.6292, 3.0573];

export const OSM_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
export const OSM_HUMANITARIAN_URL = 'https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png';
export const CARTODB_LIGHT_URL =
	'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';
export const CARTODB_DARK_URL =
	'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';

export const TILE_LAYERS = {
	'OpenStreetMap': OSM_URL,
	'OSM Humanitarian': OSM_HUMANITARIAN_URL,
	'CartoDB Light': CARTODB_LIGHT_URL,
	'CartoDB Dark': CARTODB_DARK_URL
};

export const PARIS_SPOTS = [
	{ name: 'Tour Eiffel', latLng: [48.8584, 2.2945] },
	{ name: 'Notre-Dame', latLng: [48.853, 2.3499] },
	{ name: 'Montmartre', latLng: [48.8867, 2.3431] },
	{ name: 'Louvre', latLng: [48.8606, 2.3376] }
];

export const PARIS_BOUNDS = [
	[48.84, 2.32],
	[48.88, 2.38]
];

// A small GeoJSON sample: two Paris landmarks as points and a polygon.
export const PARIS_GEOJSON = {
	type: 'FeatureCollection',
	features: [
		{
			type: 'Feature',
			properties: { name: 'Tour Eiffel' },
			geometry: { type: 'Point', coordinates: [2.2945, 48.8584] }
		},
		{
			type: 'Feature',
			properties: { name: 'Notre-Dame' },
			geometry: { type: 'Point', coordinates: [2.3499, 48.853] }
		},
		{
			type: 'Feature',
			properties: { name: 'Centre de Paris' },
			geometry: {
				type: 'Polygon',
				coordinates: [
					[
						[2.33, 48.85],
						[2.37, 48.85],
						[2.37, 48.87],
						[2.33, 48.87],
						[2.33, 48.85]
					]
				]
			}
		}
	]
};

// A tiny inline SVG used as an image overlay (no network needed).
export const SAMPLE_IMAGE_URL =
	'data:image/svg+xml,' +
	encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400">` +
			`<rect width="600" height="400" fill="#4a90d9"/>` +
			`<circle cx="300" cy="200" r="120" fill="#f5d76e"/>` +
			`<text x="300" y="210" font-size="42" text-anchor="middle" fill="#ffffff">Paris</text>` +
			`</svg>`
	);

export const SAMPLE_VIDEO_URL =
	'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
