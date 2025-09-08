import React, { useEffect, useRef } from "react";

export default function WorldMap({ position, density, usage, query }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

  // Initialize map only once
  useEffect(() => {
    if (!mapRef.current) return;
    if (mapInstance.current) return; // already initialized

    const map = window.L.map(mapRef.current).setView([20, 0], 2);

    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://osm.org">OpenStreetMap</a> contributors',
    }).addTo(map);

    mapInstance.current = map;
  }, []);

  // Add/update marker when position changes
  useEffect(() => {
    if (!mapInstance.current || !position) return;

    const map = mapInstance.current;

    // Remove existing markers
    if (map.marker) {
      map.removeLayer(map.marker);
    }

    map.setView(position, 8);

    let color = "green";
    if (density === "High") color = "red";
    else if (density === "Medium") color = "orange";

    const icon = window.L.divIcon({
      className: "custom-marker",
      html: `<div style="
        background:${color};
        width:16px;
        height:16px;
        border-radius:50%;
        border:2px solid white;
        box-shadow:0 0 4px rgba(0,0,0,0.4);
      "></div>`,
    });

    const marker = window.L.marker(position, { icon })
      .addTo(map)
      .bindPopup(
        `<b>${query}</b><br/>Density: ${density}<br/>Usage: ${usage}`
      )
      .openPopup();

    // Store marker so we can remove it next time
    map.marker = marker;

  }, [position, density, usage, query]);

  return (
    <div
      ref={mapRef}
      style={{ width: "100%", height: "100%", minHeight: "500px" }}
      className="rounded-xl shadow-lg border border-gray-300"
    />
  );
}
