import { useEffect } from "react";
import { useLeafletContext } from "@react-leaflet/core";
import * as L from "leaflet";
import {
  FeatureCollection,
  GeoJsonObject,
  Feature,
  Polygon,
  MultiPolygon,
  Position,
} from "geojson";

import "@geoman-io/leaflet-geoman-free";
import "@geoman-io/leaflet-geoman-free/dist/leaflet-geoman.css";

type Props = {
  handleMapChange: (features: Feature<MultiPolygon, any>) => void;
  mapValue: GeoJsonObject[];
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
    const json = drawLayers.toGeoJSON() as FeatureCollection<Polygon, any>;
    handleMapChange(convertToMultiPolygon(json.features));
  }

  function convertToPolygons(
    geoJSON: FeatureCollection<Polygon | MultiPolygon, any>
  ): Feature<Polygon, any>[] {
    //conversão necessária para permitir a exclusão de poligonos independentes. Sendo MultiPloygon, não é possível excluir poligonos individualmente
	const polygons = geoJSON.features.filter((feature) => feature.geometry.type == 'Polygon') as Feature<Polygon, any>[];
	const multiPolygons = geoJSON.features.filter((feature) => feature.geometry.type == 'MultiPolygon') as Feature<MultiPolygon, any>[];

     return polygons.concat(multiPolygons.flatMap((multi) => {
        return multi.geometry.coordinates.map((coordinates: Position[][]) => {
          return {
            type: "Feature",
            properties: multi.properties,
            geometry: {
              type: "Polygon",
              coordinates: coordinates,
            },
          } satisfies Feature<Polygon, any>;
        });
      }));
  }

  function convertToMultiPolygon(
    features: Feature<Polygon, any>[]
  ): Feature<MultiPolygon, any> {

    const coordinates = features
		.map((feature) => feature.geometry.coordinates) as Position[][][];

    return {
      type: "Feature",
      properties: {},
      geometry: {
        type: "MultiPolygon",
        coordinates: coordinates,
      },
    } satisfies Feature<MultiPolygon, any>;
  }

  useEffect(() => {
    if (mapValue?.length !== 0) {
      const geoJSON = L.geoJSON(mapValue).toGeoJSON() as FeatureCollection<Polygon | MultiPolygon, any>;
      const polygons: Feature<Polygon>[] = convertToPolygons(geoJSON);

      L.geoJSON(polygons, { pmIgnore: false }).addTo(leafletContainer);
    }
  }, []);

  return null;
}

export default MapDrawingControls;
