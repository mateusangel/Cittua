import { Dispatch, SetStateAction } from "react";
import { MapContainer, TileLayer, ZoomControl } from "react-leaflet";
import { useTranslation } from "react-i18next";
import CircularProgress from "@mui/material/CircularProgress";
import {
  GeoJsonObject,
  GeometryCollection,
  Polygon,
} from "geojson";
import "leaflet/dist/leaflet.css";

import { titleLayerConfig } from "./constants";
import MapDrawingControls from "../MapDrawingControls";
import { LatLngBoundsExpression } from "leaflet";

type MapConfig = {
  initialBoundingBox: LatLngBoundsExpression;
  onError: Dispatch<SetStateAction<boolean>>;
  inputParams: {
    handleMapChange: (geometries: GeometryCollection<Polygon>) => void;
    mapValue: GeoJsonObject;
  };
};

function MapComponent(params: MapConfig) {
  const { t } = useTranslation();

  const { initialBoundingBox, inputParams } = params;

  return (
    <MapContainer
      bounds={initialBoundingBox}
      scrollWheelZoom={true}
      zoomControl={false}
      style={{
        height: "100%",
        width: "100%",
      }}
    >
      <TileLayer
        attribution={titleLayerConfig.attribution}
        url={titleLayerConfig.url}
      />
      <ZoomControl position="bottomright" />
      <div className="c-top-msg">
        <div className="c-loading-map-info">
          <p className="loading-map-text">{t("nwpForecast.loading_map")}</p>
          <CircularProgress
            className="loading-map-icon"
            size={20}
            thickness={5}
          />
        </div>
      </div>
      <MapDrawingControls
        handleMapChange={inputParams.handleMapChange}
        mapValue={inputParams.mapValue}
      />
    </MapContainer>
  );
}

export default MapComponent;
