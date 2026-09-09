"use client";

import "maplibre-gl/dist/maplibre-gl.css";

import { useMemo, useState, useEffect } from "react";
import {
  Map,
  Source,
  Layer,
  Popup,
  NavigationControl,
  type MapLayerMouseEvent,
} from "react-map-gl/maplibre";
import type { FeatureCollection, Point } from "geojson";

import type { Hotspot } from "@/types";
import { buildBasemapStyle } from "@/lib/map/basemap-style";
import { ensurePmtilesProtocol } from "@/lib/map/pmtiles-protocol";
import { HOTSPOT_COLOR_MATCH_EXPRESSION } from "@/lib/map/hotspot-style";
import HotspotPopup from "@/components/map/HotspotPopup";

const GHENT_CENTER = { longitude: 3.725, latitude: 51.0538, zoom: 12.5 };

interface HotspotMapProps {
  hotspots: Hotspot[];
  tilesUrl: string;
}

function toFeatureCollection(hotspots: Hotspot[]): FeatureCollection<Point, Hotspot> {
  return {
    type: "FeatureCollection",
    features: hotspots.map((hotspot) => ({
      type: "Feature",
      id: hotspot.id,
      geometry: { type: "Point", coordinates: [hotspot.longitude, hotspot.latitude] },
      properties: hotspot,
    })),
  };
}

export default function HotspotMap({ hotspots, tilesUrl }: HotspotMapProps) {
  const [selected, setSelected] = useState<Hotspot | null>(null);

  useEffect(() => {
    ensurePmtilesProtocol();
  }, []);

  const mapStyle = useMemo(() => buildBasemapStyle(tilesUrl), [tilesUrl]);
  const geojson = useMemo(() => toFeatureCollection(hotspots), [hotspots]);

  function handleClick(event: MapLayerMouseEvent) {
    const feature = event.features?.[0];
    if (!feature) {
      setSelected(null);
      return;
    }

    if (feature.layer?.id === "clusters") {
      // getClusterExpansionZoom's callback never resolves under Next.js/Turbopack
      // (maplibre-gl 6.8.0 + a GeoJSON-clustered source), so step in by a fixed
      // amount instead of asking the source for the "correct" expansion zoom.
      const [lng, lat] = (feature.geometry as Point).coordinates;
      event.target.easeTo({ center: [lng, lat], zoom: event.target.getZoom() + 2 });
      return;
    }

    if (feature.layer?.id === "unclustered-point") {
      setSelected(feature.properties as unknown as Hotspot);
    }
  }

  return (
    <Map
      initialViewState={GHENT_CENTER}
      mapStyle={mapStyle}
      style={{ width: "100%", height: "100%" }}
      interactiveLayerIds={["clusters", "unclustered-point"]}
      onClick={handleClick}
    >
      <NavigationControl position="top-right" />

      <Source
        id="hotspots"
        type="geojson"
        data={geojson}
        cluster={true}
        clusterMaxZoom={15}
        clusterRadius={50}
      >
        <Layer
          id="clusters"
          type="circle"
          filter={["has", "point_count"]}
          paint={{
            "circle-color": "#084532",
            "circle-opacity": 0.85,
            "circle-radius": ["step", ["get", "point_count"], 16, 25, 20, 100, 26],
          }}
        />
        <Layer
          id="cluster-count"
          type="symbol"
          filter={["has", "point_count"]}
          layout={{
            "text-field": "{point_count_abbreviated}",
            "text-size": 12,
          }}
          paint={{ "text-color": "#e8e6da" }}
        />
        <Layer
          id="unclustered-point"
          type="circle"
          filter={["!", ["has", "point_count"]]}
          paint={{
            "circle-color": HOTSPOT_COLOR_MATCH_EXPRESSION as never,
            "circle-radius": 7,
            "circle-stroke-width": 2,
            "circle-stroke-color": "#ffffff",
          }}
        />
      </Source>

      {selected && (
        <Popup
          longitude={selected.longitude}
          latitude={selected.latitude}
          onClose={() => setSelected(null)}
          closeOnClick={false}
          anchor="bottom"
          offset={12}
        >
          <HotspotPopup hotspot={selected} />
        </Popup>
      )}
    </Map>
  );
}
