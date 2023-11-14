import { LatLngBoundsExpression } from "leaflet"

export const titleLayerConfig = {
	url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
	attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ, TomTom, Intermap, iPC, USGS, FAO, NPS, NRCAN, GeoBase, Kadaster NL, Ordnance Survey, Esri Japan, METI, Esri China (Hong Kong), and the GIS User Community',
}

export const initialBoundingBox: LatLngBoundsExpression = [
	[
		-22.9879543557363,
		-43.3013900699291
	],
	[
		-22.9068784610159,
		-43.2019439444897
	]
]