"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { LatLngExpression } from "leaflet";

// Dynamic import to avoid SSR issues with Leaflet
const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
);
const Popup = dynamic(
  () => import("react-leaflet").then((mod) => mod.Popup),
  { ssr: false }
);
const Polyline = dynamic(
  () => import("react-leaflet").then((mod) => mod.Polyline),
  { ssr: false }
);

interface Location {
  lat: number;
  lng: number;
  label?: string;
}

interface TripMapProps {
  pickup?: Location;
  dropoff?: Location;
  currentLocation?: Location;
  route?: Location[];
  className?: string;
  zoom?: number;
}

export function TripMap({
  pickup,
  dropoff,
  currentLocation,
  route,
  className = "h-[400px] w-full",
  zoom = 10,
}: TripMapProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className={`${className} bg-navy-100 rounded-lg flex items-center justify-center`}>
        <p className="text-ink-muted">Loading map...</p>
      </div>
    );
  }

  // Calculate center based on available points
  const getCenter = (): LatLngExpression => {
    if (currentLocation) {
      return [currentLocation.lat, currentLocation.lng];
    }
    if (pickup && dropoff) {
      return [(pickup.lat + dropoff.lat) / 2, (pickup.lng + dropoff.lng) / 2];
    }
    if (pickup) {
      return [pickup.lat, pickup.lng];
    }
    // Default to Islamabad
    return [33.6844, 73.0479];
  };

  const routeCoordinates: LatLngExpression[] = route
    ? route.map((loc) => [loc.lat, loc.lng] as LatLngExpression)
    : [];

  return (
    <div className={`${className} rounded-lg overflow-hidden border border-navy-200`}>
      <MapContainer
        center={getCenter()}
        zoom={zoom}
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {pickup && (
          <Marker position={[pickup.lat, pickup.lng]}>
            <Popup>
              <span className="font-medium">Pickup</span>
              {pickup.label && <p className="text-sm">{pickup.label}</p>}
            </Popup>
          </Marker>
        )}

        {dropoff && (
          <Marker position={[dropoff.lat, dropoff.lng]}>
            <Popup>
              <span className="font-medium">Drop-off</span>
              {dropoff.label && <p className="text-sm">{dropoff.label}</p>}
            </Popup>
          </Marker>
        )}

        {currentLocation && (
          <Marker position={[currentLocation.lat, currentLocation.lng]}>
            <Popup>
              <span className="font-medium">Current Location</span>
            </Popup>
          </Marker>
        )}

        {routeCoordinates.length > 1 && (
          <Polyline
            positions={routeCoordinates}
            pathOptions={{ color: "#14b8a6", weight: 4, opacity: 0.8 }}
          />
        )}
      </MapContainer>
    </div>
  );
}
