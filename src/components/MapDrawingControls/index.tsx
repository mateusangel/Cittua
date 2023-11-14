import { useEffect } from 'react'
import { useLeafletContext } from "@react-leaflet/core"
import * as L from "leaflet"
import { FeatureCollection, Geometry, GeoJsonObject} from 'geojson'

import "@geoman-io/leaflet-geoman-free"
import "@geoman-io/leaflet-geoman-free/dist/leaflet-geoman.css"

type FeaturesProps = {features: unknown[]}

type Props = { handleMapChange: (features: unknown[]) => void, mapValue?: GeoJsonObject[] }

function MapDrawingControls(params: Props) {
	const context = useLeafletContext()
	const { handleMapChange, mapValue } = params
	const leafletContainer = context.map

	useEffect(() => {
		leafletContainer.pm.addControls({
			position: 'topleft',
			drawMarker: false,
			drawCircleMarker: false,
			drawRectangle: false,
			drawPolyline: false,
			drawCircle: false,
			drawText: false,
			dragMode: false,
			editMode: false,
			cutPolygon: false,
			rotateMode: false,
		})

		leafletContainer.options.pmIgnore = false;

		leafletContainer.on("pm:create", (e: { layer: { pm: L.Map } }) => {
			if (e.layer && e.layer.pm) {
				const drawLayers = leafletContainer.pm.getGeomanDrawLayers(true);
				const json = drawLayers.toGeoJSON() as FeatureCollection<Geometry, FeaturesProps >;
				handleMapChange(json.features)
			}
		})

		leafletContainer.on("pm:remove", () => {
			const drawLayers = leafletContainer.pm.getGeomanDrawLayers(true);
			const json = drawLayers.toGeoJSON() as FeatureCollection<Geometry, FeaturesProps>;

			handleMapChange(json.features)
    });

    return () => {
        leafletContainer.pm.removeControls();
        leafletContainer.options.pmIgnore = true
    };
	})

	useEffect(() => {
		if (mapValue?.length !== 0) {
			L.geoJSON(mapValue).addTo(leafletContainer)
		}
	}, [leafletContainer, mapValue])

	return null
}

export default MapDrawingControls