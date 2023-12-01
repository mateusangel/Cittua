import { useEffect } from "react";
import { useLeafletContext } from "@react-leaflet/core";
import * as L from "leaflet";
import {
  FeatureCollection,
  GeoJsonObject,
  Feature,
  Polygon,
  MultiPolygon,
  GeometryCollection,
} from "geojson";

import "@geoman-io/leaflet-geoman-free";
import "@geoman-io/leaflet-geoman-free/dist/leaflet-geoman.css";

type AllowGeometryTypes = Polygon | MultiPolygon;

type Props = {
  handleMapChange: (geometries: GeometryCollection<Polygon>) => void;
  mapValue: GeoJsonObject;
};

function MapDrawingControls(params: Props) {
  const context = useLeafletContext();
  const { handleMapChange, mapValue } = params;
  const leafletContainer = context.map;

  useEffect(() => {
    leafletContainer.pm.addControls({
      position: "topleft",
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
    });

    leafletContainer.options.pmIgnore = false;

    leafletContainer.on("pm:create", handleMapValue);
    leafletContainer.on("pm:remove", handleMapValue);

    return () => {
      leafletContainer.pm.removeControls();
      leafletContainer.options.pmIgnore = true;
    };
  });

  function handleMapValue() {
    const drawLayers = leafletContainer.pm.getGeomanLayers(true);
    const json = drawLayers.toGeoJSON();
    handleMapChange(normalizeToGeometryCollection(json));
  }

  function normalizeToGeometryCollection(geoJSON: GeoJsonObject): GeometryCollection<Polygon> {
	const allowGeometries: AllowGeometryTypes[] = [];
  
	// Extract geometries from the GeoJSON object
	switch (geoJSON.type) {
		case 'FeatureCollection':
			(geoJSON as FeatureCollection<AllowGeometryTypes>).features.forEach(feature => {
				allowGeometries.push(feature.geometry);
			  });
			break;
		case 'Feature':
			allowGeometries.push((geoJSON as Feature<AllowGeometryTypes>).geometry);
			break;
		case 'Polygon' || 'MultiPolygon':
			allowGeometries.push(geoJSON as AllowGeometryTypes);
			break;
		case 'GeometryCollection':
			allowGeometries.push(...(geoJSON as GeometryCollection<AllowGeometryTypes>).geometries);
			break;
		default:
			throw new Error('Unsupported GeoJSON type');
	}

	const geometries = allowGeometries.map((geometry): Polygon[] => {
		if (geometry.type === 'Polygon') {
			return [geometry as Polygon];
		}
		
		return geometry.coordinates.map((coordinates) => {
			return {
				type: "Polygon",
				coordinates: coordinates,
			} satisfies Polygon;
		});		
	}).flatMap((polygon) => polygon);
  
	return {
	  type: 'GeometryCollection',
	  geometries,
	} satisfies GeometryCollection<Polygon>;
  }

  useEffect(() => {
    if (!mapValue) return;
    const geoJSON = normalizeToGeometryCollection(mapValue);
    L.geoJSON(geoJSON, { pmIgnore: false }).addTo(leafletContainer);
  }, []);

  return null;
}

export default MapDrawingControls;
