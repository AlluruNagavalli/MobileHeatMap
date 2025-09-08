import React, { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import DensityDropdown from "./components/DensityDropdown";
import WorldMap from "./components/WorldMap";

export default function App() {
  const [query, setQuery] = useState("");
  const [density, setDensity] = useState("High");
  const [position, setPosition] = useState(null);
  const [usage, setUsage] = useState(null);

  const generateUsage = (density) => {
    if (density === "High") return Math.floor(Math.random() * 5000 + 5000);
    if (density === "Medium") return Math.floor(Math.random() * 3000 + 2000);
    return Math.floor(Math.random() * 1000 + 500);
  };

  const handleSearch = async () => {
    if (!query) return;
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${query}`
      );
      const data = await res.json();
      if (data.length > 0) {
        const place = data[0];
        const lat = parseFloat(place.lat);
        const lon = parseFloat(place.lon);
        setPosition([lat, lon]); // correct order: [lat, lon]
        setUsage(generateUsage(density));
      } else {
        alert("Place not found");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <Header />
      <div className="flex flex-wrap gap-3 mb-6 w-full max-w-2xl justify-center">
        <SearchBar query={query} setQuery={setQuery} onSearch={handleSearch} />
        <DensityDropdown density={density} setDensity={setDensity} />
      </div>
      <WorldMap
        query={query}
        position={position}
        density={density}
        usage={usage}
      />
    </div>
  );
}
