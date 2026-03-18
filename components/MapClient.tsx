'use client';

import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const position: [number, number] = [-15.4167, 28.2833];

const goldMarker = L.icon({
  iconUrl:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='36' height='48' viewBox='0 0 36 48' fill='none'%3E%3Cpath d='M18 0C8.06 0 0 7.68 0 17.16C0 30.44 16.19 47.28 17.88 49.04C17.94 49.12 18.06 49.12 18.12 49.04C19.81 47.28 36 30.44 36 17.16C36 7.68 27.94 0 18 0Z' fill='%23c9a84c'/%3E%3Ccircle cx='18' cy='17' r='6' fill='%230d0d0d'/%3E%3C/svg%3E",
  iconSize: [36, 48],
  iconAnchor: [18, 44],
});

export default function MapClient() {
  return (
    <MapContainer
      center={position}
      zoom={15}
      scrollWheelZoom={false}
      style={{ height: 400, width: "100%" }}
      className="bg-black"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={position} icon={goldMarker}>
        <Popup>
          <div className="text-sm">
            <p className="font-semibold text-[#c9a84c]">Ivory Dental Studio</p>
            <p>Plot 42, Cairo Road, Lusaka Central</p>
          </div>
        </Popup>
      </Marker>
    </MapContainer>
  );
}
