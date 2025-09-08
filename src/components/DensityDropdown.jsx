export default function DensityDropdown({ density, setDensity }) {
  return (
    <select
      value={density}
      onChange={(e) => setDensity(e.target.value)}
      className="px-4 py-2 rounded-xl border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
    >
      <option value="High">🔥 High Density</option>
      <option value="Medium">⚡ Medium Density</option>
      <option value="Low">🌱 Low Density</option>
    </select>
  );
}
